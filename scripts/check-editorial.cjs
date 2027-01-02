const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const catalogue = require("../src/_data/catalogue");
const sample = require("../src/_data/readingSample.json");
const { legacyEnglish } = require("../catalog/site-routes.cjs");
const root = path.resolve("public");
const pages = ["/", "/autoren/", "/buecher/", "/reihen/", "/verlag/", "/edition/", "/presse/", ...catalogue.series.map(s => "/reihen/" + s.slug + "/"), ...catalogue.books.map(b => b.url)];
const read = url => fs.readFileSync(path.join(root, url, "index.html"), "utf8");
let links = 0;
for (const page of pages) {
  const html = read(page);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, page + ": exactly one H1");
  assert(html.includes('href="https://aeternus-verlag.de' + page + '"'), page + ": canonical URL");
  assert.equal((html.match(/<\/html>/g) || []).length, 1, page + ": balanced document");
  for (const match of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
    const value = match[1];
    for (const candidate of value.split(",").map(v => v.trim().split(/\s/)[0])) {
      if (!candidate.startsWith("/") || candidate.startsWith("//")) continue;
      const url = new URL(candidate, "https://aeternus-verlag.de");
      let target = path.join(root, decodeURIComponent(url.pathname));
      if (url.pathname.endsWith("/")) target = path.join(target, "index.html");
      assert(fs.existsSync(target), page + ": missing local target " + candidate);
      if (url.hash && target.endsWith(".html")) {
        const destination = fs.readFileSync(target, "utf8");
        assert(destination.includes('id="' + decodeURIComponent(url.hash.slice(1)) + '"'), page + ": missing fragment " + candidate);
      }
      links++;
    }
  }
}
assert.equal(new Set(catalogue.books.map(b => b.url)).size, catalogue.books.length);
const sitemap = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8");
for (const [from, to] of Object.entries(legacyEnglish)) {
  const html = read(from);
  assert(html.includes('rel="canonical" href="' + to + '"'), from + ': legacy canonical');
  assert(html.includes('http-equiv="refresh" content="0; url=' + to + '"'), from + ': legacy redirect');
  assert(!sitemap.includes('https://aeternus-verlag.de' + from), from + ': redirected route in sitemap');
}
for (const book of catalogue.books) {
  assert(sitemap.includes("https://aeternus-verlag.de" + book.url), "Book absent from sitemap");
  const html = read(book.url);
  assert(html.includes('href="' + book.authorUrl + '"'), "Missing author landing-page link: " + book.id);
  assert(read('/buecher/').includes('href="' + book.authorUrl + '"'), "Author not reachable directly from catalogue: " + book.id);
  assert(!html.includes("Bei KDP eingereicht"), "Internal production status in book UI");
  if (book.pending) {
    const primary = html.split('id="ausgabe"')[0];
    assert(!primary.includes('href="https://www.amazon.'), "Pending book has purchase CTA");
  }
  for (const item of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) assert.equal(JSON.parse(item[1])["@type"], "Book");
}
const monarch = catalogue.books.find(b => b.id === "monarch");
// Seit 2026-09-21 fuehrt Monarch einen Direktweg statt einer ISBN-Suche. Seit c0b5bc9 (20.10.2026,
// Audit der Ausgabenidentitaeten) zeigt er auf das Hardcover; die Regel prueft genau diese Bindung.
assert(monarch.amazon.endsWith("/dp/3912883378"), "Monarch must link the hardcover directly");
assert(monarch.searchIsbns.includes("978-3-912883-36-7"));
// Eine Textquelle: Die Leseprobe stammt aus dem verkauften E-Book und wird nie von Hand geaendert.
assert(sample.source.fassung && /^[0-9a-f]{64}$/.test(sample.source.sha256), 'Reading sample must name the sold edition it is taken from');
assert.equal(require('node:crypto').createHash('sha256').update(sample.paragraphs.join('\n')).digest('hex'), sample.textSha256, 'Reading sample was edited by hand; run scripts/sync-reading-sample.py');
assert(sample.paragraphs.length >= 4 && sample.paragraphs.join(" ").length > 2000, "Real reading sample required");
const reader = read("/buecher/wilde-tiere-die-ich-kannte/");
assert(reader.includes(sample.paragraphs[0]));
assert(read('/').includes('href="/buecher/wilde-tiere-die-ich-kannte/#leseprobe"'), "Homepage links to the sourced sample");
const authors = require('../src/_data/authorsDe');
for (const author of authors) {
  const url = '/autoren/' + author.slug + '/';
  assert(read(url).includes('<h1'), 'Author landing page missing: ' + url);
  assert(sitemap.includes('https://aeternus-verlag.de' + url), 'Author absent from sitemap: ' + url);
}
// These data regressions are examples of observed launch faults.
const woodcraft = catalogue.books.filter(b => b.cover.startsWith("cover-waldhandwerk-band"));
assert.equal(woodcraft.length, 2);
// Stand 2026-09-20: beide Baende sind bei KDP live (Buchregister, KDP-Regalabzug).
// Die fruehere Regel hielt den Einreichungsstand vom 15.09. fest und schuetzte damit
// genau den Fehler, den sie fangen sollte: ein lieferbares Buch ohne Kaufweg.
assert(woodcraft.every(b => !b.pending && b.amazon.includes("amazon.de/dp/")), "Live volumes must be buyable");
// Stand 2026-09-21: Die Seton-E-Books waren live, fehlten aber auf der Website, weil der
// Katalog nur Formate mit eigener ISBN kannte. Ein Kindle mit ASIN ist eine Ausgabe.
for (const book of woodcraft) assert(book.formats.some(f => f.name === "E-Book" && f.asin), "Kindle edition without ISBN must be listed: " + book.id);
// Stand 2026-09-21: Die Schreckensmärchen I-III waren live und standen in keinem Buchkatalog.
const tales = catalogue.books.filter(b => /Schreckensmärchen/.test(b.title));
assert.equal(tales.length, 3, "Schreckensmärchen Band I-III must be in the catalogue");
assert(tales.every(b => !b.pending && b.amazon.includes("amazon.de/dp/")), "Live tales must be buyable");
const seton = read("/autoren/ernest-thompson-seton/");
assert(seton.includes('href="/buecher/wilde-tiere-die-ich-kannte/"'));
assert(!seton.includes('class="book-index">010<'), "Tenth book must be 10");
// Die Editionsphilosophie ist vom Verleger freigegeben; die Pruefsumme nur nach seinem Wort erneuern.
const i18n = require('../src/_data/i18n.js');
const edition = ['edition.title', 'edition.p1', 'edition.p2', 'edition.p3', 'edition.p4', 'edition.p5', 'edition.p6', 'translation.promise'].map(key => i18n[key].de).join('\n');
assert.equal(require('node:crypto').createHash('sha256').update(edition).digest('hex'), 'f66e5ac44f105c79446b7e3ad4992d321af917d8879ceafa4c0156b047a9b994', 'Edition text was changed without publisher approval (docs/REDAKTION_WEBSITE.md)');
// Jedes Buch bekommt Empfehlungen nach literarischer Verwandtschaft, nicht nach Katalogreihenfolge.
const { KINSHIP } = require('../catalog/kinship-de.cjs');
assert.deepEqual(catalogue.books.filter(b => !KINSHIP[b.id]).map(b => b.id), [], 'New book without entry in catalog/kinship-de.cjs (docs/REDAKTION_WEBSITE.md)');
console.log(JSON.stringify({ status: "PASS", editorialPages: pages.length, internalTargets: links, bookPages: catalogue.books.length, series: catalogue.series.length, sampleParagraphs: sample.paragraphs.length }, null, 2));
