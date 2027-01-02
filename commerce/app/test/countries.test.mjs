import {test} from 'node:test';
import assert from 'node:assert/strict';
import {database} from '../local-db.mjs';
import {createService} from '../service.mjs';
import {markets,marketFindings} from '../country-config.mjs';
import {renderMessage} from '../messages.mjs';
import plan from '../release-plan.json' with {type:'json'};
import {openMarket,openMarkets} from './market-fixture.mjs';

const assets={cover:{url:'https://files.example.com/cover.pdf',sha256:'a'.repeat(64)},interior:{url:'https://files.example.com/interior.pdf',sha256:'b'.repeat(64)}};
const book=(format,prices)=>({sku:`FIX_${format}`,title:'Fixture Book',format,isbn:'9780000000000',approved:true,pages:200,package:'PKG',prices,print_assets:assets});
const env=extra=>({MODE:'production',ADMIN_TOKEN:'test-admin-token-with-more-than-32-characters',STRIPE_KEY:'rk_live_fixture',SELLER_NAME:'AETERNUS',SELLER_ADDRESS:'Germany',OPERATOR_EMAIL:'operator@example.invalid',
  TERMS_URL:'https://example.com/terms/',WITHDRAWAL_URL:'https://example.com/cancellation/',MAIL_READY:'true',TAX_POLICY_APPROVED:'true',PAYMENT_FEE_BPS:'515',...extra});
const sydney={name:'Jane Reader',street1:'1 Martin Place',city:'Sydney',postcode:'2000',state_code:'NSW',phone_number:'+61 2 8555 0100',country_code:'AU'};
const au=openMarket('AU',{formats:['Paperback','Hardcover'],shipping_cents:{Paperback:1299,Hardcover:2799},fx_eur:1.7,payment_fixed_cents:45,pages:{withdrawal:'https://example.com/au/returns/'}});
function shop(list,countries,all=openMarkets()){const db=database();return {db,svc:createService(env({LIVE_COUNTRIES:countries,DB:db}),{quote:async()=>({cost_cents:800,cost_currency:'EUR',raw:{}})},{items:list},all)};}

test('no country is open as shipped, and the United Kingdom is blocked outright',()=>{
  for(const [code,market] of Object.entries(markets))assert.ok(marketFindings(code,market).includes('SALE_APPROVAL_MISSING'),code);
  assert.ok(marketFindings('GB',{...openMarket('GB'),blocked:markets.GB.blocked}).includes('MARKET_BLOCKED'));
  assert.equal(plan.live_enabled,false);
  assert.deepEqual(marketFindings('US',markets.US),['TAX_APPROVAL_MISSING','SALE_APPROVAL_MISSING']);
});
test('listing a country never opens an incomplete one, whatever the environment says',async()=>{
  const {svc,db}=shop([book('Paperback',{AUD:3299,USD:2500})],'AU,GB,CA,US',markets);
  const c=await (await svc.route(new Request('https://shop.example.com/api/catalog'))).json();assert.deepEqual(c.countries,{});
  await assert.rejects(()=>svc.quote({email:'a@example.com',language:'en',address:sydney,items:[{sku:'FIX_Paperback',quantity:1}]}),/not open/);db.close();
});
test('each missing decision or figure keeps a market shut',()=>{
  assert.deepEqual(marketFindings('AU',au),[]);
  for(const [change,finding] of [[{sale_approval:null},'SALE_APPROVAL_MISSING'],[{sale_approval:{decision:'yes',date:'2027-01-01'}},'SALE_APPROVAL_MISSING'],[{tax_approval:null},'TAX_APPROVAL_MISSING'],[{fx_eur:null},'EXCHANGE_RATE_MISSING'],
    [{shipping_cents:{Paperback:1299}},'SHIPPING_PRICE_MISSING:Hardcover'],[{pages:{}},'RETURNS_PAGE_MISSING'],[{tax:{retail_bps:0}},'SALES_LIMIT_MISSING'],[{blocked:'x'},'MARKET_BLOCKED']])
    assert.deepEqual(marketFindings('AU',{...au,...change}),[finding]);
});
test('a second country sells in its own currency, formats, shipping price and returns page; the first stays as it was',async()=>{
  const list=[book('Paperback',{AUD:3299,USD:2500}),book('Hardcover',{AUD:4999})];
  const {svc,db}=shop(list,'US,AU',{...openMarkets(),AU:au});
  const quote=(address,...lines)=>svc.quote({email:'a@example.com',language:'en',address,items:lines.map(([sku,quantity])=>({sku,quantity}))});
  const one=await quote(sydney,['FIX_Paperback',2]);assert.deepEqual([one.currency,one.delivery,one.total],['AUD',1299,2*3299+1299]);
  assert.equal((await quote(sydney,['FIX_Paperback',1],['FIX_Hardcover',1])).delivery,2799);
  await assert.rejects(()=>quote({...sydney,postcode:'12207'},['FIX_Paperback',1]),/postcode/i);
  const order=await svc.get(one.id);const text=renderMessage({...order,token:null},'ORDER_RECEIPT',{invoice_number:'X'},env()).text;
  assert.match(text,/example\.com\/au\/returns/);assert.doesNotMatch(text,/example\.com\/cancellation/);
  const us=await quote({...sydney,country_code:'US',state_code:'NY',postcode:'12207'},['FIX_Paperback',1]);assert.deepEqual([us.currency,us.delivery],['USD',599]);
  db.close();
  const paperbackOnly=shop(list,'AU',{AU:{...au,formats:['Paperback']}});
  await assert.rejects(()=>paperbackOnly.svc.quote({email:'a@example.com',language:'en',address:sydney,items:[{sku:'FIX_Hardcover',quantity:1}]}),/format is not available/);paperbackOnly.db.close();
});
test('a title excluded from one country is refused there and sold elsewhere',async()=>{
  const list=[{...book('Paperback',{AUD:3299,USD:2500}),excluded_countries:['US']}];
  const {svc,db}=shop(list,'US,AU',{...openMarkets(),AU:au});
  const quote=address=>svc.quote({email:'a@example.com',language:'en',address,items:[{sku:'FIX_Paperback',quantity:1}]});
  await assert.rejects(()=>quote({...sydney,country_code:'US',state_code:'NY',postcode:'12207'}),/title is not available/);
  assert.equal((await quote(sydney)).currency,'AUD');
  const c=await (await svc.route(new Request('https://shop.example.com/api/catalog'))).json();assert.deepEqual(c.items[0].excluded_countries,['US']);db.close();
});
test('calculated proposals never complete a market',()=>{
  for(const code of ['AU','CA','NZ','IE']){assert.ok(markets[code].proposal.prices_cents.Paperback>0,code);assert.ok(marketFindings(code,markets[code]).includes('SHIPPING_PRICE_MISSING:Paperback'),code);}
});
