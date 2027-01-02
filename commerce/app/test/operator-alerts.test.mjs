import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {database} from '../local-db.mjs';
import {createService} from '../service.mjs';
import {renderMessage} from '../messages.mjs';
import {CANCEL_WINDOW_MINUTES} from '../public/checkout-notice.js';

const origin='https://shop.example.com', operator='operator@example.invalid';
const product={sku:'LIVE_FIXTURE_PB',title:'Fixture Book',format:'Paperback',isbn:'9780000000000',approved:true,pages:200,package:'0600X0900BWSTDPB060UW444MXX',
  prices:{USD:2500},print_assets:{cover:{url:'https://files.example.com/cover.pdf',sha256:'a'.repeat(64)},interior:{url:'https://files.example.com/interior.pdf',sha256:'b'.repeat(64)}}};
const settings={MODE:'production',ADMIN_TOKEN:'test-admin-token-with-more-than-32-characters',STRIPE_KEY:'rk_live_fixture',SELLER_NAME:'AETERNUS',SELLER_ADDRESS:'Germany',OPERATOR_EMAIL:operator,
  TERMS_URL:'https://example.com/terms/',WITHDRAWAL_URL:'https://example.com/cancellation/',LIVE_COUNTRIES:'US',MAIL_READY:'true',TAX_POLICY_APPROVED:'true',SHIPPING_GROSS_USD:'599',RETAIL_TAX_BPS_US:'0',
  PAYMENT_FEE_BPS:'515',PAYMENT_FEE_FIXED_USD:'28',FX_EUR_USD:'1.10',SALES_LIMIT_US:'10000000'};
function shop(provider={},extra={}) {
  const db=database(), calls=[];
  const svc=createService({...settings,...extra,DB:db},{quote:async()=>({cost_cents:800,cost_currency:'EUR',raw:{}}),checkout:async o=>({id:`cs_live_${o.id}`,url:'https://checkout.stripe.com/c/pay/x'}),
    submit:async o=>{calls.push(o.id);return {id:4711,status:{name:'CREATED'}};},getJob:async()=>({status:{name:'IN_PRODUCTION'}}),...provider},{items:[product]});
  const change=async(id,data,status)=>{const o=await svc.get(id);await db.prepare('UPDATE orders SET data=?,status=? WHERE id=?').bind(JSON.stringify({...o.data,...data}),status||o.status,id).run();};
  return {db,svc,calls,change,
    alerts:async()=>(await db.prepare("SELECT recipient,body FROM outbox WHERE kind='OPERATOR_ALERT' ORDER BY created").all()).results.map(r=>({to:r.recipient,...JSON.parse(r.body)})),
    mails:async kind=>(await db.prepare('SELECT body FROM outbox WHERE kind=?').bind(kind).all()).results.map(r=>JSON.parse(r.body).text),
    call:(path,token,body)=>svc.route(new Request(origin+path,{method:body?'POST':'GET',headers:{Origin:origin,'Content-Type':'application/json','X-Order-Token':token},...(body?{body:JSON.stringify(body)}:{})})),
    async buy(state='NY') {
      const q=await svc.quote({email:'reader@example.com',language:'en',address:{name:'Jane Reader',street1:'1 Main St',city:'Albany',postcode:'12207',state_code:state,phone_number:'+1 518 555 0100',country_code:'US'},items:[{sku:product.sku,quantity:1}]});
      assert.equal((await this.call(`/api/orders/${q.id}/checkout`,q.token,{accepted_terms:true})).status,200);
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
  const s=shop(), q=await s.buy();
  const real=s.db.prepare.bind(s.db);let raced=false;
  s.db.prepare=sql=>{if(!raced&&sql.startsWith("UPDATE orders SET status='SUBMITTING'")){raced=true;real('INSERT INTO requests VALUES (?,?,?,?,?)').bind('race',q.id,ago(0),'WITHDRAWAL','{}').run();}return real(sql);};
  await assert.rejects(()=>s.svc.submit(q.id));assert.equal(raced,true);assert.equal(s.calls.length,0);assert.equal((await s.svc.get(q.id)).status,'PAID');s.db.close();
});
test('a cancellation after the hand-over never claims that printing stopped',async()=>{
  const s=shop(), q=await s.buy();await s.svc.submit(q.id);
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
  const s=shop({getJob:async()=>({status:{name:'UNPAID'}})}), q=await s.buy();await s.svc.submit(q.id);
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
  const s=shop();await assert.rejects(()=>s.buy('ZZ'),/US state/);await assert.rejects(()=>s.buy('ABC'),/US state/);await s.buy('HI');s.db.close();
  const source=readFileSync(new URL('../public/shop.js',import.meta.url),'utf8'), server=readFileSync(new URL('../service.mjs',import.meta.url),'utf8');
  const list=text=>text.match(/'(AL AK [A-Z ]+ WY)'/)[1];assert.equal(list(source),list(server));assert.equal(list(server).split(' ').length,51);
});
test('unpaid orders are deleted after 30 days, paid ones never',async()=>{
  const s=shop(), paid=await s.buy();
  const open=await s.svc.quote({email:'x@example.com',address:{name:'A',street1:'1 St',city:'B',postcode:'1',state_code:'NY',phone_number:'+1 518 555 0100',country_code:'US'},items:[{sku:product.sku,quantity:1}]});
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
