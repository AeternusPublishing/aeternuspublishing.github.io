import catalog from './catalog.json' with {type:'json'};
import readiness from './readiness.json' with {type:'json'};
import releasePlan from './release-plan.json' with {type:'json'};
import {providers} from './providers.mjs';
import {productFindings} from './product-check.mjs';
import {renderMessage} from './messages.mjs';
import {markets as configuredMarkets,marketFindings,publicMarket} from './country-config.mjs';
import {CANCEL_WINDOW_MINUTES,checkoutNotice} from './public/checkout-notice.js';

const now = () => new Date().toISOString();
const uuid = () => crypto.randomUUID();
const assert = (condition, message, status = 400) => {if (!condition) throw Object.assign(new Error(message), {status});};
const statuses = ['QUOTED','PAYMENT_PENDING','PAID','SUBMITTING','SUBMISSION_UNKNOWN','PRINT_SUBMITTED','IN_PRODUCTION','SHIPPED','DELIVERED','CANCELLED','REFUND_PENDING','REFUNDED'];
const MINUTE = 60*1000, DAY = 24*60*MINUTE;
// Promised shipping time; the FTC rule (16 CFR 435) and California (BPC 17538) both count 30 days from the paid order.
const SHIP_DAYS = 30;
const unshipped = ['PAID','SUBMITTING','SUBMISSION_UNKNOWN','PRINT_SUBMITTED','IN_PRODUCTION'];
const shipBy = data => data.delay ? Date.parse(data.delay.until)+DAY : Date.parse(data.paid_at)+SHIP_DAYS*DAY;
// Once shipping is late or announced late, the customer may cancel for a full refund until the book has shipped.
const lateCancel = order => unshipped.includes(order.status) && !!order.data.paid_at && (!!order.data.delay || shipBy(order.data) < Date.now());
const fulfillmentRank = {PRINT_SUBMITTED:0, IN_PRODUCTION:1, SHIPPED:2, DELIVERED:3};
const fromLulu = {CREATED:'PRINT_SUBMITTED', UNPAID:'PRINT_SUBMITTED', PAYMENT_IN_PROGRESS:'PRINT_SUBMITTED', PRODUCTION_DELAY:'PRINT_SUBMITTED', PRODUCTION_DELAYED:'PRINT_SUBMITTED', PRODUCTION_READY:'PRINT_SUBMITTED', IN_PRODUCTION:'IN_PRODUCTION', SHIPPED:'SHIPPED', DELIVERED:'DELIVERED', CANCELED:'CANCELLED', CANCELLED:'CANCELLED', REJECTED:'CANCELLED', ERROR:'CANCELLED'};
const json = (data, status = 200) => new Response(JSON.stringify(data), {status, headers:{'Content-Type':'application/json; charset=utf-8'}});
const safeEqual = (a, b) => {
  let difference = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length,b.length); i++) difference |= (a.charCodeAt(i)||0) ^ (b.charCodeAt(i)||0);
  return difference === 0;
};
export async function stripeSignature(raw, header, secret, timestamp = Date.now()) {
  assert(secret && header, 'Webhook not configured', 503);
  const parts = header.split(',').map(x => x.split('='));
  const t = parts.find(([key]) => key === 't')?.[1];
  const signatures = parts.filter(([key]) => key === 'v1').map(x => x[1]);
  assert(/^\d+$/.test(t || '') && Math.abs(timestamp / 1000 - Number(t)) <= 300, 'Webhook timestamp invalid', 401);
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), {name:'HMAC',hash:'SHA-256'}, false, ['sign']);
  const bytes = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${t}.${raw}`));
  const expected = Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2,'0')).join('');
  assert(signatures.some(s => safeEqual(s,expected)), 'Webhook signature invalid', 401);
}
export function createService(env, suppliedProvider, suppliedCatalog = catalog, markets = configuredMarkets) {
  const db = env.DB;
  const simulation = env.MODE === 'simulation';
  const live = env.MODE === 'production';
  assert(['simulation','sandbox','production'].includes(env.MODE), 'Unknown commerce mode', 503);
  assert(env.ADMIN_TOKEN?.length >= 32, 'Administrative authentication missing', 503);
  // Production refuses to start without the seller master data every invoice and confirmation needs.
  if (live) for (const name of ['SELLER_NAME','SELLER_ADDRESS','OPERATOR_EMAIL','TERMS_URL','WITHDRAWAL_URL'])
    assert(typeof env[name] === 'string' && env[name].trim(), `Production configuration missing: ${name}`, 503);
  const provider = suppliedProvider || (!simulation ? providers(env) : null);
  const keyPattern = live ? /^rk_live_/ : /^sk_test_/;
  const sessionPrefix = live ? 'cs_live_' : 'cs_test_';
  const pilot = live && env.LIVE_PILOT_ONLY === 'true';
  // Paid orders wait this long before they reach the printer, so a cancellation in that time always stops the print.
  const holdMinutes = Number(env.CANCEL_HOLD_MINUTES ?? (simulation ? 0 : CANCEL_WINDOW_MINUTES));
  assert(Number.isInteger(holdMinutes) && holdMinutes >= 0 && holdMinutes <= 1440, 'Cancellation window invalid', 503);
  const offeredItems = pilot ? suppliedCatalog.items.filter(item => releasePlan.pilot_skus.includes(item.sku)) : suppliedCatalog.items;
  // Three locks per live market: a complete entry with both decisions (country-config), LIVE_COUNTRIES, and for the pilot a released plan.
  const openMarkets = () => live ? String(env.LIVE_COUNTRIES || '').split(',').map(x => x.trim().toUpperCase())
    .filter(x => marketFindings(x,markets[x]).length === 0 && (!pilot || releasePlan.live_enabled)) : Object.keys(markets);
  const counted = ['PAID','SUBMITTING','SUBMISSION_UNKNOWN','PRINT_SUBMITTED','IN_PRODUCTION','SHIPPED','DELIVERED','REFUND_PENDING'];
  // Sales limits per market (tax thresholds), gross cents and optionally orders over a rolling 365 days; in the US per state (economic nexus).
  const perRegion = address => markets[address.country_code]?.regions?.limit_per_region === true;
  function marketKey(address) {return perRegion(address) ? `${address.country_code}-${address.state_code}` : address.country_code;}
  function limits(address) {
    const tax = markets[address.country_code]?.tax;
    return {gross:tax?.sales_limit_cents ?? null, count:tax?.sales_limit_orders ?? null};
  }
  async function marketVolume(address) {
    // Rolling 365 days: never less strict than calendar-year (US states) or 12-month/4-quarter rules (AU, CA).
    const since = new Date(Date.now() - 365*24*3600*1000).toISOString();
    const row = await query(`SELECT COALESCE(SUM(json_extract(data,'$.total')),0) AS gross, COUNT(*) AS n FROM orders WHERE status IN (${counted.map(() => '?').join(',')}) AND json_extract(data,'$.address.country_code')=? AND (?='' OR json_extract(data,'$.address.state_code')=?) AND created>=?`,
      ...counted, address.country_code, perRegion(address) ? address.state_code : '', address.state_code || '', since).first();
    return {gross:Number(row?.gross || 0), count:Number(row?.n || 0), since};
  }
  const query = (sql, ...args) => db.prepare(sql).bind(...args);
  async function get(id) {
    const row = await query('SELECT * FROM orders WHERE id=?', id).first();
    assert(row, 'Order not found', 404);
    return {...row, data:JSON.parse(row.data)};
  }
  const event = (id, kind, data = {}) => query('INSERT INTO events VALUES (?,?,?,?,?)', uuid(), id, now(), kind, JSON.stringify(data));
  const mail = (order, kind, body) => query('INSERT INTO outbox (id,order_id,created,kind,recipient,body) VALUES (?,?,?,?,?,?)', uuid(), order.id, now(), kind, order.data.email, JSON.stringify(renderMessage(order,kind,body,env)));
  // One message to the publisher per order and cause; the fixed id makes repeated runs harmless.
  const alert = (order, code, details = {}) => query('INSERT OR IGNORE INTO outbox (id,order_id,created,kind,recipient,body) VALUES (?,?,?,?,?,?)',
    `alert-${order.id}-${code}${details.round?`-${details.round}`:''}`, order.id, now(), 'OPERATOR_ALERT', env.OPERATOR_EMAIL || readiness.operator_email, JSON.stringify(renderMessage(order,'OPERATOR_ALERT',{code,...details},env)));
  const withdrawalOf = id => query("SELECT id FROM requests WHERE order_id=? AND kind='WITHDRAWAL'",id).first();
  async function transition(order, status, extra = {}, message = {}) {
    assert(statuses.includes(status), 'Invalid status');
    const result = await query('UPDATE orders SET status=?,data=?,updated=? WHERE id=? AND status=?', status, JSON.stringify({...order.data,...extra}), now(), order.id, order.status).run();
    assert(result.meta.changes === 1, 'Order changed concurrently; reload', 409);
    await event(order.id,status,message).run();
    return get(order.id);
  }
  function address(input) {
    const result = {};
    for (const [name, length, required] of [['name',35,true],['street1',30,true],['street2',30,false],['city',30,true],['postcode',64,true],['state_code',3,false],['phone_number',20,true],['country_code',2,true]]) {
      const value = String(input?.[name] || '').trim();
      assert(value.length <= length && (!required || value.length > 0) && !/[\u0000-\u001f]/.test(value), `Invalid address: ${name}`);
      result[name] = value;
    }
    const market = markets[result.country_code];
    assert(market, 'We do not deliver to this country');
    assert(openMarkets().includes(result.country_code), 'Direct sales are not open for this country', 409);
    assert(/^\+?[\d\s\-./()]{8,20}$/.test(result.phone_number), 'Phone number required by Lulu');
    // Only regions we deliver to. Sales limits may count per region, so an invented code must never open a fresh one.
    assert(!market.regions || market.regions.allowed.includes(result.state_code), `Please choose a ${(market.regions?.label.en || 'state').toLowerCase()} we deliver to`);
    if (!market.regions) result.state_code = '';
    assert(simulation || !market.postcode?.pattern || new RegExp(market.postcode.pattern).test(result.postcode), `Please check the ${market.postcode?.label.en || 'postal code'}`);
    return result;
  }
  async function quote(body) {
    assert(Array.isArray(body.items) && body.items.length > 0 && body.items.length <= 20, 'Empty or oversized cart');
    assert(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email || '') && body.email.length <= 254, 'Valid email required');
    if (simulation) assert(body.email.endsWith('.invalid'), 'Use a fictional .invalid email in simulation');
    const shipping = address(body.address);
    const market = markets[shipping.country_code], currency = market.currency;
    const seen = new Set();
    const items = body.items.map(line => {
      assert(!seen.has(line.sku), 'Duplicate cart line'); seen.add(line.sku);
      const book = offeredItems.find(i => i.sku === line.sku);
      assert(book && Number.isInteger(line.quantity) && line.quantity >= 1 && line.quantity <= 10, 'Invalid product or quantity');
      assert(market.formats.includes(book.format), 'This format is not available in your country', 409);
      // Copyright terms differ by country; a title may be free in one and protected in another.
      assert(!book.excluded_countries?.includes(shipping.country_code), 'This title is not available in your country', 409);
      if (!simulation) {
        assert(productFindings(book,currency).length===0,'Product print evidence or approval missing',409);
        assert(book.approved && book.print_assets && Number.isSafeInteger(book.prices[currency]) && book.prices[currency] > 0, 'Product not approved for sandbox', 409);
        for (const asset of Object.values(book.print_assets)) {
          assert(/^https:\/\//.test(asset.url) && /^[a-f0-9]{64}$/.test(asset.sha256), 'Print asset evidence missing', 409);
        }
      }
      return {...book, quantity:line.quantity, unit:simulation ? book.demo_cents : book.prices[currency]};
    });
    const shipping_level = body.shipping_level || 'MAIL';
    assert(['MAIL','PRIORITY_MAIL','GROUND_HD','GROUND_BUS','GROUND','EXPEDITED','EXPRESS'].includes(shipping_level), 'Shipping level invalid');
    const merchandise = items.reduce((sum,i) => sum+i.unit*i.quantity,0);
    let costs = {cost_cents:items.reduce((sum,i) => sum+(i.format === 'Hardcover' ? 1500 : 900)*i.quantity,0)+650};
    if (!simulation) costs = await provider.quote(items,shipping,currency,shipping_level);
    if (costs.cost_currency && costs.cost_currency !== currency) {
      // Reviewed rate fx_eur (market currency per euro; Lulu bills in euros) plus a safety buffer (default 5 %), always rounded up.
      const rate = costs.cost_currency === 'EUR' ? market.fx_eur : NaN, buffer = Number(env.FX_BUFFER_BPS ?? 500);
      assert(Number.isFinite(rate) && rate > 0 && Number.isInteger(buffer) && buffer >= 0 && buffer <= 5000, 'Reviewed exchange rate missing', 409);
      costs = {...costs, supplier_cents:costs.cost_cents, cost_cents:Math.ceil(costs.cost_cents * rate * (10000 + buffer) / 10000)};
    }
    if (live) assert(env.MAIL_READY === 'true', 'Order confirmation mail not configured', 503);
    // Tax policy must supply explicit reviewed gross shipping/retail prices. Lulu tax is a supplier cost, never retail tax.
    assert(simulation || env.TAX_POLICY_APPROVED === 'true', 'Destination tax policy not approved', 409);
    // One shipping price per order: that of the dearest format in the cart.
    const delivery = simulation ? 650 : Math.max(...items.map(i => market.shipping_cents?.[i.format] ?? NaN));
    assert(Number.isSafeInteger(delivery) && delivery >= 0, 'Reviewed shipping price missing', 409);
    const total = merchandise + delivery;
    const tax_bps = simulation ? 0 : market.tax?.retail_bps ?? NaN;
    const fee_bps = simulation ? 350 : Number(env.PAYMENT_FEE_BPS);
    const fee_fixed = simulation ? 30 : market.payment_fixed_cents ?? NaN;
    assert(Number.isInteger(tax_bps) && tax_bps >= 0 && tax_bps <= 10000 && Number.isInteger(fee_bps) && fee_bps >= 0 && fee_bps <= 10000 && Number.isInteger(fee_fixed) && fee_fixed >= 0,'Reviewed tax/payment cost missing',409);
    const retail_net = Math.floor(total*10000/(10000+tax_bps));
    const payment_fee = Math.ceil(total * fee_bps / 10000) + fee_fixed;
    const margin = retail_net - costs.cost_cents - payment_fee;
    assert(Number.isSafeInteger(costs.cost_cents) && margin >= Number(env.MIN_MARGIN_CENTS || 100), 'Cost exceeds reviewed margin', 409);
    const limit = limits(shipping);
    if (live) assert(Number.isSafeInteger(limit.gross) && limit.gross > 0, 'Market sales limit missing', 409);
    if (limit.gross !== null || limit.count !== null) {
      const volume = await marketVolume(shipping);
      assert(limit.gross === null || volume.gross + total <= limit.gross, 'Market sales limit reached; tax registration review required', 409);
      assert(limit.count === null || volume.count + 1 <= limit.count, 'Market order count limit reached; tax registration review required', 409);
    }
    const id = uuid(); const token = uuid()+uuid();
    const data = {returns_policy:market.returns_policy, returns_url:market.pages?.withdrawal || env.WITHDRAWAL_URL || null, email:body.email, language:body.language==='en'?'en':'de', address:shipping, currency, items, shipping_level, merchandise, delivery, total,
      retail_net, tax_bps, cost:costs.cost_cents, supplier_cost:costs.supplier_cents ?? null, payment_fee, margin, simulation, live, expires:Date.now()+15*60*1000, provider_quote:costs.raw || null};
    await db.batch([query('INSERT INTO orders (id,token,created,updated,status,data) VALUES (?,?,?,?,?,?)',id,token,now(),now(),'QUOTED',JSON.stringify(data)), event(id,'QUOTED')]);
    return {id,token,currency,merchandise,delivery,total,expires:data.expires,simulation};
  }
  async function checkout(order, origin, body = {}) {
    assert(order.data.expires > Date.now(), 'Quote expired', 409);
    if (order.status === 'PAYMENT_PENDING' && order.data.checkout_url) return {url:order.data.checkout_url};
    assert(order.status === 'QUOTED', 'Order is already being processed',409);
    // Claim before network I/O. Uncertain Stripe replies can safely retry with the same provider idempotency key.
    // Kept as evidence: where the customer says they live and which policy they saw before paying.
    const country = order.data.address.country_code;
    order = await transition(order,'PAYMENT_PENDING',{accepted:{at:now(),residence:body.resident === true ? markets[country]?.residence?.[order.data.language] || null : null,notice:checkoutNotice(country,order.data.language)}});
    return completeCheckout(order,origin);
  }
  async function completeCheckout(order, origin) {
    const session = simulation ? {id:`cs_test_${order.id}`,url:`${origin}/shop/?order=${order.id}#status`} : await provider.checkout(order,origin);
    assert(session.id?.startsWith(sessionPrefix) && (simulation ? new URL(session.url).origin === origin : new URL(session.url).origin === 'https://checkout.stripe.com'), 'Unexpected checkout response', 502);
    await query('UPDATE orders SET session_id=?,data=?,updated=? WHERE id=? AND status=?', session.id,JSON.stringify({...order.data,checkout_url:session.url,shop_url:origin}),now(),order.id,'PAYMENT_PENDING').run();
    return {url:session.url,simulation};
  }
  async function paid(id, session, eventId) {
    const order = await get(id);
    assert(session.livemode === live && session.payment_status === 'paid' && session.amount_total === order.data.total && session.currency?.toUpperCase() === order.data.currency && session.id === order.session_id, 'Payment does not match order',409);
    assert(session.client_reference_id === order.id, 'Payment reference mismatch',409);
    const exists = await query('SELECT id FROM events WHERE id=?',eventId).first();
    if (exists || order.status !== 'PAYMENT_PENDING') return {duplicate:true};
    const invoiceNumber = live ? `AET-${new Date().getUTCFullYear()}-${id.slice(0,8).toUpperCase()}` : `TEST-${new Date().getUTCFullYear()}-${id}`;
    const limit = limits(order.data.address || {});
    const before = limit.gross ? await marketVolume(order.data.address) : null;
    try {await db.batch([
      query('INSERT INTO events VALUES (?,?,?,?,?)',eventId,id,now(),'PAYMENT_VERIFIED',JSON.stringify({session_id:session.id})),
      query('UPDATE orders SET status=?,data=?,updated=? WHERE id=? AND status=?','PAID',JSON.stringify({...order.data,payment_intent:session.payment_intent,paid_at:now()}),now(),id,'PAYMENT_PENDING'),
      query('INSERT INTO documents VALUES (?,?,?,?,?)',uuid(),id,now(),live?'INVOICE':'INVOICE_DRAFT',JSON.stringify({schema_version:1,number:invoiceNumber,legal_status:live?'INVOICE':'DRAFT_NOT_A_TAX_INVOICE',order_id:id,issued:now(),
        seller:live?{name:env.SELLER_NAME,address:env.SELLER_ADDRESS,email:env.CUSTOMER_EMAIL||env.OPERATOR_EMAIL,phone:env.SELLER_PHONE||null,tax_note:env.SELLER_TAX_NOTE||null}:null,
        customer:{email:order.data.email,address:order.data.address},currency:order.data.currency,lines:order.data.items.map(i=>({sku:i.sku,isbn:i.isbn,title:i.title,quantity:i.quantity,unit_gross_cents:i.unit,line_gross_cents:i.unit*i.quantity})),shipping_gross_cents:order.data.delivery,total_gross_cents:order.data.total,retail_net_cents:order.data.retail_net,retail_tax_bps:order.data.tax_bps,seller_details_status:live?'FROM_PRODUCTION_CONFIGURATION':'REQUIRES_VERIFIED_LEGAL_MASTER_DATA'})),
      mail(order,'ORDER_RECEIPT',{order_id:id,total:order.data.total,currency:order.data.currency,simulation,invoice_number:invoiceNumber})
    ]);} catch(error) {
      if ((await get(id)).status !== 'PAYMENT_PENDING') return {duplicate:true};
      throw error;
    }
    const billing = session.customer_details?.address?.country;
    if (billing && billing !== order.data.address?.country_code && markets[order.data.address?.country_code]?.residence) await alert(order,'BILLING_COUNTRY_DIFFERS',{billing}).run();
    if (before) {
      // One operator warning when this payment carries the market across 80 % of its sales limit.
      const after = await marketVolume(order.data.address), mark = limit.gross * 0.8;
      if (before.gross < mark && after.gross >= mark) await query('INSERT INTO outbox (id,order_id,created,kind,recipient,body) VALUES (?,?,?,?,?,?)',uuid(),id,now(),'MARKET_LIMIT_WARNING',env.OPERATOR_EMAIL || readiness.operator_email,
        JSON.stringify(renderMessage(order,'MARKET_LIMIT_WARNING',{market:marketKey(order.data.address),percent:Math.floor(after.gross*100/limit.gross),gross:after.gross,limit:limit.gross,currency:order.data.currency,count:after.count,since:after.since.slice(0,10)},env))).run();
    }
    return {received:true};
  }
  async function submit(id) {
    let order = await get(id);
    assert(order.status === 'PAID','Only confirmed payments can enter fulfillment',409);
    assert(!await withdrawalOf(id) && !order.refunded,'Refund or withdrawal requires resolution before printing',409);
    assert((order.data.paid_at || '') <= new Date(Date.now()-holdMinutes*MINUTE).toISOString(),'Die Stornofrist des Kunden läuft noch; Druck erst danach starten',409);
    if (!simulation) {
      assert(!order.data.integration_fixture && Array.isArray(order.data.items) && order.data.items.length > 0,'Integration fixtures cannot print',409);
      for (const item of order.data.items) {
        const current = suppliedCatalog.items.find(book => book.sku === item.sku);
        assert(current && productFindings(current,order.data.currency).length === 0 && productFindings(item,order.data.currency).length === 0,'Current product approval missing before printing',409);
        assert(JSON.stringify(current.print_assets) === JSON.stringify(item.print_assets) && current.package === item.package && current.pages === item.pages,'Print evidence changed after quotation',409);
      }
    }
    // Claim and cancellation check in one statement: a cancellation that arrives at the same moment wins.
    const claim = await query("UPDATE orders SET status='SUBMITTING',data=?,updated=? WHERE id=? AND status='PAID' AND refunded=0 AND NOT EXISTS(SELECT 1 FROM requests WHERE order_id=orders.id AND kind='WITHDRAWAL')",
      JSON.stringify({...order.data,submitted_at:now()}),now(),id).run();
    assert(claim.meta.changes === 1,'Order changed concurrently; reload',409);
    await event(id,'SUBMITTING').run();
    order = await get(id);
    try {
      const job = simulation ? {id:`sim-${uuid()}`,status:{name:'CREATED'}} : await provider.submit(order);
      assert(job.id,'Print job id missing',502);
      await query('UPDATE orders SET job_id=? WHERE id=? AND status=?',String(job.id),id,'SUBMITTING').run();
      return transition(await get(id),'PRINT_SUBMITTED',{lulu_status:job.status?.name || 'CREATED'},{job_id:String(job.id)});
    } catch {
      // No automatic retry: Lulu external_id is a reference, not documented as an idempotency guarantee.
      await alert(order,'PRINT_SUBMISSION_UNKNOWN').run();
      return transition(await get(id),'SUBMISSION_UNKNOWN',{}, {reason:'Provider outcome uncertain; reconcile before any resubmission'});
    }
  }
  async function reconcile(id, jobId) {
    let order = await get(id);
    assert(['SUBMISSION_UNKNOWN','SUBMITTING'].includes(order.status),'Reconciliation not needed',409);
    assert(!simulation,'Simulation cannot attach a real Lulu job',409);
    const job = await provider.getJob(jobId);
    assert(job.external_id === order.id,'Lulu job belongs to another order',409);
    await query('UPDATE orders SET job_id=? WHERE id=?',String(job.id),id).run();
    return transition(order,'PRINT_SUBMITTED',{lulu_status:job.status?.name},{job_id:String(job.id)});
  }
  async function poll(id, demoStatus) {
    const order = await get(id);
    assert(order.job_id && ['PRINT_SUBMITTED','IN_PRODUCTION','SHIPPED'].includes(order.status),'Order is not pollable',409);
    const job = simulation ? {status:{name:demoStatus || 'SHIPPED'},line_items:[]} : await provider.getJob(order.job_id);
    await query('UPDATE orders SET data=?,updated=? WHERE id=? AND status=?',JSON.stringify({...order.data,lulu_status:job.status?.name || 'UNKNOWN',last_provider_check:now()}),now(),id,order.status).run();
    const next = fromLulu[job.status?.name];
    const since = Date.now() - Date.parse(order.data.submitted_at || order.created);
    if (job.status?.name === 'UNPAID' && since > 60*MINUTE) await alert(order,'PRINT_UNPAID',{job_id:order.job_id}).run();
    if (!next) {await alert(order,'PRINT_STATUS_UNKNOWN',{job_id:order.job_id,status:job.status?.name || 'UNKNOWN'}).run(); await event(id,'PROVIDER_STATUS_REVIEW',{status:job.status?.name || 'UNKNOWN'}).run(); return order;}
    if (next === 'CANCELLED' && order.refunded === order.data.total) return transition(await get(id),'REFUNDED',{},{provider:job.status.name});
    if (next === 'CANCELLED') {await alert(order,'PRINT_JOB_FAILED',{job_id:order.job_id,status:job.status.name}).run(); await event(id,'PROVIDER_FAILURE_REVIEW',{status:job.status.name}).run(); return order;}
    if (fulfillmentRank[next] <= fulfillmentRank[order.status]) return order;
    const changed = await transition(order,next,{lulu_status:job.status.name,tracking:job.line_items || []});
    await mail(changed,'FULFILLMENT_UPDATE',{status:next,tracking:changed.data.tracking}).run();
    return changed;
  }
  async function withdrawal(order, body) {
    assert(!['QUOTED','PAYMENT_PENDING'].includes(order.status),'No confirmed order to withdraw',409);
    const existing = await withdrawalOf(order.id);
    if (existing) return {request_id:existing.id,received:true};
    const id = uuid();
    await db.batch([query('INSERT INTO requests VALUES (?,?,?,?,?)',id,order.id,now(),'WITHDRAWAL',JSON.stringify({email:order.data.email,note:String(body.note || '').slice(0,2000)})),
      event(order.id,'WITHDRAWAL_RECEIVED',{request_id:id})]);
    // Read again after the request is stored: from here on submit() can no longer start the print.
    const current = await get(order.id), stopped = current.status === 'PAID', late = !stopped && lateCancel(current);
    if (stopped || late) await query("UPDATE requests SET data=json_set(data,'$.refund_due',json('true')) WHERE id=?",id).run();
    await db.batch([mail(order,'WITHDRAWAL_RECEIPT',{request_id:id,received:now(),stopped,late,lapsed:body.lapsed === true}),
      alert(current,'CANCELLATION_REQUEST',{stopped,late,job_id:current.job_id})]);
    return {request_id:id,received:true,stopped,late};
  }
  // Shipping will be late: tell the customer before the promised date passes, with a new date and a free cancellation (16 CFR 435.2(b)).
  async function announceDelay(order, body) {
    assert(unshipped.includes(order.status) && order.data.paid_at && !order.refunded && !await withdrawalOf(order.id),'Keine offene Bestellung, die noch versandt wird',409);
    const until = String(body.until || ''), reason = String(body.reason || '').trim(), current = shipBy(order.data);
    assert(/^\d{4}-\d{2}-\d{2}$/.test(until) && Number.isFinite(Date.parse(until)) && Date.parse(until) > current-DAY,'Neues Versanddatum nach der bisherigen Frist angeben');
    assert(reason.length >= 5 && reason.length <= 300 && !/[\u0000-\u001f]/.test(reason),'Grund in der Sprache des Kunden angeben');
    assert(current > Date.now(),'Die Frist ist schon abgelaufen: Bestellung stornieren und voll erstatten',409);
    assert(!order.data.delay?.consent_required || order.data.delay.consented_at,'Der Kunde hat der letzten Verzögerung noch nicht zugestimmt',409);
    // First delay of at most 30 days: silence counts as consent. Anything longer, and every further delay, needs an express yes.
    const original = Date.parse(order.data.paid_at)+SHIP_DAYS*DAY;
    const consent_required = !!order.data.delay || Date.parse(until) > original+SHIP_DAYS*DAY;
    const respond_by = new Date(Math.min(current,Date.parse(until))).toISOString();
    const delay = {until,reason,noticed_at:now(),round:(order.data.delay?.round || 0)+1,consent_required,respond_by,consented_at:null};
    order = await transition(order,order.status,{delay},{delay});
    await mail(order,'DELAY_NOTICE',delay).run();
    return order;
  }
  async function acceptDelay(order) {
    assert(order.data.delay && unshipped.includes(order.status) && !await withdrawalOf(order.id),'No delay to accept',409);
    if (order.data.delay.consented_at) return order;
    assert(!order.data.delay.consent_required || Date.parse(order.data.delay.respond_by) > Date.now(),'The time to accept has passed; your order will be refunded',409);
    return transition(order,order.status,{delay:{...order.data.delay,consented_at:now()}},{delay_accepted:order.data.delay.until});
  }
  async function refund(order, body) {
    assert(!live,'Production refunds are handled in the Stripe dashboard',409);
    assert(Number.isInteger(body.amount) && body.amount > 0 && body.amount <= order.data.total-order.refunded,'Refund exceeds remaining payment',409);
    assert(['PAID','REFUNDED'].includes(order.status),'Printing has begun or payment is unconfirmed; resolve manually',409);
    assert(/^[a-zA-Z0-9_-]{8,80}$/.test(body.request_id || ''),'Stable refund request id required');
    const existing = await query('SELECT * FROM requests WHERE id=?',body.request_id).first();
    if (existing) return {request_id:existing.id,status:'MANUAL_RECONCILIATION_REQUIRED'};
    // Reserve BEFORE network I/O, so an uncertain timeout never permits a duplicate refund or overspend.
    const reserve = await query('UPDATE orders SET refunded=refunded+?,updated=? WHERE id=? AND refunded=? AND status=?',body.amount,now(),order.id,order.refunded,order.status).run();
    assert(reserve.meta.changes === 1,'Concurrent refund; reload',409);
    await query('INSERT INTO requests VALUES (?,?,?,?,?)',body.request_id,order.id,now(),'REFUND_PENDING',JSON.stringify({amount:body.amount})).run();
    try {
      const result = simulation ? {id:`re_sim_${uuid()}`,status:'succeeded'} : await provider.refund(order,body.amount,body.request_id);
      await query('UPDATE requests SET kind=?,data=? WHERE id=?','REFUND_RECORDED',JSON.stringify({amount:body.amount,provider:result}),body.request_id).run();
      await event(order.id,'REFUND_RECORDED',{amount:body.amount,provider_id:result.id}).run();
      assert(['succeeded','pending','requires_action'].includes(result.status),'Refund needs review',502);
      if (order.refunded+body.amount === order.data.total) await transition(await get(order.id),result.status === 'succeeded' ? 'REFUNDED' : 'REFUND_PENDING');
      await mail(order,'REFUND_RECEIPT',{amount:body.amount,currency:order.data.currency,provider_status:result.status}).run();
      return {request_id:body.request_id,provider:result};
    } catch {
      await event(order.id,'REFUND_UNKNOWN',{request_id:body.request_id}).run();
      return {request_id:body.request_id,status:'MANUAL_RECONCILIATION_REQUIRED'};
    }
  }
  // Refunds issued in the Stripe dashboard (the only way in production) reach the shop here, so a refunded book is never printed.
  // Stripe reports the running total per charge; repeated or late notices change nothing.
  async function refundNotice(charge, eventId) {
    assert(charge.livemode === live && Number.isSafeInteger(charge.amount_refunded) && charge.amount_refunded > 0, 'Refund notice invalid', 409);
    const row = charge.payment_intent ? await query("SELECT id FROM orders WHERE json_extract(data,'$.payment_intent')=?",String(charge.payment_intent)).first() : null;
    if (!row) return {ignored:true};
    const before = await get(row.id);
    assert(charge.currency?.toUpperCase() === before.data.currency && charge.amount_refunded <= before.data.total, 'Refund does not match order', 409);
    const raised = await query('UPDATE orders SET refunded=?,updated=? WHERE id=? AND refunded<?',charge.amount_refunded,now(),row.id,charge.amount_refunded).run();
    await query('INSERT OR IGNORE INTO events VALUES (?,?,?,?,?)',eventId,row.id,now(),'STRIPE_REFUND',JSON.stringify({refunded:charge.amount_refunded})).run();
    let order = await get(row.id);
    const full = order.refunded === order.data.total, dead = fromLulu[order.data.lulu_status] === 'CANCELLED';
    if (full && (order.status === 'PAID' || (order.status === 'PRINT_SUBMITTED' && dead))) order = await transition(order,'REFUNDED');
    else if (full && ['SUBMITTING','SUBMISSION_UNKNOWN','PRINT_SUBMITTED','IN_PRODUCTION'].includes(order.status)) await alert(order,'REFUNDED_STILL_PRINTING',{job_id:order.job_id}).run();
    else if (order.status === 'PAID') await alert(order,'PARTIAL_REFUND_BEFORE_PRINT').run();
    if (raised.meta.changes === 1) await mail(order,'REFUND_RECEIPT',{amount:charge.amount_refunded-before.refunded,currency:order.data.currency,provider_status:'succeeded'}).run();
    return {received:true};
  }
  const publicOrder = (o, requested = false) => ({id:o.id,status:o.status,country:o.data.address?.country_code || null,returns_policy:o.data.returns_policy || null,cancellation_requested:requested,late_cancel:lateCancel(o),delay:o.data.delay?{until:o.data.delay.until,reason:o.data.delay.reason,consent_required:o.data.delay.consent_required,respond_by:o.data.delay.respond_by,accepted:!!o.data.delay.consented_at}:null,created:o.created,currency:o.data.currency,total:o.data.total,refunded:o.refunded,simulation:o.data.simulation,
    items:o.data.items.map(i=>({sku:i.sku,title:i.title,format:i.format,quantity:i.quantity,unit:i.unit})),tracking:o.data.tracking || []});
  // print:false (AUTO_FULFILLMENT off): the publisher releases every print by hand and is told when one is due;
  // status checks, shipping emails and warnings run all the same.
  async function processQueue({print = true} = {}) {
    const due = `status='PAID' AND refunded=0 AND COALESCE(json_extract(data,'$.paid_at'),'')<=? AND NOT EXISTS(SELECT 1 FROM requests WHERE order_id=orders.id AND kind='WITHDRAWAL')`;
    const cutoff = new Date(Date.now()-holdMinutes*MINUTE).toISOString();
    if (!print) for (const row of (await query(`SELECT id FROM orders WHERE ${due} AND NOT EXISTS(SELECT 1 FROM outbox WHERE id='alert-'||orders.id||'-PRINT_RELEASE_NEEDED') LIMIT 50`,cutoff).all()).results)
      await alert(await get(row.id),'PRINT_RELEASE_NEEDED').run();
    // New prints first, then the jobs not looked at for longest; cancelled and still-held orders take no slot.
    const candidates=(await query(`SELECT id,status FROM orders WHERE status IN ('PRINT_SUBMITTED','IN_PRODUCTION') OR (${print ? 1 : 0}=1 AND ${due})
      ORDER BY status='PAID' DESC, updated LIMIT 10`,cutoff).all()).results;
    const result=[];
    for(const order of candidates) {
      try {const updated=order.status==='PAID'?await submit(order.id):await poll(order.id);result.push({id:order.id,status:updated.status});}
      catch(error) {
        result.push({id:order.id,status:'REVIEW_REQUIRED'});
        await query('UPDATE orders SET updated=? WHERE id=?',now(),order.id).run(); // next run starts with the others
        const current=await get(order.id);
        if(current.status==='PAID'&&!await withdrawalOf(order.id))await alert(current,'PRINT_NOT_STARTED',{reason:error.status?error.message:'Technischer Fehler'}).run();
        const checked=current.data.last_provider_check||current.data.submitted_at||current.created;
        if(['PRINT_SUBMITTED','IN_PRODUCTION'].includes(current.status)&&Date.now()-Date.parse(checked)>DAY)await alert(current,'PRINT_STATUS_UNREACHABLE',{job_id:current.job_id}).run();
      }
    }
    await watch();
    return result;
  }
  // Orders nobody is moving: interrupted while being sent to the printer, or close to the promised 30 days to dispatch.
  async function watch() {
    const before = age => new Date(Date.now()-age).toISOString();
    const rows=(await query(`SELECT id,status FROM orders WHERE (status='SUBMITTING' AND updated<?)
      OR (status IN ('PAID','SUBMITTING','SUBMISSION_UNKNOWN','PRINT_SUBMITTED','IN_PRODUCTION') AND refunded=0 AND json_extract(data,'$.paid_at')<?)`,before(15*MINUTE),before(14*DAY)).all()).results;
    for(const row of rows) {
      const order=await get(row.id);
      if(row.status==='SUBMITTING')await alert(order,'PRINT_SUBMISSION_UNKNOWN').run();
      if((order.data.paid_at||'9')>=before(14*DAY)||await withdrawalOf(row.id))continue;
      await alert(order,'DISPATCH_DEADLINE',{job_id:order.job_id,paid:order.data.paid_at?.slice(0,10)}).run();
      const {delay}=order.data,due=shipBy(order.data),round=delay?.round||0,date=new Date(due-(delay?DAY:0)).toISOString().slice(0,10);
      const fresh=order.status==='PAID'||Date.now()-Date.parse(order.data.last_provider_check||0)<DAY;
      // No yes to a delay that needs one: the order is cancelled and refunded, unless we cannot see whether it has just shipped.
      if(delay?.consent_required&&!delay.consented_at&&Date.parse(delay.respond_by)<Date.now()&&fresh)await withdrawal(order,{note:'Keine Zustimmung zur Verzögerung, automatisch storniert',lapsed:true});
      else if(due<Date.now()||(delay?.consent_required&&!delay.consented_at&&Date.parse(delay.respond_by)<Date.now()))await alert(order,'DISPATCH_OVERDUE',{job_id:order.job_id,date,round}).run();
      else if(due-Date.now()<7*DAY)await alert(order,'DISPATCH_NOTICE_DUE',{job_id:order.job_id,date,round}).run();
    }
    // Refunds are promised within seven calendar days and issued by hand in Stripe: remind in time.
    const open=(await query(`SELECT order_id FROM requests JOIN orders ON orders.id=requests.order_id WHERE requests.kind='WITHDRAWAL' AND json_extract(requests.data,'$.refund_due')=1
      AND requests.created<? AND orders.refunded<json_extract(orders.data,'$.total')`,before(3*DAY)).all()).results;
    for(const row of open)await alert(await get(row.order_id),'REFUND_DUE').run();
  }
  // Address data of orders that were never paid is not kept: gone 30 days after the last change.
  async function purgeUnpaid() {
    const old = `SELECT id FROM orders WHERE status IN ('QUOTED','PAYMENT_PENDING') AND updated<?
      AND NOT EXISTS(SELECT 1 FROM events WHERE order_id=orders.id AND kind='PAYMENT_VERIFIED')
      AND NOT EXISTS(SELECT 1 FROM documents WHERE order_id=orders.id) AND NOT EXISTS(SELECT 1 FROM outbox WHERE order_id=orders.id)
      AND NOT EXISTS(SELECT 1 FROM requests WHERE order_id=orders.id) ORDER BY updated LIMIT 50`;
    const ids = (await query(old,new Date(Date.now()-30*DAY).toISOString()).all()).results.map(row=>row.id);
    for (const id of ids) await db.batch([query('DELETE FROM events WHERE order_id=?',id),query("DELETE FROM orders WHERE id=? AND status IN ('QUOTED','PAYMENT_PENDING')",id)]);
    return {deleted:ids.length};
  }
  async function route(request) {
    try {
      const url = new URL(request.url); const path = url.pathname;
      if (simulation) assert(['127.0.0.1','localhost','[::1]'].includes(url.hostname),'Simulation is local only',403);
      assert(!env.STRIPE_KEY || keyPattern.test(env.STRIPE_KEY),'Stripe key does not match mode',503);
      if (request.method !== 'GET' && path !== '/api/webhooks/stripe') {
        assert(request.headers.get('Origin') === url.origin,'Same-origin request required',403);
        assert(request.headers.get('Content-Type')?.includes('application/json'),'JSON required',415);
      }
      if (path.startsWith('/api/admin/')) {
        assert(safeEqual(request.headers.get('Authorization') || '',`Bearer ${env.ADMIN_TOKEN}`),'Administrative login required',401);
      }
      if (path === '/api/catalog' && request.method === 'GET') return json({simulation,live,live_enabled:live && openMarkets().length > 0,countries:Object.fromEntries(openMarkets().map(c=>[c,markets[c].currency])),markets:Object.fromEntries(openMarkets().map(c=>[c,publicMarket(markets[c])])),
        legal:live?{terms:env.TERMS_URL,withdrawal:env.WITHDRAWAL_URL,privacy:env.PRIVACY_URL||null,shipping:env.SHIPPING_URL||null,imprint:env.IMPRINT_URL||null}:null,seller:env.SELLER_NAME?{name:env.SELLER_NAME,address:env.SELLER_ADDRESS,phone:env.SELLER_PHONE||null,email:env.CUSTOMER_EMAIL||env.OPERATOR_EMAIL}:null,items:offeredItems.map(i=>({sku:i.sku,title:i.title,author:i.author,format:i.format,isbn:i.isbn,language:i.language,cover:i.cover||null,approved:i.approved,excluded_countries:i.excluded_countries||[],prices:simulation?Object.fromEntries(Object.values(markets).map(m=>[m.currency,i.demo_cents])):i.prices}))});
      if (path === '/api/quote' && request.method === 'POST') return json(await quote(await request.json()),201);
      if (path === '/api/webhooks/stripe' && request.method === 'POST') {
        assert(!simulation,'External webhooks disabled in simulation',403);
        const raw = await request.text(); assert(raw.length <= 128000,'Webhook too large',413);
        await stripeSignature(raw,request.headers.get('Stripe-Signature'),env.STRIPE_WEBHOOK_SECRET);
        const payload = JSON.parse(raw);
        assert(payload.livemode === live && /^evt_/.test(payload.id || ''),'Webhook mode mismatch or invalid event',409);
        if (payload.type === 'charge.refunded') return json(await refundNotice(payload.data.object,payload.id));
        if (!['checkout.session.completed','checkout.session.async_payment_succeeded'].includes(payload.type)) return json({ignored:true});
        if (payload.data.object.payment_status !== 'paid') return json({awaiting_payment:true});
        return json(await paid(payload.data.object.client_reference_id,payload.data.object,payload.id));
      }
      const customer = path.match(/^\/api\/orders\/([a-f0-9-]+)(?:\/(checkout|withdrawal|delay))?$/);
      if (customer) {
        const order = await get(customer[1]);
        assert(safeEqual(request.headers.get('X-Order-Token') || '',order.token),'Order access denied',403);
        if (request.method === 'GET' && !customer[2]) return json(publicOrder(order,!!await withdrawalOf(order.id)));
        if (request.method === 'POST' && customer[2] === 'checkout') {
          const body = await request.json();
          assert(live ? body.accepted_terms === true : body.accepted_test === true, live ? 'Acceptance of the terms required' : 'Test acknowledgement required');
          // The delivery address alone does not show which consumer law applies. Nobody waives a right by answering.
          assert(!markets[order.data.address?.country_code]?.residence || body.resident === true,'Please email us before you order if you normally live in another country',409);
          // Recovery only for Stripe's safely idempotent session creation.
          return json(order.status === 'PAYMENT_PENDING' && !order.data.checkout_url ? await completeCheckout(order,url.origin) : await checkout(order,url.origin,body));
        }
        if (request.method === 'POST' && customer[2] === 'withdrawal') {const body = await request.json();return json(await withdrawal(order,{note:body.note}),201);}
        if (request.method === 'POST' && customer[2] === 'delay') return json(publicOrder(await acceptDelay(order)));
      }
      if (path === '/api/admin/readiness' && request.method === 'GET') return json({...readiness,markets:Object.fromEntries(Object.entries(markets).map(([c,m])=>[c,{status:m.status,findings:marketFindings(c,m)}])),mode:env.MODE,open_markets:openMarkets(),mail_ready:env.MAIL_READY === 'true',
        credentials:{stripe:keyPattern.test(env.STRIPE_KEY || ''),lulu:!!env.LULU_CLIENT_KEY,webhook:!!env.STRIPE_WEBHOOK_SECRET}});
      if (path === '/api/admin/orders' && request.method === 'GET') return json((await query("SELECT orders.*, EXISTS(SELECT 1 FROM requests WHERE order_id=orders.id AND kind='WITHDRAWAL') AS withdrawal_pending FROM orders ORDER BY created DESC LIMIT 500").all()).results.map(o=>({...o,token:undefined,data:JSON.parse(o.data)})));
      if (path === '/api/admin/outbox' && request.method === 'GET') return json((await query('SELECT * FROM outbox ORDER BY created DESC LIMIT 500').all()).results);
      if (path === '/api/admin/requests' && request.method === 'GET') return json((await query('SELECT * FROM requests ORDER BY created DESC LIMIT 500').all()).results);
      if (path === '/api/admin/documents' && request.method === 'GET') return json((await query('SELECT * FROM documents ORDER BY created DESC LIMIT 500').all()).results);
      const admin = path.match(/^\/api\/admin\/orders\/([a-f0-9-]+)\/(pay|submit|poll|refund|reconcile|cancel|delay|events)$/);
      if (admin) {
        const order = await get(admin[1]); const action = admin[2];
        if (action === 'events' && request.method === 'GET') return json((await query('SELECT * FROM events WHERE order_id=? ORDER BY created',order.id).all()).results);
        if (request.method === 'POST') {
          const body = await request.json();
          if (action === 'pay') {
            assert(simulation,'Simulated payments are local only',403);
            return json(await paid(order.id,{id:order.session_id,livemode:false,payment_status:'paid',amount_total:order.data.total,currency:order.data.currency,client_reference_id:order.id,payment_intent:`pi_sim_${order.id}`},`evt_sim_${order.id}`));
          }
          if (action === 'submit') return json(publicOrder(await submit(order.id)));
          if (action === 'poll') return json(publicOrder(await poll(order.id,body.status)));
          // Cancellations that arrive by email: same lock and same confirmation as the customer's own form.
          if (action === 'cancel') return json(await withdrawal(order,{note:'Per E-Mail eingegangen, vom Verlag erfasst'}),201);
          if (action === 'delay') return json(publicOrder(await announceDelay(order,body)),201);
          if (action === 'reconcile') return json(publicOrder(await reconcile(order.id,body.job_id)));
          if (action === 'refund') return json(await refund(order,body));
        }
      }
      return json({error:'Route not found'},404);
    } catch (error) {
      // Never forward provider response bodies, secrets, addresses or database internals to a browser.
      return json({error:error.status ? error.message : 'Request failed; review operational log'},error.status || 502);
    }
  }
  return {route,quote,get,paid,submit,poll,reconcile,refund,withdrawal,processQueue,purgeUnpaid};
}
