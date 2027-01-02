import {test} from 'node:test';
import assert from 'node:assert/strict';
import {candidates} from '../title-candidates.mjs';
import catalog from '../catalog.json' with {type:'json'};
import rights from '../title-rights.json' with {type:'json'};
const row=(extra={})=>({werk_id:'FIX_001',sprache:'en',produktform:'taschenbuch',plattform:'KDP',status:'FREIGEGEBEN',isbn13_ziffern:'9780000000002',seitenzahl:200,titel:'Fixture',befund_codes:[],...extra});
test('one line per ISBN with its best sales state; drafts, e-books and other languages stay out',()=>{
  const list=candidates([row(),row({status:'LIVE'}),row({isbn13_ziffern:'9780000000019',status:'GEBAUT'}),row({isbn13_ziffern:'9780000000026',produktform:'ebook'}),row({isbn13_ziffern:'9780000000033',sprache:'de'})],[]);
  assert.equal(list.length,1);assert.equal(list[0].on_sale,true);assert.ok(list[0].needs.includes('PRODUCT_NOT_APPROVED'));
});
test('a changed page count is reported, because cost and spine depend on it',()=>{
  const item={isbn:'9780000000002',approved:true,pages:198,package:'PKG',prices:{USD:1899},print_assets:Object.fromEntries(['cover','interior'].map(k=>[k,{url:'https://x.example/f.pdf',sha256:'a'.repeat(64)}]))};
  assert.deepEqual(candidates([row()],[item])[0].needs,['PAGE_COUNT_DIFFERS']);
});
test('a work the publisher does not sell in a country is flagged, and its catalogue items carry the same exclusion',()=>{
  const [c]=candidates([row({werk_id:'WRB_001'})],[]);
  assert.deepEqual(c.excluded_countries,['US','ES']);assert.ok(c.needs.includes('NOT_FOR_SALE_IN:US+ES'));
  for(const item of catalog.items)if(rights[item.work])assert.deepEqual(item.excluded_countries,rights[item.work].excluded_countries,item.sku);
});
