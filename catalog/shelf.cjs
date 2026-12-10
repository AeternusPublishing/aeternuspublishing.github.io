const { snapshotFile } = require('./retail-state.cjs');
const { records } = require('./' + snapshotFile);
const identity = value => String(value || '').replace(/[^0-9X]/g, '');
const latest = new Map();
for (const row of records) {
  const date = row.erstmals_live_utc || row.stand_utc;
  const key = identity(row.isbn13);
  if (row.status === 'LIVE' && key && date > (latest.get(key) || '')) latest.set(key, date);
}

function decorate(book) {
  const formats = Array.isArray(book.formats)
    ? book.formats
    : Object.values(book.formats || {}).filter(Boolean);
  const offers = book.retailer_formats || formats;
  const formatKeys = offers.map(format => (format.label || format.name || '').toLowerCase()).map(name =>
    /kindle|e-?book/.test(name) ? 'ebook' : /hardcover/.test(name) ? 'hardcover' : /paperback|taschenbuch/.test(name) ? 'paperback' : '');
  const dates = [book.isbn, ...offers.map(format => format.isbn)]
    .filter(value => typeof value === 'string').map(value => latest.get(identity(value))).filter(Boolean);
  const live = book.availability === 'AVAILABLE' ||
    (book.availability == null && !book.pending && Boolean(book.amazon || formats.some(format => format.url)));
  const description = book.description?.short || book.description || '';
  return {
    ...book, live, shelfFormats: [...new Set(formatKeys.filter(Boolean))].join(' '),
    shelfDate: book.publication_date || dates.sort().at(-1) || '',
    teaser: description.trim().split(/\s+/).slice(0, 35).join(' '),
  };
}
const compareRecent = (a, b) => b.shelfDate.localeCompare(a.shelfDate) || a.title.localeCompare(b.title);
const recent = books => books.map(decorate).sort(compareRecent);
const newest = books => recent(books).filter(book => book.live).slice(0, 4);
const authors = books => [...new Map(books.map(book => [book.authorUrl, {
  url: book.authorUrl, name: book.authorName || book.author,
}])).values()].filter(author => author.url && author.name).sort((a, b) => a.name.localeCompare(b.name));

module.exports = { decorate, recent, newest, authors };
