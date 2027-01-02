import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync,mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {bundlePrintAssets} from '../print-files.mjs';
import {productFindings} from '../product-check.mjs';
import catalog from '../catalog.json' with {type:'json'};
import plan from '../release-plan.json' with {type:'json'};
const asset=(sha,kind)=>({url:`https://shop.aeternuspublishing.com/print-assets/${sha}/${kind}.pdf`,sha256:sha});
test('only unchanged files of approved editions reach the roll-out',()=>{
  const dir=mkdtempSync(join(tmpdir(),'print-files-')),out=join(dir,'out');
  try{
    const [cover,interior]=['cover','interior'].map(text=>{const sha=createHash('sha256').update(text).digest('hex');writeFileSync(join(dir,`${sha}.pdf`),text);return sha;});
    const item={sku:'FIX',approved:true,print_assets:{cover:asset(cover,'cover'),interior:asset(interior,'interior')}};
    assert.equal(bundlePrintAssets([item,{sku:'CLOSED',approved:false,print_assets:null}],dir,out),2);
    assert.equal(readFileSync(join(out,'print-assets',cover,'cover.pdf'),'utf8'),'cover');
    assert.throws(()=>bundlePrintAssets([{...item,print_assets:{...item.print_assets,cover:{...asset(cover,'cover'),url:'https://files.example.com/cover.pdf'}}}],dir,out),/address/);
    writeFileSync(join(dir,`${interior}.pdf`),'changed');
    assert.throws(()=>bundlePrintAssets([item],dir,out),/changed/);
    rmSync(join(dir,`${interior}.pdf`));
    assert.throws(()=>bundlePrintAssets([item],dir,out),/ENOENT/);
    assert.throws(()=>bundlePrintAssets([item],undefined,out),/missing/);
  }finally{rmSync(dir,{recursive:true,force:true});}
});
test('every approved edition is complete and carries the publisher decision',()=>{
  const approved=catalog.items.filter(i=>i.approved===true);
  assert.deepEqual(approved.map(i=>i.sku).sort(),['ETS_001_EN_HC','ETS_001_EN_PB','PHS_001_II_EN_HC','PHS_001_II_EN_PB','PHS_001_I_EN_HC','PHS_001_I_EN_PB','TR_002_EN_HC','TR_002_EN_PB']);
  for(const item of approved){
    assert.deepEqual(productFindings(item,'USD'),[]);
    assert.match(item.approval.decision,/^decision_[a-z0-9_]+$/);
    assert.ok(plan.pilot_skus.includes(item.sku));
  }
  assert.equal(plan.live_enabled,false);
});
