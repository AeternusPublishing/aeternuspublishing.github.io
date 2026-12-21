// Sends queued customer and operator messages from the outbox over SMTP with implicit TLS
// (Google Workspace mailbox, app password as Worker secret SMTP_PASSWORD). No fixed costs.
// Each row is claimed before sending (PREVIEW -> SENDING) so overlapping cron runs never send twice.
// Failures retry on the next run up to three times, then stay FAILED for the operator (monitor counts them).
const encoder = new TextEncoder();
const decoder = new TextDecoder();
const clean = value => String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
const b64 = text => {
  const bytes = encoder.encode(text); let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
};
const encodeHeader = value => /^[\x20-\x7e]*$/.test(value) ? value : `=?UTF-8?B?${b64(value)}?=`;
const addressOf = from => (from.match(/<([^>]+)>/)?.[1] || from).trim();
const RETRY = ['PREVIEW','RETRY_1','RETRY_2'];

export function buildMessage({from, to, subject, text, replyTo, date = new Date(), id = crypto.randomUUID()}) {
  const recipient = clean(to);
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(recipient)) throw new Error('Invalid recipient');
  const named = clean(from).match(/^(.*?)\s*<([^>]+)>$/);
  const fromHeader = named ? `${encodeHeader(named[1])} <${named[2]}>` : clean(from);
  const body = b64(String(text ?? '').replace(/\r?\n/g, '\r\n')).replace(/.{1,76}/g, '$&\r\n');
  return [
    `From: ${fromHeader}`, `To: <${recipient}>`, `Subject: ${encodeHeader(clean(subject))}`,
    ...(replyTo ? [`Reply-To: <${addressOf(clean(replyTo))}>`] : []),
    `Date: ${date.toUTCString()}`, `Message-ID: <${id}@${addressOf(from).split('@')[1]}>`,
    'MIME-Version: 1.0', 'Content-Type: text/plain; charset=utf-8', 'Content-Transfer-Encoding: base64',
    '', body
  ].join('\r\n');
}

async function defaultConnect(address, options) {
  const {connect} = await import('cloudflare:sockets');
  return connect(address, options);
}

// One SMTP session per run; every message is a separate MAIL transaction.
export async function openSmtp(env, connect = defaultConnect) {
  const socket = await connect({hostname: env.SMTP_HOST || 'smtp.gmail.com', port: Number(env.SMTP_PORT || 465)}, {secureTransport: 'on', allowHalfOpen: false});
  const reader = socket.readable.getReader();
  const writer = socket.writable.getWriter();
  let buffer = '';
  async function reply() {
    const lines = [];
    for (;;) {
      let cut;
      while ((cut = buffer.indexOf('\r\n')) >= 0) {
        const line = buffer.slice(0, cut); buffer = buffer.slice(cut + 2); lines.push(line);
        if (/^\d{3} /.test(line) || /^\d{3}$/.test(line)) return {code: Number(line.slice(0, 3)), lines};
      }
      const {value, done} = await reader.read();
      if (done) throw new Error('SMTP connection closed');
      buffer += decoder.decode(value, {stream: true});
    }
  }
  async function command(line, expected) {
    if (line !== null) await writer.write(encoder.encode(line + '\r\n'));
    const answer = await reply();
    if (!expected.includes(answer.code)) throw Object.assign(new Error(`SMTP ${answer.code}`), {code: answer.code});
    return answer;
  }
  try {
    await command(null, [220]);
    await command(`EHLO ${env.SMTP_HELO || 'shop.aeternuspublishing.com'}`, [250]);
    await command('AUTH LOGIN', [334]);
    await command(b64(env.SMTP_USER), [334]);
    const password = (env.SMTP_HOST || 'smtp.gmail.com') === 'smtp.gmail.com'
      ? env.SMTP_PASSWORD.replace(/^([a-z]{4}) ([a-z]{4}) ([a-z]{4}) ([a-z]{4})$/i, '$1$2$3$4')
      : env.SMTP_PASSWORD;
    await command(b64(password), [235]);
  } catch (error) {
    try { await socket.close(); } catch {}
    throw error;
  }
  return {
    async send(message, from, to) {
      await command(`MAIL FROM:<${addressOf(from)}>`, [250]);
      await command(`RCPT TO:<${clean(to)}>`, [250, 251]);
      await command('DATA', [354]);
      await command(`${message}\r\n.`, [250]);
    },
    async close() {
      try { await command('QUIT', [221]); } catch {}
      try { await socket.close(); } catch {}
    }
  };
}

export function mailConfigured(env) {
  return env.MAIL_READY === 'true' && Boolean(env.SMTP_USER && env.SMTP_PASSWORD && env.MAIL_FROM);
}

export async function sendSetupMailProbe(env, {connect} = {}) {
  const inbox = 'orders@aeternuspublishing.com';
  if (env.MODE !== 'production' || env.PRODUCTION_DEPLOYMENT_VERIFIED !== 'false' ||
      env.LIVE_COUNTRIES !== '' || env.AUTO_FULFILLMENT !== 'false' || env.MAIL_READY !== 'false' ||
      env.CUSTOMER_EMAIL !== inbox || addressOf(env.MAIL_FROM || '') !== inbox ||
      env.SMTP_HOST !== 'smtp.gmail.com' || env.SMTP_PORT !== '465' ||
      env.SMTP_USER !== 'kontakt@aeternus-verlag.de' || !env.SMTP_PASSWORD) return;

  const externalId = env.MAIL_SETUP_EXTERNAL_ID;
  const externalRecipient = env.MAIL_SETUP_EXTERNAL_RECIPIENT;
  let recipient = inbox;
  let probe;
  if (externalId || externalRecipient) {
    if (!/^external-[a-z0-9-]{8,48}$/.test(externalId || '') ||
        !/^[a-z0-9][a-z0-9._+-]{0,63}@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(externalRecipient || '') ||
        /@(?:aeternuspublishing\.com|aeternus-verlag\.de)$/i.test(externalRecipient)) return;
    probe = await env.DB.prepare("SELECT id FROM mail_setup_probes WHERE id=? AND status='PENDING'").bind(externalId).first();
    recipient = externalRecipient;
  } else {
    probe = await env.DB.prepare(
      "SELECT id FROM mail_setup_probes WHERE status='PENDING' AND id NOT LIKE 'external-%' ORDER BY created LIMIT 1"
    ).first();
  }
  if (!probe) return;
  const claim = await env.DB.prepare("UPDATE mail_setup_probes SET status='SENDING' WHERE id=? AND status='PENDING'").bind(probe.id).run();
  if (claim.meta.changes !== 1) return;

  let session;
  let status = 'SENT';
  let smtpCode = null;
  try {
    session = await openSmtp(env, connect);
    const message = buildMessage({from: env.MAIL_FROM, to: recipient, replyTo: inbox,
      subject: `AETERNUS Webshop - SMTP-Probe ${probe.id}`,
      text: 'Technische Versandprobe des geschlossenen AETERNUS-Webshops.'});
    await session.send(message, env.MAIL_FROM, recipient);
    smtpCode = 250;
  } catch (error) {
    status = 'FAILED';
    if (Number.isInteger(error.code) && error.code >= 400 && error.code <= 599) smtpCode = error.code;
  }
  try {
    await env.DB.prepare('UPDATE mail_setup_probes SET status=?,smtp_code=?,finished=? WHERE id=?')
      .bind(status, smtpCode, new Date().toISOString(), probe.id).run();
  } finally {
    if (session) await session.close();
  }
}

export async function sendOutbox(env, {connect, limit = 20} = {}) {
  if (!mailConfigured(env)) return {sent: 0, failed: 0, skipped: 'MAIL_NOT_CONFIGURED'};
  const db = env.DB;
  const rows = (await db.prepare(`SELECT id,recipient,body,status FROM outbox WHERE status IN (${RETRY.map(() => '?').join(',')}) ORDER BY created LIMIT ?`)
    .bind(...RETRY, limit).all()).results;
  if (!rows.length) return {sent: 0, failed: 0};
  let session; let sent = 0; let failed = 0;
  for (const row of rows) {
    const claim = await db.prepare("UPDATE outbox SET status='SENDING' WHERE id=? AND status=?").bind(row.id, row.status).run();
    if (claim.meta.changes !== 1) continue;
    const next = row.status === 'PREVIEW' ? 'RETRY_1' : row.status === 'RETRY_1' ? 'RETRY_2' : 'FAILED';
    try {
      const {subject, text} = JSON.parse(row.body);
      const message = buildMessage({from: env.MAIL_FROM, to: row.recipient, subject, text, replyTo: env.CUSTOMER_EMAIL});
      session ||= await openSmtp(env, connect);
      await session.send(message, env.MAIL_FROM, row.recipient);
      await db.prepare("UPDATE outbox SET status='SENT' WHERE id=?").bind(row.id).run();
      sent++;
    } catch (error) {
      await db.prepare('UPDATE outbox SET status=? WHERE id=?').bind(next, row.id).run();
      failed++;
      if (!session || error.message === 'SMTP connection closed') { if (session) await session.close(); session = null; }
      if (error.code === 535) break; // authentication refused: stop, nothing else can succeed this run
    }
  }
  if (session) await session.close();
  return {sent, failed};
}
