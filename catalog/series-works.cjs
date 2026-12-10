const volume = /(?:^|[\s,·–-]+)(?:Volume|Band)\s+([IVXLCDM]+|\d+)\b/i;
const volumeLabel = book => (book.title.match(volume) || book.subtitle?.match(volume))?.[1];
const formatLabels = {
  en: { paperback: 'Paperback', hardcover: 'Hardcover', ebook: 'E-book' },
  de: { paperback: 'Taschenbuch', hardcover: 'Hardcover', ebook: 'E-Book' },
};
const formatKeys = {
  Paperback: 'paperback', Taschenbuch: 'paperback', Hardcover: 'hardcover',
  Kindle: 'ebook', 'E-Book': 'ebook',
};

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
  return [...works.values()].map(work => ({ ...work, seriesFormats: [...work.seriesFormats] }));
}

function pageTitle(book) {
  const band = volumeLabel(book);
  return band && !book.title.match(volume) ? book.title + ' · Volume ' + band : book.title;
}

module.exports = { seriesWorks, pageTitle };
