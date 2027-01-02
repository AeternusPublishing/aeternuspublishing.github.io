// Read-only list of English print editions from the book register and what each still needs for the shop.
// Usage: node commerce/app/title-candidates.mjs [--json] [path to ARCHIVTAFEL.json]
import {readFileSync} from 'node:fs';
import catalog from './catalog.json' with {type:'json'};
import {productFindings} from './product-check.mjs';
import rights from './title-rights.json' with {type:'json'};
const SOLD=['LIVE','EINGEREICHT','HOCHGELADEN','FREIGEGEBEN'],FORMATS={taschenbuch:'Paperback',hardcover:'Hardcover'};
export function candidates(rows,items,currency='USD') {
  const byIsbn=new Map();
  for(const row of rows) {
    const format=FORMATS[row.produktform],rank=SOLD.indexOf(row.status);
    if(row.sprache!=='en'||!format||rank<0||!row.isbn13_ziffern)continue;
    const known=byIsbn.get(row.isbn13_ziffern);
    if(known&&known.rank<=rank)continue;
    byIsbn.set(row.isbn13_ziffern,{rank,isbn:row.isbn13_ziffern,work:row.werk_id,title:row.titel,author:row.autor,format,pages:row.seitenzahl,
      register_status:`${row.plattform} ${row.status}`,version:row.version,list_price:row.preis_betrag?`${row.preis_betrag} ${row.preis_waehrung}`:null,register_alert:row.befund_stufe==='ROT'?row.befund_codes:[]});
  }
  return [...byIsbn.values()].map(({rank,...c})=>{
    const item=items.find(i=>i.isbn===c.isbn);
    const needs=item?productFindings(item,currency):['NOT_IN_SHOP_CATALOG','PAGE_COUNT_MISSING','LULU_PROFILE_MISSING','PRICE_MISSING','COVER_EVIDENCE_MISSING','INTERIOR_EVIDENCE_MISSING','PRODUCT_NOT_APPROVED'];
    const excluded=rights[c.work]?.excluded_countries||[];
    if(excluded.length)needs.push(`NOT_FOR_SALE_IN:${excluded.join('+')}`);
    if(item?.pages&&c.pages&&item.pages!==c.pages)needs.push('PAGE_COUNT_DIFFERS');
    return {...c,on_sale:rank===0,excluded_countries:excluded,needs};
  }).sort((a,b)=>Number(b.on_sale)-Number(a.on_sale)||a.work.localeCompare(b.work)||b.format.localeCompare(a.format));
}
if(process.argv[1]?.replaceAll('\\','/').endsWith('/title-candidates.mjs')) {
  const args=process.argv.slice(2),file=args.find(a=>!a.startsWith('--'))||'C:/AETERNUS/00_BUCHREGISTER/ARCHIVTAFEL.json';
  const list=candidates(JSON.parse(readFileSync(file,'utf8')).zeilen,catalog.items);
  if(args.includes('--json'))console.log(JSON.stringify(list,null,2));
  else {for(const c of list)console.log([c.on_sale?'ON SALE':'READY',c.work,c.format,c.isbn,c.pages??'?',c.list_price??'-',c.title,c.register_alert.join('+')].join(' | '));
    console.log(`${list.length} editions, ${list.filter(c=>c.on_sale).length} on sale elsewhere`);}
}
