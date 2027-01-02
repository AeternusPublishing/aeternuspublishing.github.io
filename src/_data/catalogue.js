// One public catalogue, derived from the existing programme and author records.
// ISBNs, prices and availability are never inferred from cover art or an ASIN.
const programme = require("./i18n");
const authors = require("./authorsDe");
const listPrices = require("../../catalog/list-prices.cjs");
const asinOf = url => String(url || "").match(/\/dp\/([A-Z0-9]{10})/)?.[1];
// The price sheet decides the amount; whether a format shows a price at all stays with the edition record:
// an announced format keeps "folgt", a title in preparation without a price stays without one.
// bookshop (in i18n.js) names formats that are published through Ingram without an observed Amazon page:
// they are available, show their price and say so, but carry no link.
const priceOf = (recorded, edition) => !/\d/.test(recorded || "") && (recorded || !edition.url) ? recorded || ""
  : listPrices.euro(edition.isbn) || listPrices.euro(edition.asin || asinOf(edition.url)) || recorded || "";
const clean = value => String(value || "").replace(/<[^>]*>/g, "").trim();
const slug = value => clean(value).toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const formatNames = { ebook: "E-Book", paperback: "Taschenbuch", hardcover: "Hardcover" };
const books = programme.seriesItems.flatMap(series => series.authors.flatMap(author => author.books.map(book => {
  const authorData = authors.find(a => author.landingUrl.de === `/autoren/${a.slug}/`);
  const detail = authorData?.books.find(b => b.cover.img === book.cover) || authorData?.books.find(b => clean(b.title) === book.title.de);
  const id = slug(book.title.de);
  const language = book.language || 'de';
  if (!['de', 'en'].includes(language)) throw new Error('Unknown edition language: ' + id);
  const pending = /eingereicht|ausstehend|vorbereitung|folgen nach/i.test([book.status?.de, book.desc.de, detail?.modal?.status].join(" "));
  const amazon = !pending ? book.amazonUrl || "" : "";
  const description = book.desc.de.replace(/\s*Bei KDP eingereicht; Veröffentlichung ausstehend\.?/g, "").trim();
  // A Kindle edition may have no ISBN of its own (KDP assigns only an ASIN). It is still an
  // edition: it is listed when its ASIN is recorded, and shown with the ASIN instead of an ISBN.
  const formats = detail?.formats?.map(f => ({ name: f.name, isbn: f.isbn, price: priceOf(f.price, { isbn: f.isbn, url: !pending && f.links?.[0]?.url }), url: !pending ? f.links?.[0]?.url : "" })) ||
    Object.keys(formatNames).filter(key => book.isbns?.[key] || (key === "ebook" && book.asin?.ebook)).map(key => ({
      name: formatNames[key], isbn: book.isbns?.[key] || null, asin: book.isbns?.[key] ? null : book.asin[key],
      price: book.announced?.includes(key) ? "folgt" : priceOf(book.pricesEur?.[key] ? book.pricesEur[key] + " €" : "",
        { isbn: book.isbns?.[key], asin: book.asin?.[key], url: !pending && (book.asin?.[key] || book.bookshop?.includes(key)) }),
      note: !pending && book.bookshop?.includes(key) ? "Im Buchhandel bestellbar" : "",
      url: !pending && book.asin?.[key] ? `https://www.amazon.de/dp/${book.asin[key]}` : ""
    }));
  // An ISBN-specific search can belong to a different binding than the cover.
  const linkedFormat = formats.find(f => f.url && f.url === amazon) ||
    formats.find(f => f.isbn && amazon.includes(f.isbn.replace(/-/g, "")));
  return {
    id, url: `/buecher/${id}/`, title: book.title.de, author: book.authorName || author.name,
    language, languageLabel: language === 'en' ? 'Englisch' : 'Deutsch',
    authorUrl: author.landingUrl.de, authorSlug: authorData?.slug,
    portrait: authorData?.portrait, authorIntro: clean(authorData?.intro) || clean(author.bio?.de),
    cover: book.cover, description, summary: clean(book.summary?.de) || clean(detail?.modal?.summary) || description,
    subtitle: clean(detail?.subtitle), original: book.originalTitle || "",
    series: series.slug, seriesName: series.colorName.de, seriesColor: series.colorHex,
    isbn: book.isbn, searchIsbns: [book.isbn, ...formats.map(f => f.isbn)].filter(Boolean).join(" "), pages: book.pages, formats, amazon,
    amazonLabel: linkedFormat ? `${linkedFormat.name} bei Amazon ${amazon.includes('/s?') ? 'suchen' : 'ansehen'}` : amazon.includes("/s?") ? "Bei Amazon suchen" : "Bei Amazon ansehen",
    pending, status: pending ? "Demnächst erhältlich" : "Im Programm",
    metadata: pending ? "" : clean(detail?.modal?.metadata),
    schema: {
      "@context": "https://schema.org", "@type": "Book", name: book.title.de,
      url: `https://aeternus-verlag.de/buecher/${id}/`,
      author: { "@type": "Person", name: author.name },
      publisher: { "@type": "Organization", name: "AETERNUS Verlag" },
      inLanguage: language, description,
      image: `https://aeternus-verlag.de/assets/images/${book.cover}.webp`
    }
  };
})));
// Hash-released Ingram edition; no retail availability before observed LIVE.
books.push(require('../../catalog/hjg001-de-20261104.json'));
books.push(require('../../catalog/cd001-de-20261113.json'));
books.push(require('../../catalog/rk002-de-20261120.json'));
for (const book of books) for (const format of book.formats) format.price = priceOf(format.price, { ...format, url: format.url || format.note });
if (new Set(books.map(b => b.id)).size !== books.length) throw new Error("Duplicate book URL");
module.exports = {
  books,
  featured: ["cover-rough-riders-de", "cover-wilde-tiere", "cover-waldteufel-v5-20261008", "cover-sale", "cover-koenig-salomos-schatzkammer"].map(cover => books.find(b => b.cover === cover)),
  spotlight: books.find(b => b.cover === "cover-wilde-tiere"),
  series: programme.seriesItems.filter(s => !s.offline).map(s => ({ slug: s.slug, name: s.colorName.de, label: s.label.de, color: s.colorHex, count: books.filter(b => b.series === s.slug).length }))
};
