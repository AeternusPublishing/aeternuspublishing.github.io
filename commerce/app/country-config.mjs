// The only place that decides whether a country is completely prepared. Nothing here opens a market.
import config from './country-config.json' with {type:'json'};
import {checkoutNotice} from './public/checkout-notice.js';
export const markets=Object.fromEntries(Object.entries(config).filter(([code])=>/^[A-Z]{2}$/.test(code)));
const decided=value=>/^decision_[a-z0-9_]+$/.test(value?.decision||'')&&/^\d{4}-\d{2}-\d{2}$/.test(value?.date||'');
const amount=value=>Number.isSafeInteger(value)&&value>=0;
export function marketFindings(code,market) {
  if(!market)return ['MARKET_UNKNOWN'];
  const problems=[];
  const need=(ok,name)=>{if(!ok)problems.push(name);};
  need(!market.blocked,'MARKET_BLOCKED');
  need(/^[A-Z]{3}$/.test(market.currency||''),'CURRENCY_MISSING');
  need(market.formats?.length>0,'FORMATS_MISSING');
  for(const format of market.formats||[])need(amount(market.shipping_cents?.[format]),`SHIPPING_PRICE_MISSING:${format}`);
  need(amount(market.tax?.retail_bps)&&market.tax.retail_bps<=10000,'RETAIL_TAX_MISSING');
  need(amount(market.tax?.sales_limit_cents)&&market.tax.sales_limit_cents>0,'SALES_LIMIT_MISSING');
  need(market.currency==='EUR'||(Number.isFinite(market.fx_eur)&&market.fx_eur>0),'EXCHANGE_RATE_MISSING');
  need(amount(market.payment_fixed_cents),'PAYMENT_FEE_MISSING');
  need(['CANCELLATION','WITHDRAWAL'].includes(market.returns_policy),'RETURNS_POLICY_MISSING');
  need(market.returns_policy!=='CANCELLATION'||checkoutNotice(code,'en'),'CHECKOUT_NOTICE_MISSING');
  // The general cancellation page is the US one; every other country needs its own.
  need(code==='US'||/^https:\/\//.test(market.pages?.withdrawal||''),'RETURNS_PAGE_MISSING');
  need(decided(market.tax_approval),'TAX_APPROVAL_MISSING');
  need(decided(market.sale_approval),'SALE_APPROVAL_MISSING');
  return problems;
}
// What the storefront may know about a country.
export const publicMarket=market=>({name:market.name,currency:market.currency,formats:market.formats,returns_policy:market.returns_policy,
  regions:market.regions?{label:market.regions.label,allowed:market.regions.allowed}:null,postcode:market.postcode||null,residence:market.residence||null,shipping_cents:market.shipping_cents||null,pages:market.pages||{}});
