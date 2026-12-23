// "Read alongside": curated, symmetric cross-references plus the other volumes of the same work.
const { relations } = require('./read-alongside.json');
const VOLUME = /,? ?\b(?:· )?Volume ([IVX]+)\b/;
const plain = title => title.replace(/ \((?:Annotated|Illustrated)\)/g, '');
const workKey = book => VOLUME.test(book.title) ? `${book.author}|${plain(book.title).replace(VOLUME, '').trim()}` : null;

function apply(books) {
  const byId = new Map(books.map(book => [book.id, book]));
  const links = new Map(books.map(book => [book.id, []]));
  const add = (from, to, reason) => {
    if (!links.get(from).some(item => item.id === to)) links.get(from).push({ id: to, reason });
  };
  for (const [a, b, reason] of relations) {
    for (const id of [a, b]) if (!byId.has(id)) throw new Error(`read-alongside: unknown book ${id}`);
    if (a === b || !reason) throw new Error(`read-alongside: invalid relation ${a} / ${b}`);
    add(a, b, reason);
    add(b, a, reason);
  }
  const works = new Map();
  for (const book of books) {
    const key = workKey(book);
    if (key) works.set(key, [...(works.get(key) || []), book]);
  }
  for (const volumes of works.values()) for (const a of volumes) for (const b of volumes) {
    if (a !== b) add(a.id, b.id, 'Another volume of the same work.');
  }
  for (const book of books) {
    book.readAlongside = links.get(book.id).map(({ id, reason }) => {
      const other = byId.get(id);
      return { id, reason, url: other.url, title: plain(other.title), authorName: other.authorName, cover: other.cover, coverWebp: other.coverWebp };
    });
  }
}
module.exports = { apply };
