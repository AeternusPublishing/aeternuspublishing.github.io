// Christliches Erbe / Christian Heritage: Themenseite innerhalb der Bücher für Mädchen und Jungen.
// Texte, Ausgaben und öffentliche Ankündigungen stehen in copy.<lang>.json.
const fs = require('node:fs');
const path = require('node:path');

const ORIGIN = { de: 'https://aeternus-verlag.de', en: 'https://aeternuspublishing.com' };
const read = name => JSON.parse(fs.readFileSync(path.join(__dirname, name), 'utf8'));

function catalogue(lang) {
  if (lang === 'de') {
    return new Map(require('../../src/_data/catalogue').books.map(b => [b.id, {
      title: b.title, author: b.author, url: b.url,
      cover: `/assets/images/${b.cover}-fallback.jpg`, available: !b.pending && (!!b.amazon || b.formats.some(f => !!f.url)),
    }]));
  }
  return new Map(require('../../catalog/index.cjs').englishBooks.map(b => [b.id, {
    title: b.title.replace(/ \((Illustrated|Annotated)\)$/, ''), author: b.authorName, url: b.url,
    cover: b.cover, available: b.availability === 'AVAILABLE',
  }]));
}

module.exports = function model(lang) {
  const copy = read(`copy.${lang}.json`);
  const books = catalogue(lang);
  const works = copy.works;

  const card = key => {
    const entry = works[key];
    if (!entry) return null;
    let base = entry.announced && { ...entry.announced, available: false };
    if (entry.id) {
      base = books.get(entry.id);
      if (!base) throw new Error(`Christliches Erbe: Ausgabe fehlt im Katalog (${lang}): ${entry.id}`);
    }
    return { key, ...base, ...(entry.override || {}) };
  };
  const pages = copy.themes.map(theme => {
    const stations = theme.stations.map(s => ({ ...s, books: s.books.map(card), links: s.links || [] }));
    const order = [...new Set(stations.flatMap(s => s.books.map(b => b.key)))];
    const scenes = order.filter(k => theme.scenes[k]).map(k => ({ ...theme.scenes[k], book: card(k) }));
    return { ...theme, lang, stations, scenes, families: scenes.filter(s => s.age), ui: copy.ui,
      alternates: { de: ORIGIN.de + theme.alternates.de, en: ORIGIN.en + theme.alternates.en } };
  });
  return { pages };
};
