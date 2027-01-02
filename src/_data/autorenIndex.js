// Autorenübersicht mit Porträts, nach Reihen geordnet (21.12.2026).
// Name, Lebensdaten und Porträt kommen aus den redaktionellen Autorenprofilen
// (catalog/author-worlds.cjs), die Reihe aus den deutschen Ausgaben, sonst aus den
// englischen. Kein Autor wird geraten: ohne Profil erscheint er mit Monogramm.
const worlds = require('../../catalog/author-worlds.cjs');
const { englishBooks } = require('../../catalog/index.cjs');
const authorsDe = require('./authorsDe');
const specials = require('./authorSpecials.json');
const { books } = require('./catalogue');
const seriesVisible = require('./seriesVisible');

// Autoren mit eigener Seite außerhalb der beiden Datenquellen.
const EXTRA = { 'charles-asbury-stephens': { name: 'Charles Asbury Stephens', eyebrow: 'Bernstein-Reihe', books: [{ status: 'In Vorbereitung' }] } };
const slugs = [...new Set([...authorsDe.map(a => a.slug), ...Object.keys(specials), ...Object.keys(EXTRA)])];
// Deutsche Ausgaben, auch die angekündigten; in Vorbereitung stehende werden so benannt.
const upcoming = book => { const known = books.find(b => b.cover === book.cover?.img); return known ? known.pending : /vorbereitung|demnächst/i.test(book.status || book.modal?.status || '') && !/erhältlich\b.*·|lieferbar|erschienen/i.test(book.status || ''); };
const nameOf = slug => (authorsDe.find(a => a.slug === slug) || specials[slug] || EXTRA[slug] || {}).name || slug;

const authors = slugs.map(slug => {
  let world = null;
  try { world = worlds.get(slug, 'de'); } catch (error) { world = null; }
  const de = books.filter(b => b.authorUrl === `/autoren/${slug}/`);
  const record = authorsDe.find(a => a.slug === slug) || specials[slug] || EXTRA[slug] || {};
  const german = record.editionLanguage === 'en' ? [] : record.books || [];
  const en = englishBooks.filter(b => b.author === slug);
  const eyebrow = String((authorsDe.find(a => a.slug === slug) || specials[slug] || EXTRA[slug] || {}).eyebrow || '').toLowerCase();
  const fromEyebrow = [['grün', 'gruen'], ['anthrazit', 'anthrazit'], ['bernstein', 'bernstein'], ['blau', 'blau'], ['rot', 'rot'], ['purpur', 'purpur']].find(([word]) => eyebrow.includes(word))?.[1];
  const series = de[0]?.series || en[0]?.series || fromEyebrow || '';
  const name = String(world?.name || nameOf(slug)).replace(/<[^>]*>/g, '');
  const parts = name.split(' ').filter(Boolean);
  return {
    slug, name, url: `/autoren/${slug}/`,
    dates: world?.dates || (authorsDe.find(a => a.slug === slug) || {}).dates || '',
    portrait: world?.portrait?.file || '',
    monogram: ((parts[0]?.[0] || '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase(),
    series, germanEditions: german.length, germanUpcoming: german.filter(upcoming).length, englishEditions: en.length
  };
});

const groups = seriesVisible.map(s => ({
  slug: s.slug, name: s.colorName.de, label: s.label.de, color: s.colorHex,
  authors: authors.filter(a => a.series === s.slug).sort((a, b) => b.germanEditions - a.germanEditions || a.name.localeCompare(b.name, 'de'))
})).filter(g => g.authors.length);
const rest = authors.filter(a => !groups.some(g => g.slug === a.series));
if (rest.length) groups.push({ slug: 'weitere', name: 'WEITERE', label: 'Weitere Autoren', color: '#8a7a5a', authors: rest.sort((a, b) => a.name.localeCompare(b.name, 'de')) });

module.exports = { count: authors.length, groups };
