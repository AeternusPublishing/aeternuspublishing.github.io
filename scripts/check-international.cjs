const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const catalog = require('../catalog/index.cjs');
const locale = require('../catalog/localization.cjs');
const markets = require('../commerce/markets.json');
const root = path.resolve(__dirname, '..');
const production = process.env.AETERNUS_SITE_MODE === 'production';
const output = path.join(root, production ? 'dist/release' : 'dist/international');
const walk = dir => fs.readdirSync(dir, {withFileTypes:true}).flatMap(d => d.isDirectory() ? walk(path.join(dir,d.name)) : [path.join(dir,d.name)]);
const failures = [];
const hash = value => crypto.createHash('sha256').update(value).digest('hex');
const baseline = require('../tests/international/legacy-baseline.json');
function check(name, fn) {try {fn(); console.log('PASS',name);} catch(e) {failures.push(name+': '+e.message); console.error('FAIL',name,e.message);}}
// Die beiden Vergleiche gegen tests/international/legacy-baseline.json sicherten nur die Umstellung auf den
// internationalen Bau (DE byte-gleich zum Stand davor). Seitdem aendert sich die deutsche Seite gewollt; die
// Basis ist veraltet. Welle 4 (decision_website_welle4_qualitaetsgate_drei_stufen_mergesperre_lokaler_deploy_20261122)
// ersetzt sie durch die Sperrklinke scripts/check-quality-ratchet.cjs. Die Basis bleibt fuer die Weiterleitungspruefung.
check('catalogue IDs, language and series', () => {
  const schema=require('../catalog/schemas/book.schema.json');
  assert.equal(catalog.series.length,7);
  const ids=new Set();
  for(const b of catalog.englishBooks) {
    // Fehlende Pflichtfelder zaehlt die Sperrklinke (bekannte Luecken eingefroren, neue sperren).
    if(b.publication_date!=null) assert(/^\d{4}-\d{2}-\d{2}$/.test(b.publication_date)&&new Date(b.publication_date).toISOString().slice(0,10)===b.publication_date);
    assert(!ids.has(b.id),b.id);ids.add(b.id);
    assert.equal(b.language,'en');assert(catalog.series.some(s=>s.id===b.series));
    assert(!['henry-ford'].includes(b.author)); // Lady Sale EN seit PR #244 (21.11.2026) im Katalog
    if (b.author === 'robert-baden-powell') assert(['BP_001', 'BP_002', 'BP_005', 'BP_009'].includes(b.work_id)); // BP_005 EN seit PR #218 (16.11.2026)
    assert.equal(catalog.directShopUrl(b,'en'),null);
  }
});
check('Shopify checkout stays gated until activation', () => {
  assert.deepEqual(require('../catalog/books/index.json'),[]);
  const mappings=require('../commerce/product-mappings.json').products;
  assert.equal(mappings.length,15);
  for(const p of mappings){assert.equal(p.status,'DRAFT');assert.equal(p.sales_channels,0);assert.equal(p.inventory_quantity,0);}
  assert.equal(markets.enabled,false);assert.equal(markets.product_population,true);
  assert.equal(require('../commerce/shopify-theme/config/settings_data.json').current.commerce_enabled,false);
});
check('the link to our own shop appears only for a released edition in a released country', () => {
  const {directBuy}=require('../catalog/direct-shop.cjs');
  const item={isbn:'9780000000002',format:'Paperback',approved:true,prices:{USD:1899}},yes={decision:'decision_fixture',date:'2027-01-01'};
  const us={order:1,name:{en:'United States'},currency:'USD',formats:['Paperback'],blocked:null,tax_approval:yes,sale_approval:yes};
  const gb={...us,order:6,name:{en:'United Kingdom'},blocked:'VAT open'};
  const ask=(change={})=>directBuy('978-0-00-000000-2',{items:[item],release:{live_enabled:true},markets:{US:us,GB:gb},...change});
  assert.deepEqual(ask(),{url:'https://shop.aeternuspublishing.com/shop/?lang=en&isbn=9780000000002',price:'$18.99',countries:['United States']});
  for(const change of [{items:[{...item,approved:false}]},{release:{live_enabled:false}},{markets:{GB:gb}},{markets:{US:{...us,sale_approval:null}}},{markets:{US:{...us,formats:['Hardcover']}}}])assert.equal(ask(change),null);
  for(const b of catalog.englishBooks)for(const f of b.retailer_formats||[])assert.equal(directBuy(f.isbn),require('../commerce/app/release-plan.json').live_enabled?directBuy(f.isbn):null);
});
check('direct-buy gating requires availability and valid product mapping', () => {
  const settings={enabled:true,domains:{de:'shop.aeternus-verlag.de',en:'shop.aeternuspublishing.com'}};
  const book={availability:'AVAILABLE',commerce:{shopify_product_id:'fixture-only',shopify_handle:'fixture-only'}};
  assert.equal(catalog.directShopUrl(book,'en',settings),'https://shop.aeternuspublishing.com/products/fixture-only');
  assert.equal(catalog.directShopUrl(book,'de',settings),'https://shop.aeternus-verlag.de/products/fixture-only');
  assert.equal(catalog.directShopUrl({...book,availability:'COMING_SOON'},'en',settings),null);
  assert.equal(catalog.directShopUrl({...book,commerce:{...book.commerce,shopify_handle:'../checkout'}},'en',settings),null);
  assert.equal(catalog.directShopUrl({...book,commerce:{shopify_handle:'fixture-only'}},'en',settings),null);
});
check('future languages stay unpublished and extensible', () => {
  assert.equal(locale.localePath('en','books/'),'/books/');
  for(const lang of ['es','pl','fr']) assert.equal(locale.localePath(lang,'books/'),null);
  assert.deepEqual(locale.alternatives({en:'books/',es:'libros/',pl:'ksiazki/'}),[{language:'en',path:'/books/'}]);
  // Ausnahme nur für ausdrücklich deklarierte Ausgabeseiten (locales.json edition_pages), keine Website-Übersetzung
  const esErlaubt=new Set(((require('../international/locales.json').edition_pages||{}).es||{}).paths||[]);
  const esIst=fs.existsSync(path.join(output,'es'))?fs.readdirSync(path.join(output,'es'),{recursive:true}).filter(f=>f.endsWith('.html')).map(f=>'es/'+f.split(path.sep).join('/')):[];
  assert.deepEqual(esIst.sort(),[...esErlaubt].sort());
  assert(!fs.existsSync(path.join(output,'pl')));
  assert.throws(()=>locale.localePath('en','../secret'));
});
check('market country groups do not overlap', () => {
  const countries=new Set();for(const m of markets.markets) for(const c of m.countries) {assert(!countries.has(c),c);countries.add(c);}
  assert.equal(markets.markets.length,7);
});
check('all local HTML links and assets resolve; SEO matches deployment mode', () => {
  const canonicals=new Set();let count=0;
  for(const file of walk(output).filter(f=>f.endsWith('.html'))) {
    const html=fs.readFileSync(file,'utf8');count++;
    // Moved collection addresses (REIHENVERZEICHNIS 27.11.2026): noindex refresh page, target must exist.
    const moved=html.match(/http-equiv="refresh" content="0; url=(\/[^"]*)"/);
    if(moved){assert(html.includes('name="robots" content="noindex"'),file);assert(fs.existsSync(path.join(output,moved[1],'index.html')),file+' -> '+moved[1]);continue;}
    const esSeite=path.relative(output,file).split(path.sep)[0]==='es';
    assert.match(html,esSeite?/<html lang="es">/:/<html lang="en">/,file);
    if(production) assert(!html.includes('noindex'),file); else assert.match(html,/name="robots" content="noindex, nofollow"/);
    const canonical=html.match(/rel="canonical" href="([^"]+)"/)[1];
    assert(canonical.startsWith('https://aeternuspublishing.com/'));assert(!canonicals.has(canonical));canonicals.add(canonical);
    assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,file);
    assert(!html.includes('BUY DIRECT'),file);
    for(const m of html.matchAll(/(?:href|src)="([^"#]+)[^"]*"/g)) {
      const url=m[1].split(/[?#]/)[0];if(!url.startsWith('/')||url.startsWith('//')) continue;
      const target=path.join(output,url.endsWith('/')?url+'index.html':url);
      assert(fs.existsSync(target),path.relative(output,file)+' -> '+url);
    }
    for(const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
  }
  assert(count>40);assert.equal(fs.readFileSync(path.join(output,'sitemap.xml'),'utf8').includes('<loc>'),production);
  assert.equal(fs.readFileSync(path.join(output,'robots.txt'),'utf8').includes('Disallow: /'),!production);
  assert.equal(fs.readFileSync(path.join(output,'_headers'),'utf8').includes('noindex'),!production);
  console.log('Checked HTML pages:',count);
});
check('English Instagram is linked without automatic third-party loading', () => {
  const about=fs.readFileSync(path.join(output,'about/index.html'),'utf8');
  assert(about.includes('https://www.instagram.com/aeternus.publishing/'));
  assert(about.includes('data-load-instagram'));
  assert(!/<(?:iframe|script)[^>]+src="https:\/\/[^\"]*(instagram|facebook)/.test(about));
  for(const post of require('../catalog/social.json').instagram.posts) {
    assert(catalog.englishBooks.some(b=>b.id===post.book_id));
    assert(/^https:\/\/www.instagram.com\/p\/[A-Za-z0-9_-]+\/$/.test(post.url));
  }
});
check('theme JSON, sections and translations', () => {
  const theme=path.join(root,'commerce/shopify-theme');
  for(const file of walk(theme).filter(f=>f.endsWith('.json'))) JSON.parse(fs.readFileSync(file,'utf8'));
  for(const name of ['index','product','collection','cart','page']) {
    const template=require(path.join(theme,'templates',name+'.json'));
    for(const section of Object.values(template.sections)) assert(fs.existsSync(path.join(theme,'sections',section.type+'.liquid')));
  }
  const en=require(path.join(theme,'locales/en.default.json')),de=require(path.join(theme,'locales/de.json'));
  for(const file of walk(theme).filter(f=>f.endsWith('.liquid'))) {
    const source=fs.readFileSync(file,'utf8');
    for(const m of source.matchAll(/'([a-z_]+\.[a-z_]+)'\s*\|\s*t/g)) for(const dict of [en,de]) assert(m[1].split('.').reduce((o,k)=>o?.[k],dict),m[1]);
    for(const m of source.matchAll(/{% schema %}([\s\S]*?){% endschema %}/g)) JSON.parse(m[1]);
  }
});
check('planned redirects have real source and target pages', () => {
  const redirects=require('../docs/international/redirects.planned.json');assert.equal(redirects.enabled,false);
  for(const entry of redirects.routes){assert(baseline.html[entry.from.slice(1)+'index.html']);assert(fs.existsSync(path.join(output,entry.to,'index.html')));}
});
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}else console.log('All international checks passed.');
