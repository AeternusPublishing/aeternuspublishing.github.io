const volume = /(?:^|[\s,·–-]+)(?:Volume|Band)\s+([IVXLCDM]+|\d+)\b/i;
const volumeLabel = book => (book.title.match(volume) || (typeof book.subtitle === 'string' && book.subtitle.match(volume)) || [])[1];
const formatLabels = {
  en: { paperback: 'Paperback', hardcover: 'Hardcover', ebook: 'E-book' },
  de: { paperback: 'Taschenbuch', hardcover: 'Hardcover', ebook: 'E-Book' },
};
const formatKeys = {
  Paperback: 'paperback', Taschenbuch: 'paperback', Hardcover: 'hardcover',
  Kindle: 'ebook', 'E-Book': 'ebook',
};

function volumeNumber(value) {
  if (!value) return 0;
  if (/^\d+$/.test(value)) return Number(value);
  const digits = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  const roman = value.toUpperCase();
  return [...roman].reduce((sum, digit, index) => sum + (digits[digit] < (digits[roman[index + 1]] || 0) ? -digits[digit] : digits[digit]), 0);
}

function seriesWorks(books, language) {
  const works = new Map();
  for (const book of books) {
    const band = volumeLabel(book);
    const title = book.title.replace(volume, '').trim();
    const key = [book.authorUrl, book.language, title].join('|');
    let work = works.get(key);
    if (!work) {
      work = { ...book, title, seriesEditions: [], seriesFormats: new Set() };
      works.set(key, work);
    }
    work.seriesEditions.push({ url: book.url, band });
    const formats = Array.isArray(book.formats)
      ? book.formats.map(format => formatKeys[format.name])
      : [...Object.keys(book.formats || {}).filter(key => book.formats[key]),
        ...(book.retailer_formats || []).map(format => formatKeys[format.label])];
    for (const format of formats) {
      const label = formatLabels[language][format];
      if (label) work.seriesFormats.add(label);
    }
  }
  return [...works.values()].map(work => ({ ...work, seriesEditions: work.seriesEditions.sort((a, b) => volumeNumber(a.band) - volumeNumber(b.band)), seriesFormats: [...work.seriesFormats] }));
}

// The title a reader sees for one edition. Some works carry the volume only in the subtitle; without it,
// two different books would appear under the same name. The recorded title itself stays unchanged.
// A card for the whole work (seriesEditions) lists its volumes separately.
function pageTitle(book) {
  if (!book || typeof book.title !== 'string') return '';
  if (book.seriesEditions) return book.title;
  const band = volumeLabel(book);
  return band && !book.title.match(volume) ? book.title + ' · Volume ' + band : book.title;
}

module.exports = { seriesWorks, pageTitle, volumeLabel };
