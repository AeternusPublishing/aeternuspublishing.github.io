// Verbindet Themenwelten mit Büchern und Autoren der deutschen Seite. Alle Zuordnungen werden aus
// den Themenwelten selbst abgeleitet; hier steht keine eigene Liste.
const { books } = require('./catalogue');
const authors = [...require('./authorsDe'), ...Object.entries(require('./authorSpecials.json')).map(([slug, a]) => ({ slug, ...a }))];
const slugOf = book => book?.authorUrl?.match(/^\/autoren\/([^/]+)\/$/)?.[1];
const { DE: terra } = require('../../catalog/terra-incognita.cjs');
const westward = require('./westwaertsBooks');
const history = require('./history');
const byId = new Map(books.map(book => [book.id, book]));
const clean = value => String(value || '').replace(/<[^>]*>/g, '').trim();
const WEST = { title: 'Westwärts', url: '/westwaerts/' };
const TERRA = { title: terra.hero.title, url: terra.url };
const byBook = {}, byAuthor = {}, authorsOf = { westwaerts: [], terra: [] };
const add = (map, key, world) => { if (key && !(map[key] ||= []).some(w => w.url === world.url)) map[key].push(world); };
const collect = (list, slug) => {
  const author = authors.find(a => a.slug === slug);
  if (author && !list.some(a => a.slug === slug)) list.push({ slug, name: clean(author.name), url: `/autoren/${slug}/` });
};
for (const id of Object.values(westward).flat()) {
  const book = byId.get(id);
  if (!book) throw new Error(`[themenwelten] Unbekanntes Buch: ${id}`);
  add(byBook, id, WEST); add(byAuthor, slugOf(book), WEST); collect(authorsOf.westwaerts, slugOf(book));
}
for (const entry of terra.gates.flatMap(gate => gate.books)) {
  const author = authors.find(a => entry.author.startsWith(clean(a.name))) ||
    (entry.book && authors.find(a => a.slug === slugOf(byId.get(entry.book))));
  if (!author) continue;
  add(byAuthor, author.slug, TERRA); collect(authorsOf.terra, author.slug);
}
for (const theme of history.themes) for (const book of theme.books) add(byAuthor, slugOf(byId.get(book.id)), { title: theme.title, url: theme.url });
module.exports = { byBook, byAuthor, authorsOf };
