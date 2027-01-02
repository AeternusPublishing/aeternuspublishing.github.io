import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {database} from '../local-db.mjs';
import {createService} from '../service.mjs';
import {openMarkets} from './market-fixture.mjs';
import {markets as configured} from '../country-config.mjs';
import {renderMessage} from '../messages.mjs';
import {CANCEL_WINDOW_MINUTES} from '../public/checkout-notice.js';

const origin='https://shop.example.com', operator='operator@example.invalid';
const product={sku:'LIVE_FIXTURE_PB',title:'Fixture Book',format:'Paperback',isbn:'9780000000000',approved:true,pages:200,package:'0600X0900BWSTDPB060UW444MXX',
  prices:{USD:2500},print_assets:{cover:{url:'https://files.example.com/cover.pdf',sha256:'a'.repeat(64)},interior:{url:'https://files.example.com/interior.pdf',sha256:'b'.repeat(64)}}};
const settings={MODE:'production',ADMIN_TOKEN:'test-admin-token-with-more-than-32-characters',STRIPE_KEY:'rk_live_fixture',SELLER_NAME:'AETERNUS',SELLER_ADDRESS:'Germany',OPERATOR_EMAIL:operator,
  TERMS_URL:'https://example.com/terms/',WITHDRAWAL_URL:'https://example.com/cancellation/',LIVE_COUNTRIES:'US',MAIL_READY:'true',TAX_POLICY_APPROVED:'true',PAYMENT_FEE_BPS:'515'};
function shop(provider={},extra={}) {
  const db=database(), calls=[];
  const svc=createService({...settings,...extra,DB:db},{quote:async()=>({cost_cents:800,cost_currency:'EUR',raw:{}}),checkout:async o=>({id:`cs_live_${o.id}`,url:'https://checkout.stripe.com/c/pay/x'}),
    submit:async o=>{calls.push(o.id);return {id:4711,status:{name:'CREATED'}};},getJob:async()=>({status:{name:'IN_PRODUCTION'}}),...provider},{items:[product]},openMarkets());
  const change=async(id,data,status)=>{const o=await svc.get(id);await db.prepare('UPDATE orders SET data=?,status=? WHERE id=?').bind(JSON.stringify({...o.data,...data}),status||o.status,id).run();};
  return {db,svc,calls,change,
    alerts:async()=>(await db.prepare("SELECT recipient,body FROM outbox WHERE kind='OPERATOR_ALERT' ORDER BY created").all()).results.map(r=>({to:r.recipient,...JSON.parse(r.body)})),
    mails:async kind=>(await db.prepare('SELECT body FROM outbox WHERE kind=?').bind(kind).all()).results.map(r=>JSON.parse(r.body).text),
    call:(path,token,body)=>svc.route(new Request(origin+path,{method:body?'POST':'GET',headers:{Origin:origin,'Content-Type':'application/json','X-Order-Token':token},...(body?{body:JSON.stringify(body)}:{})})),
    async buy(state='NY') {
      const q=await svc.quote({email:'reader@example.com',language:'en',address:{name:'Jane Reader',street1:'1 Main St',city:'Albany',postcode:'12207',state_code:state,phone_number:'+1 518 555 0100',country_code:'US'},items:[{sku:product.sku,quantity:1}]});
      assert.equal((await this.call(`/api/orders/${q.id}/checkout`,q.token,{accepted_terms:true,resident:true})).status,200);
      const o=await svc.get(q.id);
      await svc.paid(o.id,{id:o.session_id,client_reference_id:o.id,amount_total:o.data.total,currency:'usd',livemode:true,payment_status:'paid'},`evt_${o.id}`);
      return q;
    }};
}
const ago=minutes=>new Date(Date.now()-minutes*60000).toISOString();

test('a paid order is held for the promised cancellation window, then printed once',async()=>{
  const s=shop(), q=await s.buy();
  await s.change(q.id,{paid_at:ago(CANCEL_WINDOW_MINUTES-1)});
  await s.svc.processQueue();assert.equal(s.calls.length,0);assert.equal((await s.svc.get(q.id)).status,'PAID');
  await s.change(q.id,{paid_at:ago(CANCEL_WINDOW_MINUTES+1)});
  await s.svc.processQueue();await s.svc.processQueue();assert.equal(s.calls.length,1);
  assert.deepEqual(await s.alerts(),[]);s.db.close();
});
test('a cancellation within the window stops the print for good; customer and publisher are told',async()=>{
  const s=shop(), q=await s.buy();
  const answer=await (await s.call(`/api/orders/${q.id}/withdrawal`,q.token,{})).json();assert.equal(answer.stopped,true);
  await s.change(q.id,{paid_at:ago(600)});
  await s.svc.processQueue();await assert.rejects(()=>s.svc.submit(q.id));assert.equal(s.calls.length,0);
  assert.match((await s.mails('WITHDRAWAL_RECEIPT'))[0],/will not be printed/);
  const alerts=await s.alerts();assert.equal(alerts.length,1);assert.equal(alerts[0].to,operator);assert.match(alerts[0].subject,/Druck angehalten/);assert.match(alerts[0].text,/Stripe/);
  assert.equal((await (await s.call(`/api/orders/${q.id}`,q.token)).json()).cancellation_requested,true);s.db.close();
});
test('a cancellation received by email can be entered by the publisher and stops the print',async()=>{
  const s=shop(), q=await s.buy(), headers={Origin:origin,'Content-Type':'application/json'}, url=`${origin}/api/admin/orders/${q.id}/cancel`;
  assert.equal((await s.svc.route(new Request(url,{method:'POST',headers,body:'{}'}))).status,401);
  const r=await s.svc.route(new Request(url,{method:'POST',headers:{...headers,Authorization:`Bearer ${settings.ADMIN_TOKEN}`},body:'{}'}));
  assert.equal((await r.json()).stopped,true);await assert.rejects(()=>s.svc.submit(q.id));s.db.close();
});
test('a cancellation that lands while the order is being claimed still wins over the printer',async()=>{
  const s=shop(), q=await s.buy();await s.change(q.id,{paid_at:ago(300)});
  const real=s.db.prepare.bind(s.db);let raced=false;
  s.db.prepare=sql=>{if(!raced&&sql.startsWith("UPDATE orders SET status='SUBMITTING'")){raced=true;real('INSERT INTO requests VALUES (?,?,?,?,?)').bind('race',q.id,ago(0),'WITHDRAWAL','{}').run();}return real(sql);};
  await assert.rejects(()=>s.svc.submit(q.id));assert.equal(raced,true);assert.equal(s.calls.length,0);assert.equal((await s.svc.get(q.id)).status,'PAID');s.db.close();
});
test('a cancellation after the hand-over never claims that printing stopped',async()=>{
  const s=shop(), q=await s.buy();await s.change(q.id,{paid_at:ago(300)});await s.svc.submit(q.id);
  const answer=await (await s.call(`/api/orders/${q.id}/withdrawal`,q.token,{})).json();assert.equal(answer.stopped,false);
  assert.match((await s.mails('WITHDRAWAL_RECEIPT'))[0],/already been passed to the printer/);
  assert.match((await s.alerts())[0].subject,/nach Übergabe/);s.db.close();
});
test('uncertain and failed print jobs each send the publisher exactly one message without customer data',async()=>{
  for(const [provider,pattern] of [[{submit:async()=>{throw new Error('timeout');}},/Unklar/],[{getJob:async()=>({status:{name:'REJECTED'}})},/gescheitert/],[{getJob:async()=>({status:{name:'NEW_STATE'}})},/Unbekannte Meldung/]]) {
    const s=shop(provider), q=await s.buy();await s.change(q.id,{paid_at:ago(600)});
    for(let i=0;i<4;i++)await s.svc.processQueue();
    const alerts=await s.alerts();assert.equal(alerts.length,1);assert.match(alerts[0].subject,pattern);
    assert.ok(!/Jane|Main St|reader@/.test(JSON.stringify(alerts)));s.db.close();
  }
});
test('an unpaid Lulu job is reported after an hour, not before',async()=>{
  const s=shop({getJob:async()=>({status:{name:'UNPAID'}})}), q=await s.buy();await s.change(q.id,{paid_at:ago(300)});await s.svc.submit(q.id);
  await s.svc.poll(q.id);assert.equal((await s.alerts()).length,0);
  await s.change(q.id,{submitted_at:ago(61)});await s.svc.poll(q.id);assert.match((await s.alerts())[0].subject,/nicht bezahlt/);s.db.close();
});
test('a blocked order, an interrupted hand-over and a late dispatch are reported',async()=>{
  const s=shop({getJob:async()=>{throw new Error('down');}});
  const blocked=await s.buy(), stuck=await s.buy(), late=await s.buy();
  await s.change(blocked.id,{paid_at:ago(600),integration_fixture:true});
  await s.change(stuck.id,{},'SUBMITTING');await s.db.prepare('UPDATE orders SET updated=? WHERE id=?').bind(ago(20),stuck.id).run();
  await s.change(late.id,{paid_at:ago(15*1440),submitted_at:ago(2*1440)},'IN_PRODUCTION');
  await s.svc.processQueue();await s.svc.processQueue();
  const subjects=(await s.alerts()).map(a=>a.subject).join('|');
  for(const pattern of [/wird nicht gedruckt/,/Unklar/,/nicht abrufbar/,/14 Tagen/])assert.match(subjects,pattern);
  assert.equal(subjects.split('|').length,4);s.db.close();
});
test('open print jobs never starve a new order',async()=>{
  const s=shop();
  for(let i=0;i<12;i++){const q=await s.buy();await s.change(q.id,{paid_at:ago(900)},'IN_PRODUCTION');await s.db.prepare('UPDATE orders SET job_id=? WHERE id=?').bind(`j${i}`,q.id).run();}
  const q=await s.buy();await s.change(q.id,{paid_at:ago(300)});await s.svc.processQueue();assert.deepEqual(s.calls,[q.id]);s.db.close();
});
test('invented US states are refused so the limit per state cannot be bypassed',async()=>{
  const s=shop();await assert.rejects(()=>s.buy('ZZ'),/choose a state/);await assert.rejects(()=>s.buy('ABC'),/choose a state/);await s.buy('HI');s.db.close();
  assert.equal(configured.US.regions.allowed.length,51);assert.equal(new Set(configured.US.regions.allowed).size,51);
});
test('unpaid orders are deleted after 30 days, paid ones never',async()=>{
  const s=shop(), paid=await s.buy();
  const open=await s.svc.quote({email:'x@example.com',address:{name:'A',street1:'1 St',city:'B',postcode:'12207',state_code:'NY',phone_number:'+1 518 555 0100',country_code:'US'},items:[{sku:product.sku,quantity:1}]});
  assert.deepEqual(await s.svc.purgeUnpaid(),{deleted:0});
  await s.db.prepare('UPDATE orders SET updated=?').bind(ago(31*1440)).run();
  assert.deepEqual(await s.svc.purgeUnpaid(),{deleted:1});await assert.rejects(()=>s.svc.get(open.id),/not found/);assert.equal((await s.svc.get(paid.id)).status,'PAID');s.db.close();
});
test('the confirmation mail links to the order with its key behind the #',async()=>{
  const s=shop(), q=await s.buy();const text=(await s.mails('ORDER_RECEIPT'))[0];
  assert.ok(text.includes(`View or cancel your order: ${origin}/shop/?order=${q.id}&lang=en#key=${q.token}`));s.db.close();
});
test('live page carries no test wording, test data or preset country',()=>{
  const html=readFileSync(new URL('../public/index.html',import.meta.url),'utf8').replace(/<(p|a|div)\b[^>]*(data-test\b(?!-)|id="testbar")[^>]*>.*?<\/\1>/gs,'').replace(/ data-test-value="[^"]*"/g,'');
  assert.ok(!/test|fiktiv|fictional|Zarrentin|VORSCHAU|Preview|admin/i.test(html),html.match(/.{30}(test|fiktiv|fictional|Zarrentin|VORSCHAU|Preview|admin).{30}/i)?.[0]);
  assert.match(html,/<html lang="en">/);
});
test('every alert renders in German',()=>{
  const order={id:'abcdef12-0000',data:{live:true,language:'en',currency:'USD',total:2498}};
  for(const code of ['PRINT_SUBMISSION_UNKNOWN','PRINT_JOB_FAILED','PRINT_UNPAID','PRINT_STATUS_UNKNOWN','PRINT_STATUS_UNREACHABLE','PRINT_NOT_STARTED','DISPATCH_DEADLINE','CANCELLATION_REQUEST'])
    assert.match(renderMessage(order,'OPERATOR_ALERT',{code}).text,/Bestellung: abcdef12/);
});

// Refunds are issued in the Stripe dashboard; the signed charge.refunded notice is the only way the shop learns of them.
const secret='whsec_fixture';
async function refundEvent(s,id,cents,{pi=`pi_${id}`,event='evt_refund_1',type='charge.refunded'}={}) {
  const raw=JSON.stringify({id:event,type,livemode:true,data:{object:{livemode:true,payment_intent:pi,amount_refunded:cents,currency:'usd'}}}), t=Math.floor(Date.now()/1000);
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  const v1=Buffer.from(await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(`${t}.${raw}`))).toString('hex');
  return s.svc.route(new Request(origin+'/api/webhooks/stripe',{method:'POST',headers:{'Stripe-Signature':`t=${t},v1=${v1}`},body:raw}));
}
const paidShop=async provider=>{const s=shop(provider,{STRIPE_WEBHOOK_SECRET:secret}), q=await s.buy();await s.change(q.id,{payment_intent:`pi_${q.id}`,paid_at:ago(600)});return {s,q};};

test('a full refund in the Stripe dashboard stops the print and is confirmed to the customer once',async()=>{
  const {s,q}=await paidShop();
  for(let i=0;i<2;i++)assert.equal((await refundEvent(s,q.id,q.total)).status,200);
  await s.svc.processQueue();assert.equal(s.calls.length,0);
  const o=await s.svc.get(q.id);assert.equal(o.status,'REFUNDED');assert.equal(o.refunded,q.total);
  const mails=await s.mails('REFUND_RECEIPT');assert.equal(mails.length,1);assert.match(mails[0],/\$30\.99/);assert.doesNotMatch(mails[0],/Provider/);
  assert.deepEqual(await s.alerts(),[]);s.db.close();
});
test('a partial refund before printing holds the print and tells the publisher',async()=>{
  const {s,q}=await paidShop();
  await refundEvent(s,q.id,500);await s.svc.processQueue();assert.equal(s.calls.length,0);
  assert.match((await s.alerts())[0].subject,/Teilerstattung vor dem Druck/);
  await refundEvent(s,q.id,q.total,{event:'evt_refund_2'});assert.equal((await s.svc.get(q.id)).status,'REFUNDED');
  assert.match((await s.mails('REFUND_RECEIPT'))[1],/\$25\.99/);s.db.close();
});
test('a refund while the print job runs warns the publisher; once Lulu cancels, the order closes',async()=>{
  let state='CREATED';const {s,q}=await paidShop({getJob:async()=>({status:{name:state}})});
  await s.svc.processQueue();await refundEvent(s,q.id,q.total);
  assert.equal((await s.svc.get(q.id)).status,'PRINT_SUBMITTED');
  state='CANCELED';await s.svc.poll(q.id);assert.equal((await s.svc.get(q.id)).status,'REFUNDED');
  const alerts=await s.alerts();assert.equal(alerts.length,1);assert.match(alerts[0].subject,/Druckauftrag läuft noch/);s.db.close();
});
test('refund notices for other payments or impossible amounts change nothing',async()=>{
  const {s,q}=await paidShop();
  assert.equal((await (await refundEvent(s,q.id,q.total,{pi:'pi_other'})).json()).ignored,true);
  assert.equal((await refundEvent(s,q.id,q.total+1)).status,409);
  assert.equal((await s.svc.get(q.id)).refunded,0);s.db.close();
});
test('release by hand: no print on its own, one notice to the publisher, status and shipping mails keep running',async()=>{
  const s=shop({getJob:async()=>({status:{name:'SHIPPED'},line_items:[]})}), q=await s.buy(), hand={print:false};
  await s.svc.processQueue(hand);assert.deepEqual(await s.alerts(),[]);
  await assert.rejects(()=>s.svc.submit(q.id),/Stornofrist/);assert.equal(s.calls.length,0);
  await s.change(q.id,{paid_at:ago(CANCEL_WINDOW_MINUTES+1)});
  await s.svc.processQueue(hand);await s.svc.processQueue(hand);assert.equal(s.calls.length,0);
  const alerts=await s.alerts();assert.equal(alerts.length,1);assert.match(alerts[0].subject,/Druckfreigabe/);
  await s.svc.submit(q.id);await s.svc.processQueue(hand);
  assert.equal((await s.svc.get(q.id)).status,'SHIPPED');assert.match((await s.mails('FULFILLMENT_UPDATE'))[0],/has been shipped/);s.db.close();
});
test('release by hand: cancelled orders ask for no release, late orders are still reported',async()=>{
  const s=shop(), q=await s.buy(), late=await s.buy('CA');
  await s.call(`/api/orders/${q.id}/withdrawal`,q.token,{});await s.change(q.id,{paid_at:ago(300)});await s.change(late.id,{paid_at:ago(15*1440)});
  await s.svc.processQueue({print:false});
  const subjects=(await s.alerts()).map(a=>a.subject.replace(/^.*?: | \(.*$/g,'')).sort();
  assert.deepEqual(subjects,['Bestellung nach 14 Tagen noch nicht versandt','Bestellung storniert, Druck angehalten','Bezahlte Bestellung wartet auf die Druckfreigabe']);s.db.close();
});
test('the worker schedule looks after production orders even while prints are released by hand',()=>{
  const code=readFileSync(new URL('../worker.mjs',import.meta.url),'utf8');
  assert.match(code,/productionReady \|\| \(sandboxReady && print\)\)ctx\.waitUntil\(createService\(env\)\.processQueue\(\{print\}\)\)/);
});
test('messages to US customers never speak of an EU right of withdrawal',()=>{
  for(const live of [true,false])for(const language of ['en','de'])for(const [kind,details] of [['ORDER_RECEIPT',{}],['WITHDRAWAL_RECEIPT',{stopped:true,received:'x',request_id:'y'}]]) {
    const m=renderMessage({id:'0123456789',token:'t',data:{live,language,currency:'USD',address:{country_code:'US'},items:[],delivery:0,total:0}},kind,details,settings);
    assert.ok(!/withdrawal|widerruf/i.test(m.subject+m.text.replaceAll(settings.WITHDRAWAL_URL,'')));
  }
});
const day=days=>new Date(Date.now()+days*86400000).toISOString().slice(0,10);
const admin=(s,id,action,body)=>s.svc.route(new Request(`${origin}/api/admin/orders/${id}/${action}`,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',Authorization:`Bearer ${settings.ADMIN_TOKEN}`},body:JSON.stringify(body)}));
const codes=async s=>(await s.db.prepare("SELECT id FROM outbox WHERE kind='OPERATOR_ALERT'").all()).results.map(r=>r.id.replace(/^alert-[a-f0-9-]{36}-/,'')).sort();
test('US checkout: no payment without the residence statement, and the statement and notice are kept',async()=>{
  const s=shop(), q=await s.svc.quote({email:'reader@example.com',language:'en',address:{name:'Jane Reader',street1:'1 Main St',city:'Albany',postcode:'12207',state_code:'NY',phone_number:'+1 518 555 0100',country_code:'US'},items:[{sku:product.sku,quantity:1}]});
  for(const body of [{accepted_terms:true},{accepted_terms:true,resident:false},{accepted_terms:true,resident:'yes'}]) {
    const r=await s.call(`/api/orders/${q.id}/checkout`,q.token,body);assert.equal(r.status,409);assert.match((await r.json()).error,/email us before you order/);
  }
  assert.equal((await s.svc.get(q.id)).status,'QUOTED');
  assert.equal((await s.call(`/api/orders/${q.id}/checkout`,q.token,{accepted_terms:true,resident:true})).status,200);
  const {accepted}=(await s.svc.get(q.id)).data;
  assert.equal(accepted.residence,'I normally live in the United States.');assert.match(accepted.notice.title,/no returns/);assert.ok(accepted.at);s.db.close();
});
test('a payment billed in another country is flagged before the print is released',async()=>{
  const s=shop(), q=await s.svc.quote({email:'reader@example.com',language:'en',address:{name:'Jane Reader',street1:'1 Main St',city:'Albany',postcode:'12207',state_code:'NY',phone_number:'+1 518 555 0100',country_code:'US'},items:[{sku:product.sku,quantity:1}]});
  await s.call(`/api/orders/${q.id}/checkout`,q.token,{accepted_terms:true,resident:true});const o=await s.svc.get(q.id);
  const session={id:o.session_id,client_reference_id:o.id,amount_total:o.data.total,currency:'usd',livemode:true,payment_status:'paid',customer_details:{address:{country:'DE'}}};
  await s.svc.paid(o.id,session,'evt_a');await s.svc.paid(o.id,session,'evt_b');
  assert.deepEqual(await codes(s),['BILLING_COUNTRY_DIFFERS']);s.db.close();
});
test('a short first delay: silence is consent, the customer can still cancel for a full refund',async()=>{
  const s=shop(), q=await s.buy();await s.change(q.id,{paid_at:ago(25*1440),lulu_status:'IN_PRODUCTION',last_provider_check:ago(5)},'IN_PRODUCTION');
  await s.svc.processQueue({print:false});assert.ok((await codes(s)).includes('DISPATCH_NOTICE_DUE'));
  assert.equal((await admin(s,q.id,'delay',{until:day(2),reason:'The printer is behind schedule.'})).status,400);
  assert.equal((await admin(s,q.id,'delay',{until:day(20),reason:'The printer is behind schedule.'})).status,201);
  const text=(await s.mails('DELAY_NOTICE'))[0];assert.match(text,/do not need to do anything/);assert.match(text,/cancel free of charge/);assert.match(text,/printer is behind schedule/);
  const view=await (await s.call(`/api/orders/${q.id}`,q.token)).json();assert.equal(view.late_cancel,true);assert.equal(view.delay.consent_required,false);
  await s.svc.processQueue({print:false});assert.equal((await s.mails('WITHDRAWAL_RECEIPT')).length,0);
  const answer=await (await s.call(`/api/orders/${q.id}/withdrawal`,q.token,{lapsed:true})).json();assert.equal(answer.late,true);
  assert.match((await s.mails('WITHDRAWAL_RECEIPT'))[0],/cancelled because of the delay.*within seven days/s);s.db.close();
});
test('a long delay without an express yes is cancelled and refunded; a yes keeps the order',async()=>{
  for(const accept of [false,true]) {
    const s=shop(), q=await s.buy();await s.change(q.id,{paid_at:ago(25*1440)});
    assert.equal((await admin(s,q.id,'delay',{until:day(60),reason:'Paper is not available.'})).status,201);
    assert.match((await s.mails('DELAY_NOTICE'))[0],/If we do not hear from you by then, we will cancel your order and refund you in full/);
    if(accept)assert.equal((await s.call(`/api/orders/${q.id}/delay`,q.token,{})).status,200);
    const {delay}=(await s.svc.get(q.id)).data;await s.change(q.id,{delay:{...delay,respond_by:ago(60)}});
    await s.svc.processQueue({print:false});await s.svc.processQueue({print:false});
    const receipts=await s.mails('WITHDRAWAL_RECEIPT');assert.equal(receipts.length,accept?0:1);
    if(!accept){assert.match(receipts[0],/have not accepted the new shipping date/);await assert.rejects(()=>s.svc.submit(q.id));
      assert.equal((await s.call(`/api/orders/${q.id}/delay`,q.token,{})).status,409);}
    s.db.close();
  }
});
test('every further delay needs an express yes, and no delay can be announced after the deadline',async()=>{
  const s=shop(), q=await s.buy();await s.change(q.id,{paid_at:ago(25*1440)});
  await admin(s,q.id,'delay',{until:day(10),reason:'The printer is behind schedule.'});
  assert.equal((await admin(s,q.id,'delay',{until:day(15),reason:'The printer is still behind.'})).status,201);
  assert.equal((await s.svc.get(q.id)).data.delay.consent_required,true);
  assert.equal((await admin(s,q.id,'delay',{until:day(30),reason:'The printer is still behind.'})).status,409);
  const late=await s.buy('CA');await s.change(late.id,{paid_at:ago(31*1440)});
  assert.equal((await admin(s,late.id,'delay',{until:day(10),reason:'The printer is behind schedule.'})).status,409);
  await s.svc.processQueue({print:false});assert.ok((await codes(s)).includes('DISPATCH_OVERDUE'));s.db.close();
});
test('a refund still open after three days is called in, and no longer once it is paid',async()=>{
  const s=shop(), q=await s.buy();await s.call(`/api/orders/${q.id}/withdrawal`,q.token,{});
  await s.svc.processQueue({print:false});assert.ok(!(await codes(s)).includes('REFUND_DUE'));
  await s.db.prepare('UPDATE requests SET created=? WHERE order_id=?').bind(ago(4*1440),q.id).run();
  await s.svc.processQueue({print:false});assert.equal((await codes(s)).filter(c=>c==='REFUND_DUE').length,1);
  const p=await s.buy('CA');await s.call(`/api/orders/${p.id}/withdrawal`,p.token,{});await s.db.prepare('UPDATE requests SET created=? WHERE order_id=?').bind(ago(4*1440),p.id).run();
  await s.db.prepare('UPDATE orders SET refunded=? WHERE id=?').bind((await s.svc.get(p.id)).data.total,p.id).run();
  await s.svc.processQueue({print:false});assert.equal((await codes(s)).filter(c=>c==='REFUND_DUE').length,1);s.db.close();
});
