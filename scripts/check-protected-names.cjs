// Schuetzt Originaltitel, amtliche Bezeichnungen und Reihennamen vor nachtraeglicher Amerikanisierung.
// Fuer jeden geschuetzten Namen in britischer Schreibung wird die amerikanische Form gebildet;
// sie darf auf keiner ausgelieferten englischen Seite stehen.
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const arg = process.argv.find(a => a.startsWith('--dir='));
const dir = path.resolve(root, arg ? arg.slice(6) : 'dist/release');
const PAIRS = [['Honour', 'Honor'], ['Defence', 'Defense'], ['Centre', 'Center'], ['Theatre', 'Theater'], ['Colour', 'Color'],
  ['Labour', 'Labor'], ['Harbour', 'Harbor'], ['Favour', 'Favor'], ['Neighbour', 'Neighbor'], ['Armour', 'Armor'], ['Grey', 'Gray'],
  ['Travell', 'Travel'], ['Catalogue', 'Catalog'], ['Programme', 'Program'], ['Despatch', 'Dispatch'], ['Parlour', 'Parlor'], ['Valour', 'Valor'], ['Plough', 'Plow']];
const us = s => PAIRS.reduce((t, [b, a]) => t.replaceAll(b, a).replaceAll(b.toLowerCase(), a.toLowerCase()), s);
const names = new Set(JSON.parse(fs.readFileSync(path.join(root, 'quality/protected-names.json'), 'utf8')).names);
const { englishBooks } = require('../catalog/index.cjs');
for (const b of englishBooks) for (const t of [b.title, b.subtitle, b.original_title, b.collectionTitle, b.collectionLineTitle, b.collectionSeriesTitle, b.authorName]) if (t) names.add(t);
const worlds = path.join(root, 'editorial/author-worlds/authors');
for (const f of fs.readdirSync(worlds)) {
  const w = JSON.parse(fs.readFileSync(path.join(worlds, f), 'utf8').replace(/^\uFEFF/, ''));
  for (const h of w.honours || []) if (h.name) names.add(h.name);
}
const guarded = [...names].map(n => [n, us(n)]).filter(([n, a]) => n !== a && n.length > 4);
if (!fs.existsSync(dir)) { console.error('protected names: Build fehlt: ' + dir); process.exit(1); }
const ent = s => s.replace(/&rsquo;|&#39;|&#x27;/g, '’').replace(/&amp;/g, '&').replace(/'/g, '’');
const bad = []; let pages = 0;
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) {
      pages++; const h = ent(fs.readFileSync(p, 'utf8').replace(/<[^>]+>/g, m => ' ' + (m.match(/(?:alt|title|content|aria-label)="([^"]*)"/) || ['', ''])[1] + ' ').replace(/\s+/g, ' '));
      for (const [n, a] of guarded) if (h.includes(ent(a))) bad.push(path.relative(dir, p) + ': „' + a + '“ statt „' + n + '“');
    }
  }
})(dir);
if (bad.length) { console.error('FAIL protected names\n' + [...new Set(bad)].join('\n')); process.exit(1); }
console.log(`PASS protected names: ${guarded.length} geschuetzte Namen, ${pages} Seiten`);
if (process.argv.includes('--list')) console.log(guarded.map(g => g[0]).join('\n'));
