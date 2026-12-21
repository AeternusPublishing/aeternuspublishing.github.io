import {test} from 'node:test';
import assert from 'node:assert/strict';
import {database} from '../local-db.mjs';
import {buildMessage, sendOutbox, sendSetupMailProbe} from '../mailer.mjs';

const env = db => ({DB: db, MAIL_READY: 'true', SMTP_USER: 'kontakt@aeternus-verlag.de', SMTP_PASSWORD: 'app-password',
  MAIL_FROM: 'AETERNUS <orders@aeternuspublishing.com>', CUSTOMER_EMAIL: 'orders@aeternuspublishing.com'});

// Scripted SMTP server: answers each client line, records the dialogue.
function fakeSmtp({authCode = 235, failRcpt = false} = {}) {
  const log = []; const sessions = [];
  const connect = async (address, options) => {
    sessions.push({address, options});
    const pending = ['220 smtp.example ready\r\n']; let wake;
    const readable = {getReader: () => ({read: async () => {
      while (!pending.length) await new Promise(r => wake = r);
      return {value: new TextEncoder().encode(pending.shift()), done: false};
    }})};
    let inData = false;
    const answer = line => {
      log.push(line);
      if (inData) { inData = false; return '250 queued\r\n'; }
      if (line.startsWith('EHLO')) return '250-smtp.example\r\n250 AUTH LOGIN\r\n';
      if (line === 'AUTH LOGIN') return '334 VXNlcm5hbWU6\r\n';
      if (log.filter(l => !l.startsWith('EHLO') && l !== 'AUTH LOGIN').length === 1) return '334 UGFzc3dvcmQ6\r\n';
      if (log.filter(l => !l.startsWith('EHLO') && l !== 'AUTH LOGIN').length === 2) return `${authCode} auth\r\n`;
      if (line.startsWith('MAIL FROM')) return '250 ok\r\n';
      if (line.startsWith('RCPT TO')) return failRcpt ? '550 no such user\r\n' : '250 ok\r\n';
      if (line === 'DATA') { inData = true; return '354 go\r\n'; }
      if (line === 'QUIT') return '221 bye\r\n';
      return '500 unknown\r\n';
    };
    const writable = {getWriter: () => ({write: async bytes => {
      const text = new TextDecoder().decode(bytes);
      const command = inData ? text.replace(/\r\n$/, '') : text.replace(/\r\n$/, '');
      pending.push(answer(command)); wake?.();
    }})};
    return {readable, writable, close: async () => {}};
  };
  return {connect, log, sessions};
}

function queue(db, n, status = 'PREVIEW') {
  db.prepare("INSERT INTO orders (id,token,created,updated,status,data) VALUES ('o1','t1','2026-12-10','2026-12-10','PAID','{}')").bind().execute();
  for (let i = 0; i < n; i++) db.prepare('INSERT INTO outbox (id,order_id,created,kind,recipient,body,status) VALUES (?,?,?,?,?,?,?)')
    .bind(`m${i}`, 'o1', `2026-12-10T00:0${i}`, 'ORDER_RECEIPT', `reader${i}@example.com`, JSON.stringify({subject: 'Your AETERNUS order 1A2B', text: 'Hello,\n.\nÄ ü'}), status).execute();
}
const statuses = async db => (await db.prepare('SELECT id,status FROM outbox ORDER BY id').all()).results.map(r => r.status);

test('message carries the anglo shop address, UTF-8 safe, no header injection', () => {
  const m = buildMessage({from: 'AETERNUS <orders@aeternuspublishing.com>', to: 'a@example.com', subject: 'Bestellung Ä\r\nBcc: x@evil', text: 'x', replyTo: 'orders@aeternuspublishing.com'});
  assert.match(m, /^From: AETERNUS <orders@aeternuspublishing\.com>\r\n/);
  assert.match(m, /\r\nReply-To: <orders@aeternuspublishing\.com>\r\n/);
  assert.doesNotMatch(m, /\r\nBcc:/);
  assert.match(m, /Subject: =\?UTF-8\?B\?/);
  assert.doesNotMatch(m, /aeternus-verlag/);
  assert.throws(() => buildMessage({from: 'a@b.c', to: 'x@y.z>\r\nRCPT TO:<z@q.r', subject: 's', text: 't'}), /Invalid recipient/);
});

test('queued messages are sent once over implicit TLS and marked SENT', async () => {
  const db = database(); queue(db, 2); const smtp = fakeSmtp();
  assert.deepEqual(await sendOutbox(env(db), {connect: smtp.connect}), {sent: 2, failed: 0});
  assert.deepEqual(await statuses(db), ['SENT', 'SENT']);
  assert.deepEqual(smtp.sessions[0].address, {hostname: 'smtp.gmail.com', port: 465});
  assert.equal(smtp.sessions[0].options.secureTransport, 'on');
  assert.ok(smtp.log.includes('MAIL FROM:<orders@aeternuspublishing.com>'));
  assert.ok(smtp.log.includes(btoa('kontakt@aeternus-verlag.de')));
  assert.deepEqual(await sendOutbox(env(db), {connect: smtp.connect}), {sent: 0, failed: 0});
  assert.equal(smtp.sessions.length, 1);
});

test('nothing is sent before mail is configured', async () => {
  const db = database(); queue(db, 1); const smtp = fakeSmtp();
  const result = await sendOutbox({...env(db), MAIL_READY: 'false'}, {connect: smtp.connect});
  assert.equal(result.skipped, 'MAIL_NOT_CONFIGURED');
  assert.equal(smtp.sessions.length, 0);
  assert.deepEqual(await statuses(db), ['PREVIEW']);
});

test('refused recipient retries three times, then stays FAILED', async () => {
  const db = database(); queue(db, 1);
  for (const expected of ['RETRY_1', 'RETRY_2', 'FAILED']) {
    await sendOutbox(env(db), {connect: fakeSmtp({failRcpt: true}).connect});
    assert.deepEqual(await statuses(db), [expected]);
  }
  const smtp = fakeSmtp();
  await sendOutbox(env(db), {connect: smtp.connect});
  assert.equal(smtp.sessions.length, 0);
});

test('refused login stops the run after the first message', async () => {
  const db = database(); queue(db, 3);
  const result = await sendOutbox(env(db), {connect: fakeSmtp({authCode: 535}).connect});
  assert.deepEqual(result, {sent: 0, failed: 1});
  assert.deepEqual(await statuses(db), ['RETRY_1', 'PREVIEW', 'PREVIEW']);
});

const probeEnv = db => ({...env(db), MODE:'production', PRODUCTION_DEPLOYMENT_VERIFIED:'false', LIVE_COUNTRIES:'',
  AUTO_FULFILLMENT:'false', MAIL_READY:'false', SMTP_HOST:'smtp.gmail.com', SMTP_PORT:'465', SMTP_PASSWORD:'abcd efgh ijkl mnop'});

test('one marked setup probe sends only to the publisher alias and leaves customer outbox closed', async () => {
  const db = database(); queue(db, 1);
  db.prepare("INSERT INTO mail_setup_probes (id,created,status) VALUES ('probe1','2026-12-21','PENDING')").execute();
  const smtp = fakeSmtp();
  const setup = probeEnv(db);
  await sendSetupMailProbe({...setup, LIVE_COUNTRIES:'US'}, {connect:smtp.connect});
  await sendSetupMailProbe({...setup, CUSTOMER_EMAIL:'elsewhere@example.com'}, {connect:smtp.connect});
  assert.equal(smtp.sessions.length, 0);
  await Promise.all([sendSetupMailProbe(setup, {connect:smtp.connect}), sendSetupMailProbe(setup, {connect:smtp.connect})]);
  await sendSetupMailProbe(setup, {connect:smtp.connect});
  assert.equal(smtp.sessions.length, 1);
  assert.ok(smtp.log.includes('RCPT TO:<orders@aeternuspublishing.com>'));
  assert.ok(smtp.log.includes(btoa('abcdefghijklmnop')));
  assert.match(smtp.log.find(line => line.startsWith('From:')),
    /Reply-To: <orders@aeternuspublishing\.com>\r\n/);
  assert.deepEqual(await statuses(db), ['PREVIEW']);
  assert.equal((await db.prepare("SELECT status FROM mail_setup_probes WHERE id='probe1'").first()).status, 'SENT');
  db.close();
});

test('failed setup authentication is recorded by SMTP code and never retried automatically', async () => {
  const db = database();
  db.prepare("INSERT INTO mail_setup_probes (id,created,status) VALUES ('probe1','2026-12-21','PENDING')").execute();
  const smtp = fakeSmtp({authCode:535});
  await sendSetupMailProbe(probeEnv(db), {connect:smtp.connect});
  await sendSetupMailProbe(probeEnv(db), {connect:smtp.connect});
  const row = await db.prepare("SELECT status,smtp_code FROM mail_setup_probes WHERE id='probe1'").first();
  assert.equal(row.status, 'FAILED');
  assert.equal(row.smtp_code, 535);
  assert.equal(smtp.sessions.length, 1);
  db.close();
});

test('external SMTP probe requires its bound recipient and specific pending row', async () => {
  const db = database();
  const row = db.prepare("INSERT INTO mail_setup_probes (id,created,status) VALUES (?, '2026-12-21', 'PENDING')");
  row.bind('external-fixture-a').execute();
  row.bind('external-fixture-b').execute();
  const smtp = fakeSmtp();
  const setup = probeEnv(db);
  const external = {...setup, MAIL_SETUP_EXTERNAL_ID:'external-fixture-b', MAIL_SETUP_EXTERNAL_RECIPIENT:'test@example.com'};
  await sendSetupMailProbe(setup, {connect:smtp.connect});
  await sendSetupMailProbe({...external, MAIL_SETUP_EXTERNAL_RECIPIENT:'orders@aeternuspublishing.com'}, {connect:smtp.connect});
  await sendSetupMailProbe({...external, MAIL_SETUP_EXTERNAL_RECIPIENT:'test@example.com\r\nBcc: other@example.com'}, {connect:smtp.connect});
  await sendSetupMailProbe({...external, PRODUCTION_DEPLOYMENT_VERIFIED:'true'}, {connect:smtp.connect});
  assert.equal(smtp.sessions.length, 0);
  await Promise.all([sendSetupMailProbe(external, {connect:smtp.connect}), sendSetupMailProbe(external, {connect:smtp.connect})]);
  assert.equal(smtp.sessions.length, 1);
  assert.ok(smtp.log.includes('RCPT TO:<test@example.com>'));
  assert.match(smtp.log.find(line => line.startsWith('From:')), /Reply-To: <orders@aeternuspublishing\.com>\r\n/);
  const records = (await db.prepare("SELECT status,smtp_code FROM mail_setup_probes ORDER BY id").all()).results;
  assert.deepEqual(records.map(r => [r.status,r.smtp_code]), [['PENDING',null],['SENT',250]]);
  db.close();
});
