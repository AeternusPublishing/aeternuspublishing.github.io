const identity = value => String(value || '').replace(/[-\s]/g, '').toUpperCase();
const register = require('./shelf-register.json');
const latest = new Map(Object.entries(register.live));

// Overview cards show a teaser of equal length: at most 24 words, cut at a word with an ellipsis.
const TEASER_WORDS = 24;
function teaser(text) {
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  return words.length <= TEASER_WORDS ? words.join(' ') : words.slice(0, TEASER_WORDS).join(' ').replace(/[,;:.–—-]+$/, '') + '…';
}
function decorate(book) {
  const formats = Array.isArray(book.formats)
    ? book.formats
    : Object.values(book.formats || {}).filter(Boolean);
  const offers = book.retailer_formats || formats;
  const formatKeys = offers.map(format => (format.label || format.name || '').toLowerCase()).map(name =>
    /kindle|e-?book/.test(name) ? 'ebook' : /hardcover/.test(name) ? 'hardcover' : /paperback|taschenbuch/.test(name) ? 'paperback' : '');
  const booksIsbns = typeof book.isbn === 'object' && book.isbn ? Object.values(book.isbn) : [book.isbn];
  const storefrontId = (book.amazon || book.links?.amazon)?.match(/\/dp\/([A-Z0-9]+)/)?.[1];
  const dates = [...booksIsbns, storefrontId, ...offers.flatMap(format => [format.isbn, format.asin])]
    .filter(value => typeof value === 'string').map(value => latest.get(identity(value))).filter(Boolean);
  const live = dates.length > 0 &&
    (!book.publication_date || book.publication_date <= register.captured_date);
  const description = book.description?.short || book.description || '';
  return {
    ...book, live, shelfFormats: [...new Set(formatKeys.filter(Boolean))].join(' '),
    shelfDate: dates.sort().at(-1) || '',
    teaser: teaser(description),
  };
}
const compareRecent = (a, b) => b.shelfDate.localeCompare(a.shelfDate) || a.title.localeCompare(b.title);
const recent = books => books.map(decorate).sort(compareRecent);
const newest = books => recent(books).filter(book => book.live).slice(0, 4);
const authors = books => [...new Map(books.map(book => [book.authorUrl, {
  url: book.authorUrl, name: book.authorName || book.author,
}])).values()].filter(author => author.url && author.name).sort((a, b) => a.name.localeCompare(b.name));

module.exports = { decorate, recent, newest, authors };
