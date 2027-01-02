import {createHash} from 'node:crypto';
import {copyFileSync,mkdirSync,readFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
// Cloudflare refuses a single static file above 25 MiB.
export const MAX_FILE_BYTES=25*1024*1024;
// Copies exactly the print files of approved editions, named <sha256>.pdf in the private folder.
// A missing, changed or oversized file stops the build; the worker serves them only with a signed address.
export function bundlePrintAssets(items,folder,output) {
  if(!folder)throw new Error('Folder of the print files missing');
  const done=new Set();
  for(const item of items.filter(i=>i.approved===true))for(const kind of ['cover','interior']) {
    const asset=item.print_assets?.[kind],path=`/print-assets/${asset?.sha256}/${kind}.pdf`;
    if(asset?.url!==`https://shop.aeternuspublishing.com${path}`)throw new Error(`Print file address does not match: ${item.sku} ${kind}`);
    if(done.has(path))continue;
    const bytes=readFileSync(join(folder,`${asset.sha256}.pdf`));
    if(createHash('sha256').update(bytes).digest('hex')!==asset.sha256)throw new Error(`Print file changed: ${item.sku} ${kind}`);
    if(bytes.length>MAX_FILE_BYTES)throw new Error(`Print file too large for the shop: ${item.sku} ${kind}`);
    const target=join(output,path);mkdirSync(dirname(target),{recursive:true});
    copyFileSync(join(folder,`${asset.sha256}.pdf`),target);done.add(path);
  }
  return done.size;
}
