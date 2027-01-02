// One state of availability, price, volume and navigation on every page of both websites.
// Reads the edition data and the finished pages, never the templates, so a second template or a
// hand-written price cannot slip past. Exits 1 with one line per finding.
// Usage: node scripts/check-shelf-consistency.cjs [German output] [English output]
process.env.AETERNUS_SITE_MODE = 'production';
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const [deDir, enDir] = [process.argv[2] || 'public', process.argv[3] || 'dist/release'].map(d => path.resolve(root, d));
const prices = require('../catalog/list-prices.cjs');
const { volumeLabel } = require('../catalog/series-works.cjs');
const german = require('../src/_data/catalogue').books;
const english = require('../catalog/index.cjs').englishBooks;
const findings = [];
const fail = (area, where, what) => findings.push(`${area} · ${where} · ${what}`);
const asin = url => String(url || '').match(/\/dp\/([A-Z0-9]{10})/)?.[1];

// 1. Every available format: identified, priced, with a way to buy; an announced one never looks available.
for (const book of german) for (const f of book.formats) {
  const name = `${book.id} ${f.name}`, route = f.url || f.note, due = prices.euro(f.isbn) || prices.euro(f.asin || asin(f.url));
  if (route && book.pending) fail('availability', name, 'title in preparation offers a way to buy');
  if (route && !/\d/.test(f.price || '')) fail('price', name, 'available without a price');
  if (route && !f.isbn && !f.asin && !asin(f.url)) fail('identity', name, 'available without ISBN or ASIN');
  if (!route && !book.pending && f.price !== 'folgt') fail('availability', name, 'neither a way to buy nor marked as announced');
  if (due && /\d/.test(f.price || '') && f.price !== due) fail('price', name, `${f.price} instead of ${due}`);
}
for (const book of english) {
  const formats = book.retailer_formats || [];
  for (const f of formats) {
    const name = `${book.id} ${f.label}`, due = prices.dollar(f.isbn) || prices.dollar(f.buy?.asin);
    if (f.buy && !f.price_display) fail('price', name, 'available without a price');
    if (f.buy && !f.isbn && !f.buy.asin) fail('identity', name, 'available without ISBN or ASIN');
    if (f.buy && book.availability !== 'AVAILABLE') fail('availability', name, 'title in preparation offers a way to buy');
    if (f.buy && due && f.price_display !== due) fail('price', name, `${f.price_display} instead of ${due}`);
    const euros = prices.amount(f.isbn, 'EUR'), shown = String(f.price_display || '').match(/€(\d+\.\d{2})/);
    if (shown && euros && Number(shown[1]) !== euros) fail('price', name, `€${shown[1]} instead of €${euros.toFixed(2)}`);
    if (f.status === 'LIVE' && !f.buy && !f.availability_note) fail('availability', name, 'published, but neither a way to buy nor a note');
  }
  if (book.availability === 'AVAILABLE' && !formats.some(f => f.buy)) fail('availability', book.id, 'available without any way to buy');
}

// 2. Part editions: the volume is named, and the text claim is limited to the volume.
for (const book of [...english, ...german].filter(volumeLabel)) {
  const text = [book.publisherDescriptionHTML, book.description?.short, book.description?.long, book.summary, ...(book.features || []), ...(book.blurb || [])].filter(Boolean).join('\n');
  for (const part of text.replace(/<\/?(?:li|p|ul|strong|em|br|i)[^>]*>/g, '\n').split(/\n|(?<=[a-z]{3}[.!?])\s+/)) {
    if (/\b(?:complete|unabridged|entire|full)\b[^.]*\b(?:text|edition)\b|vollständige[rnms]? Text|gesamte[rn]? Text/i.test(part) && !/\bvolumes?\b|corresponding|\bBand\b|\bBände\b|entsprechend/i.test(part)) fail('volume', book.id, `text claim without the volume: ${part.trim().slice(0, 90)}`);
  }
}

const pages = dir => fs.readdirSync(dir, { recursive: true }).filter(f => f.endsWith('.html')).map(f => ({ name: f.replace(/\\/g, '/'), html: fs.readFileSync(path.join(dir, f), 'utf8') })).filter(p => !/http-equiv=["']?refresh/i.test(p.html));
const clean = s => s.replace(/<[^>]+>/g, '').replace(/&nbsp;|\s+/g, ' ').trim();
const hrefs = html => [...html.matchAll(/<a\b[^>]*\bhref=["']?([^"'\s>]+)/g)].map(m => m[1]);
const { nav } = require('../international/_data/site.js');
const sites = [
  { dir: deDir, label: 'DE', volumeWord: /\bBand\b/, legal: ['/impressum/', '/datenschutz/'], menu: ['/buecher/', '/reihen/', '/autoren/', '/verlag/', '/shop/'], other: 'https://aeternuspublishing.com/',
    // Deliberately designed pages with their own frame; the legal links remain compulsory.
    ownFrame: /^(?:kosmos|es|pl)\// },
  { dir: enDir, label: 'EN', volumeWord: /\bVolume\b/, legal: ['/legal/', '/privacy/'], menu: nav.map(([, url]) => url), other: 'https://aeternus-verlag.de/', ownFrame: /^(?:book-universe|es)\// }
];
// The home page opens all four worlds, and each of them exists.
for (const site of sites) {
  const home = fs.readFileSync(path.join(site.dir, 'index.html'), 'utf8'), { worlds } = require(`../editorial/vier-welten/${site.label.toLowerCase()}.json`);
  if (worlds.length !== 4) fail('navigation', `${site.label} index.html`, `${worlds.length} worlds instead of four`);
  for (const world of worlds) {
    if (!hrefs(home).includes(world.url)) fail('navigation', `${site.label} index.html`, `world missing: ${world.title}`);
    if (!fs.existsSync(path.join(site.dir, world.url, 'index.html'))) fail('navigation', `${site.label} index.html`, `world without a page: ${world.url}`);
  }
}
for (const site of sites) for (const { name, html } of pages(site.dir)) {
  const where = `${site.label} ${name}`, links = hrefs(html), head = html.match(/<header\b[\s\S]*?<\/header>/)?.[0] || '';
  // 3. One header and one footer per language.
  for (const url of site.legal) if (!links.includes(url)) fail('navigation', where, `no link to ${url}`);
  if (!site.ownFrame.test(name)) {
    const top = hrefs(head);
    for (const url of site.menu) if (!top.includes(url)) fail('navigation', where, `header without ${url}`);
    // The language switch leads to the other home page, or to the counterpart the page itself names as its hreflang alternate.
    const alternates = (html.match(/<link\b[^>]*rel=["']?alternate[^>]*>/g) || []).map(tag => tag.match(/href=["']?([^"'\s>]+)/)?.[1]).filter(url => url?.startsWith(site.other) && url !== site.other);
    if (!links.includes(site.other) && !(alternates[0] && top.includes(alternates[0]))) fail('navigation', where, `no language switch to ${alternates[0] || site.other}`);
  }
  // 4. Two different books never carry the same name on one page.
  const named = new Map();
  for (const [, url, text] of html.matchAll(/<h[1-4]\b[^>]*>\s*<a\b[^>]*href=["']?(\/(?:books|buecher)\/[^"'\s>]+)["']?[^>]*>([\s\S]*?)<\/a>/g)) {
    const title = clean(text);
    if (named.has(title) && named.get(title) !== url) fail('volume', where, `two books named “${title}”`);
    named.set(title, url);
  }
  if (name.startsWith('es/')) for (const [, item] of html.matchAll(/<li>([^<]*íntegr[^<]*)<\/li>/g)) if (!/\btomos?\b/.test(item)) fail('volume', where, `text claim without the volume: ${item}`);
  const volumePage = name.match(/(?:-volume-|-band-)[ivx]+\/index\.html$/);
  if (volumePage && !site.volumeWord.test(clean(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] || ''))) fail('volume', where, 'heading without the volume');
  // 5. Internal series numbers stay internal.
  if (/\b(?:ANTHRAZIT|GRÜN|BERNSTEIN|PURPUR|ANTHRACITE)(?: · (?:BAND|VOLUME))? [IVX]+\b|\bBand [IVX]+ der (?:AETERNUS-)?Reihe/.test(clean(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ')))) fail('series', where, 'series number on a public page');
  // 6. Superseded law.
  if (/§\s*5\s*TMG|Telemediengesetz|\bRStV\b|Rundfunkstaatsvertrag/.test(html)) fail('legal', where, 'superseded statute');
}
// 7. Prices written into sentences on German author pages belong to an edition of that author.
for (const { name, html } of pages(deDir)) {
  const slug = name.match(/^autoren\/([^/]+)\/index\.html$/)?.[1];
  if (!slug) continue;
  const own = german.filter(b => b.authorUrl === `/autoren/${slug}/`).flatMap(b => b.formats);
  if (!own.length) continue; // announced title without a catalogue entry
  for (const [, binding, price] of clean(html).matchAll(/(E-Book|Taschenbuch|Hardcover)(?: für)? (\d{1,3},\d{2}) ?€/g)) {
    if (!own.some(f => f.name === binding && (f.price || '').startsWith(price))) fail('price', `DE ${name}`, `${binding} ${price} € is no current price of this author`);
  }
}
if (fs.existsSync(path.join(deDir, 'reihen/index.html')) && /series-entry-number/.test(fs.readFileSync(path.join(deDir, 'reihen/index.html'), 'utf8'))) fail('series', 'DE reihen/index.html', 'internal series numbers are public');

if (findings.length) { console.error(findings.slice(0, 200).join('\n')); console.error(`\n${findings.length} findings`); process.exit(1); }
console.log(`Shelf consistency: ${german.length} German and ${english.length} English editions, prices of ${prices.captured}, all pages PASS`);
