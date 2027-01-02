import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {checkoutNotice,CANCEL_WINDOW_MINUTES} from '../public/checkout-notice.js';

test('US checkout states returns rule, remedy and delivery time in both shop languages',()=>{
  const en=checkoutNotice('US','en');const text=[en.title,...en.lines].join(' ');
  assert.match(text,/no returns for refunds, merchandise credits or exchanges/);assert.match(text,/full refund/);
  assert.match(text,/free replacement or a full refund, including shipping/);assert.match(text,/reduced price/);assert.match(text,/original payment method/);assert.match(text,/no fees/);assert.match(text,/two to three weeks/);
  const de=checkoutNotice('US','de');assert.equal(de.lines.length,en.lines.length);
  assert.match(de.lines.join(' '),/zwei bis drei Wochen/);
});
test('the US rule is never shown to customers with a statutory right of withdrawal',()=>{
  for(const country of ['DE','GB','IE'])assert.equal(checkoutNotice(country,'en'),null);
  assert.match(checkoutNotice('CA','en').lines.join(' '),/replaced or refunded in full\. Your rights under the consumer protection law of your province/);
  for(const country of ['AU','NZ'])assert.match(checkoutNotice(country,'en').lines.join(' '),/you can choose a replacement or a full refund\. Your rights under the/);
});
test('the notice sits before the pay button and matches the production delay',()=>{
  const shop=readFileSync(new URL('../public/shop.js',import.meta.url),'utf8');
  assert.ok(shop.indexOf('checkoutNotice($(')>0&&shop.indexOf('checkoutNotice($(')<shop.indexOf('area.append(label,pay)'));
  const providers=readFileSync(new URL('../providers.mjs',import.meta.url),'utf8');
  assert.ok(providers.includes(`production_delay:${CANCEL_WINDOW_MINUTES}`));
});
