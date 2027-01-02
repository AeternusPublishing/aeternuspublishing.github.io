import {test} from 'node:test';
import assert from 'node:assert/strict';
import {database} from '../local-db.mjs';
import {createService} from '../service.mjs';
import {openMarkets} from './market-fixture.mjs';
import {providers} from '../providers.mjs';

const admin='test-admin-token-with-more-than-32-characters';
const origin='https://shop.example.com';
const product={sku:'LIVE_FIXTURE_PB',title:'Fixture Book',format:'Paperback',isbn:'9780000000000',approved:true,pages:200,package:'0600X0900BWSTDPB060UW444MXX',
  prices:{USD:2500,CAD:3300},print_assets:{cover:{url:'https://files.example.com/cover.pdf',sha256:'a'.repeat(64)},interior:{url:'https://files.example.com/interior.pdf',sha256:'b'.repeat(64)}}};
const productionEnv=(extra={})=>({MODE:'production',ADMIN_TOKEN:admin,STRIPE_KEY:'rk_live_fixture',STRIPE_WEBHOOK_SECRET:'whsec_fixture',
  SELLER_NAME:'AETERNUS PUBLISHING',SELLER_ADDRESS:'Zecher Weg 6, 19246 Zarrentin am Schaalsee, Germany',SELLER_PHONE:'+49 177 5061767',OPERATOR_EMAIL:'operator@example.invalid',
  TERMS_URL:'https://example.com/terms/',WITHDRAWAL_URL:'https://example.com/cancellation/',LIVE_COUNTRIES:'US,CA',MAIL_READY:'true',TAX_POLICY_APPROVED:'true',
  PAYMENT_FEE_BPS:'325',...extra});
function stub(calls=[]) {return {
  quote:async()=>{calls.push('quote');return {cost_cents:800,cost_currency:'EUR',raw:{}};},
  checkout:async order=>{calls.push('checkout');return {id:`cs_live_${order.id}`,url:'https://checkout.stripe.com/c/pay/fixture'};}
};}
const limited=(changes={})=>openMarkets({tax:{retail_bps:0,sales_limit_cents:10000,...changes}});
function service(extra={},calls=[],markets=limited()) {const db=database();return {db,calls,service:createService({...productionEnv(extra),DB:db},stub(calls),{items:[product]},markets)};}
const usAddress=(state='NY')=>({name:'Reader',street1:'1 Main St',city:'Albany',postcode:'12207',state_code:state,phone_number:'+1 518 555 0100',country_code:'US'});
const order=(address=usAddress())=>({email:'reader@example.com',language:'en',address,items:[{sku:product.sku,quantity:1}]});
async function call(svc,path,data,token) {
  return svc.route(new Request(origin+path,{method:data===undefined?'GET':'POST',headers:{Origin:origin,'Content-Type':'application/json',...(token?{'X-Order-Token':token}:{})},...(data===undefined?{}:{body:JSON.stringify(data)})}));
}
async function payFor(svc,address) {
  const q=await svc.quote(order(address));
  assert.equal((await call(svc,`/api/orders/${q.id}/checkout`,{accepted_terms:true,resident:true},q.token)).status,200);
  const o=await svc.get(q.id);
  await svc.paid(o.id,{id:o.session_id,client_reference_id:o.id,amount_total:o.data.total,currency:'usd',livemode:true,payment_status:'paid',payment_intent:`pi_${o.id}`},`evt_${o.id}`);
  return q;
}

test('production refuses to start without seller master data and legal links',()=>{
  const db=database();
  for(const name of ['SELLER_NAME','SELLER_ADDRESS','OPERATOR_EMAIL','TERMS_URL','WITHDRAWAL_URL'])
    assert.throws(()=>createService({...productionEnv({[name]:''}),DB:db},stub()),new RegExp(name));
  db.close();
});

test('building production opens no market; only listed countries can order',async()=>{
  let {service:svc,db}=service({LIVE_COUNTRIES:''});
  await assert.rejects(()=>svc.quote(order()),/not open/);
  assert.equal((await (await call(svc,'/api/catalog')).json()).live_enabled,false);
  db.close();
  ({service:svc,db}=service({LIVE_COUNTRIES:'US'}));
  await assert.rejects(()=>svc.quote(order({...usAddress(),country_code:'GB',state_code:''})),/not open/);
  await assert.rejects(()=>svc.quote(order({...usAddress(),country_code:'CA',state_code:'ON'})),/not open/);
  const catalog=await (await call(svc,'/api/catalog')).json();
  assert.deepEqual(catalog.countries,{US:'USD'});assert.equal(catalog.live_enabled,true);assert.equal(catalog.legal.terms,'https://example.com/terms/');
  db.close();
});

test('Lulu EUR cost is converted with the reviewed rate and buffer, rounded up',async()=>{
  const {service:svc,db}=service();
  const q=await svc.quote(order());
  const o=await svc.get(q.id);
  assert.equal(o.data.supplier_cost,800);
  assert.equal(o.data.cost,Math.ceil(800*1.10*1.05));
  assert.equal(o.data.live,true);
  db.close();
  const missing=service({},[],openMarkets({fx_eur:null}));
  await assert.rejects(()=>missing.service.quote(order()),/not open/);
  missing.db.close();
});

test('production prerequisites: mail ready and a sales limit per market',async()=>{
  for(const [extra,pattern,markets] of [[{MAIL_READY:'false'},/mail/],[{},/not open/,limited({sales_limit_cents:null})]]) {
    const {service:svc,db}=service(extra,[],markets);await assert.rejects(()=>svc.quote(order()),pattern);db.close();
  }
});

test('live checkout needs accepted terms, a live session and a live payment; invoice and confirmation are final',async()=>{
  const {service:svc,db}=service();
  const q=await svc.quote(order());
  assert.equal((await call(svc,`/api/orders/${q.id}/checkout`,{accepted_test:true,resident:true},q.token)).status,400);
  assert.equal((await call(svc,`/api/orders/${q.id}/checkout`,{accepted_terms:true,resident:true},q.token)).status,200);
  const o=await svc.get(q.id);
  assert.ok(o.session_id.startsWith('cs_live_'));
  const session={id:o.session_id,client_reference_id:o.id,amount_total:o.data.total,currency:'usd',livemode:true,payment_status:'paid',payment_intent:'pi_live'};
  await assert.rejects(()=>svc.paid(o.id,{...session,livemode:false},'evt_test_mode'));
  await svc.paid(o.id,session,'evt_live');
  assert.equal((await svc.get(q.id)).status,'PAID');
  const [invoice]=(await db.prepare('SELECT * FROM documents').all()).results;
  const data=JSON.parse(invoice.data);
  assert.equal(invoice.kind,'INVOICE');assert.equal(data.legal_status,'INVOICE');
  assert.match(data.number,/^AET-\d{4}-[0-9A-F]{8}$/);assert.equal(data.seller.name,'AETERNUS PUBLISHING');
  const [mail]=(await db.prepare('SELECT * FROM outbox').all()).results;
  const message=JSON.parse(mail.body);
  assert.doesNotMatch(message.subject+message.text,/TEST/);
  assert.match(message.text,/https:\/\/example\.com\/terms\//);assert.match(message.text,/https:\/\/example\.com\/cancellation\//);
  assert.match(message.text,new RegExp(data.number));
  db.close();
});

test('webhook mode must match: production rejects test-mode events',async()=>{
  const {service:svc,db}=service();
  const raw=JSON.stringify({id:'evt_x',livemode:false,type:'checkout.session.completed',data:{object:{}}});
  const {createHmac}=await import('node:crypto');const t=Math.floor(Date.now()/1000);
  const sig=createHmac('sha256','whsec_fixture').update(`${t}.${raw}`).digest('hex');
  const response=await svc.route(new Request(origin+'/api/webhooks/stripe',{method:'POST',headers:{'Stripe-Signature':`t=${t},v1=${sig}`},body:raw}));
  assert.equal(response.status,409);
  db.close();
});

test('sales limit per US state warns once at 80 % and stops new orders before the limit',async()=>{
  const {service:svc,db}=service();
  // 3099 cents per order, limit 10000 per state.
  await payFor(svc,usAddress('NY'));await payFor(svc,usAddress('NY'));
  assert.equal((await db.prepare("SELECT * FROM outbox WHERE kind='MARKET_LIMIT_WARNING'").all()).results.length,0);
  await payFor(svc,usAddress('NY'));
  const warnings=(await db.prepare("SELECT * FROM outbox WHERE kind='MARKET_LIMIT_WARNING'").all()).results;
  assert.equal(warnings.length,1);assert.equal(warnings[0].recipient,'operator@example.invalid');
  assert.match(JSON.parse(warnings[0].body).text,/US-NY: 92 %/);
  await assert.rejects(()=>svc.quote(order(usAddress('NY'))),/limit reached/);
  await svc.quote(order(usAddress('CA')));
  db.close();
});

test('providers: production uses api.lulu.com and live keys only; sandbox never accepts live keys',async()=>{
  assert.throws(()=>providers({MODE:'production',STRIPE_KEY:'sk_test_fixture'}),/live key/);
  assert.throws(()=>providers({MODE:'production',STRIPE_KEY:'sk_live_fixture'}),/live key/);
  assert.throws(()=>providers({MODE:'sandbox',STRIPE_KEY:'rk_live_fixture'}),/test key/);
  const urls=[];
  const client=providers({MODE:'production',STRIPE_KEY:'rk_live_fixture',LULU_CLIENT_KEY:'k',LULU_CLIENT_SECRET:'s',LULU_ACCOUNT_CURRENCY:'EUR'},async url=>{
    urls.push(url);
    const value=url.includes('/token')?{access_token:'t'}:url.includes('/shipping-options/')?[{level:'MAIL',currency:'EUR'}]:{currency:'EUR',total_cost_incl_tax:'7.25'};
    return new Response(JSON.stringify(value));
  });
  const result=await client.quote([{pages:200,package:'p',quantity:1}],{country_code:'US',state_code:'NY'},'USD','MAIL');
  assert.deepEqual([result.cost_cents,result.cost_currency],[725,'EUR']);
  assert.ok(urls.every(u=>new URL(u).origin==='https://api.lulu.com'));
});

test('US pilot exposes only its chosen editions and cannot open before a released pilot plan', async () => {
  const db = database();
  const calls = [];
  const svc = createService(productionEnv({DB:db,LIVE_PILOT_ONLY:'true',LIVE_COUNTRIES:'US,CA'}),stub(calls),undefined,openMarkets());
  const response = await call(svc,'/api/catalog');
  const productList = await response.json();
  assert.deepEqual(productList.items.map(item => [item.sku,item.prices.USD]).sort(),
    [['CBB_001_EN_HC',2749],['CBB_001_EN_PB',1899],['ETS_001_EN_HC',2374],['ETS_001_EN_PB',1899],['PHS_001_II_EN_HC',3039],['PHS_001_II_EN_PB',2089],['PHS_001_I_EN_HC',3039],['PHS_001_I_EN_PB',2089],['TR_002_EN_HC',2849],['TR_002_EN_PB',1899]]);
  assert.equal(productList.live_enabled,false);
  assert.deepEqual(productList.countries,{});
  await assert.rejects(() => svc.quote(order()), /Direct sales are not open/);
  assert.deepEqual(calls,[]);
  db.close();
});

test('a live refund leaves the captured order unchanged for manual Stripe handling', async () => {
  const {service:svc,db} = service();
  const q = await payFor(svc,usAddress());
  const before = await svc.get(q.id);
  await assert.rejects(() => svc.refund(before,{amount:100,request_id:'manual-live-refund'}),
    /Stripe dashboard/);
  const after = await svc.get(q.id);
  assert.equal(after.status,'PAID');
  assert.equal(after.refunded,0);
  assert.deepEqual((await db.prepare("SELECT id FROM requests WHERE order_id=?").bind(q.id).all()).results,[]);
  db.close();
});

test('US pilot fixes the charge to its quoted currency regardless of Stripe settings', async () => {
  for (const [mode, key] of [['production','rk_live_fixture'], ['sandbox','sk_test_fixture']]) {
    const client = providers({MODE:mode, STRIPE_KEY:key, LIVE_PILOT_ONLY:'true'}, async (url, request) => {
      assert.equal(url, 'https://api.stripe.com/v1/checkout/sessions');
      assert.equal(request.body.get('adaptive_pricing[enabled]'), 'false');
      assert.equal(request.body.get('line_items[0][price_data][currency]'), 'usd');
      assert.equal(request.body.get('line_items[0][price_data][unit_amount]'), '2498');
      return Response.json({id:'checkout-fixture'});
    });
    await client.checkout({id:'pilot-fixture', data:{email:'reader@example.invalid', currency:'USD', total:2498, language:'en'}}, origin);
  }
});

test('production worker: shop public, administration behind Access, nothing before provisioning',async()=>{
  const {default:worker}=await import('../worker.mjs');
  const env={...productionEnv(),ACCESS_AUDIENCE:'aud',ACCESS_ISSUER:'https://test.cloudflareaccess.com',ACCESS_ALLOWED_EMAILS:'operator@example.invalid',
    ASSETS:{fetch:async()=>new Response('shop page')}};
  assert.equal((await worker.fetch(new Request(origin+'/shop/'),env)).status,503);
  env.PRODUCTION_DEPLOYMENT_VERIFIED='true';
  const page=await worker.fetch(new Request(origin+'/shop/'),env);
  assert.equal(page.status,200);assert.equal(await page.text(),'shop page');assert.equal(page.headers.get('X-Robots-Tag'),null);
  assert.equal((await worker.fetch(new Request(origin+'/admin/'),env)).status,401);
  assert.equal((await worker.fetch(new Request(origin+'/admin.html'),env)).status,401);
  assert.equal((await worker.fetch(new Request(origin+'/api/admin'),env)).status,401);
  assert.equal((await worker.fetch(new Request(origin+'/api/admin/orders'),env)).status,401);
});

test('print assets require a scoped, expiring URL and stay out of public cache',async()=>{
  const {default:worker}=await import('../worker.mjs');
  const {luluAssetUrl}=await import('../print-assets.mjs');
  const sha='a'.repeat(64);
  const asset={sha256:sha,url:`https://shop.aeternuspublishing.com/print-assets/${sha}/interior.pdf`};
  const fetched=[];
  const env={...productionEnv(),ACCESS_AUDIENCE:'aud',PRODUCTION_DEPLOYMENT_VERIFIED:'true',
    ASSETS:{fetch:async request=>{fetched.push(request.url);return new Response('fixture');}}};
  const signed=await luluAssetUrl(asset,env);
  for (const url of [asset.url,signed.replace('interior.pdf','cover.pdf'),signed.replace(/expires=\d+/,'expires=1000000000'),
    signed.replace('/print-assets/','/print-assets%2f'),signed.replace('shop.aeternus','sandbox-shop.aeternus')]) {
    assert.equal((await worker.fetch(new Request(url),env)).status,404);
  }
  assert.deepEqual(fetched,[]);
  const response=await worker.fetch(new Request(signed),env);
  assert.equal(response.status,200);
  assert.equal(response.headers.get('cache-control'),'private, no-store');
  assert.deepEqual(fetched,[asset.url]);
  await assert.rejects(()=>luluAssetUrl({...asset,sha256:'b'.repeat(64)},env),/binding/);

  const cover={...asset,url:asset.url.replace('interior.pdf','cover.pdf')};
  const item={sku:'PILOT',title:'Fixture',quantity:1,package:'FIXTURE',print_assets:{cover,interior:asset}};
  let submitted;
  const provider=providers({...env,LULU_CLIENT_KEY:'fixture',LULU_CLIENT_SECRET:'fixture'},async (url,options)=>{
    if(url.endsWith('/token')) return Response.json({access_token:'fixture'});
    assert.equal(url,'https://api.lulu.com/print-jobs/');
    submitted=JSON.parse(options.body);
    return Response.json({id:1});
  });
  await provider.submit({id:'fixture',data:{items:[item]}});
  for (const [part,original] of Object.entries(item.print_assets)) {
    const url=new URL(submitted.line_items[0].printable_normalization[part].source_url);
    assert.ok(url.searchParams.has('signature'));
    assert.equal((await worker.fetch(new Request(url),env)).status,200);
    assert.equal(item.print_assets[part].url,original.url);
  }
});
