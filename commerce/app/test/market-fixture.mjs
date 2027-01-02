// Fully decided fixture markets; the real country-config.json stays closed.
import {markets} from '../country-config.mjs';
const decision={decision:'decision_test_fixture',date:'2027-01-01'};
export const openMarket=(code,changes={})=>({...structuredClone(markets[code]),blocked:null,tax_approval:decision,sale_approval:decision,...changes});
export const openMarkets=(us={},ca={})=>({...markets,
  US:openMarket('US',{fx_eur:1.10,...us}),
  CA:openMarket('CA',{shipping_cents:{Paperback:799,Hardcover:799},fx_eur:1.50,payment_fixed_cents:30,pages:{withdrawal:'https://example.com/ca/returns/'},...ca})});
