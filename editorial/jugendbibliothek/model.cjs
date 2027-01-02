// Bücher für Mädchen und Jungen (Jugendbibliothek / Children's Library): eine gemeinsame Logik für
// beide Sprachen. Ausgaben, Cover und Verfügbarkeit kommen aus dem Katalog; hier liegen nur
// Rangfolge, Verlagstexte und Verbindungen.
const fs = require('node:fs');
const path = require('node:path');

const ORIGIN = { de: 'https://aeternus-verlag.de', en: 'https://aeternuspublishing.com' };
const RUBRICS = ['girls', 'boys', 'readaloud'];
const SHELVES = { fairy: ['nordwind', 1600, 1449, 'northwind', '50% 40%'], nature: ['wolfsnebel', 1600, 1149, 'wolf', '60% 60%'], family: ['../themen/apfelbluete', 1600, 1594, 'orchard', '45% 40%'] };
const IMG = '/assets/images/jugendbibliothek/';
const PICTURE = {
  girls: { main: ['cornelli', 1400, 2100], inner: ['buchenwald', 896, 1344, 'woods'] },
  boys: { main: ['bootssee', 1400, 1967, 'lake'], inner: ['wolfsnebel', 1600, 1149, 'wolf'] },
  readaloud: { main: ['nussknacker', 1400, 1940] },
  faith: { main: ['jessica', 1600, 1729] },
};

const read = name => JSON.parse(fs.readFileSync(path.join(__dirname, name), 'utf8'));

function catalogue(lang) {
  if (lang === 'de') {
    return new Map(require('../../src/_data/catalogue').books.map(b => [b.id, {
      id: b.id, title: b.title, author: b.author, url: b.url,
      cover: `/assets/images/${b.cover}-fallback.jpg`,
      available: !b.pending && (!!b.amazon || b.formats.some(f => !!f.url)), buy: b.url + '#ausgabe',
    }]));
  }
  return new Map(require('../../catalog/index.cjs').englishBooks.map(b => [b.id, {
    id: b.id, title: b.title.replace(/ \((Illustrated|Annotated)\)$/, ''), author: b.authorName, url: b.url,
    cover: b.cover, available: b.availability === 'AVAILABLE', buy: b.url + '#editions',
  }]));
}

module.exports = function model(lang) {
  const copy = read(`copy.${lang}.json`);
  const shelf = read('shelf.json');
  const books = catalogue(lang);

  const { works, rubrics: allRubrics, pairs } = shelf;
  const rubrics = Object.fromEntries(RUBRICS.map(r => [r, allRubrics[r][lang]]));

  const card = key => {
    const entry = works[key]?.[lang];
    if (!entry) return null;
    let base;
    if (entry.id) {
      base = books.get(entry.id);
      if (!base) throw new Error(`Jugendbibliothek: Ausgabe fehlt im Katalog (${lang}): ${entry.id}`);
    } else base = { ...entry.announced, available: false, buy: null };
    return { key, ...base, text: entry.text, note: entry.note || '', forthcoming: !base.available };
  };
  const usable = key => !!card(key)?.available;

  const pairFor = page => pairs.filter(p => (!page || p.page === page) && p[lang] && usable(p.from) && usable(p.to))
    .map(p => ({ ...p[lang], from: card(p.from), to: card(p.to) }));

  const base = copy.paths.base;
  const other = lang === 'de' ? 'en' : 'de';
  const otherPaths = read(`copy.${other}.json`).paths;
  const url = r => base + (r ? copy.paths[r] : '');
  const alternates = r => ({
    de: ORIGIN.de + (lang === 'de' ? url(r) : otherPaths.base + (r ? otherPaths[r] : '')),
    en: ORIGIN.en + (lang === 'en' ? url(r) : otherPaths.base + (r ? otherPaths[r] : '')),
  });
  const picture = p => p && { src: `${IMG}${p[0]}.webp`.replace('jugendbibliothek/../', ''), width: p[1], height: p[2], alt: copy.alt[p[3] || p[0]], position: p[4] };
  const shared = { copy, lang, libraryUrl: base, allUrl: lang === 'de' ? '/reihen/bernstein/' : '/series/bernstein/' };

  // Ein Satz darf nur stehen, wenn jeder genannte Titel lieferbar oder öffentlich angekündigt ist.
  const known = entry => !entry.needs || entry.needs.every(k => !!card(k));
  const resolve = p => !p || typeof p === 'string' ? p : known(p) ? p.text : resolve(p.sonst);
  const paragraphs = list => list.map(resolve).filter(Boolean);
  // Vorlesebücher haben ihren Platz bei den Märchen; die drei Eingänge sind Mädchen, Jungen, Christliches Erbe.
  const door = r => {
    const d = copy.doors[r];
    let text = known(d) ? d.text : d.sonst;
    if (r === 'girls' && !usable('cornelli') && d.replacement) text = d.replacement;
    return { key: r, title: d.title, text, url: url(r), picture: picture(PICTURE[r].main) };
  };
  const doors = ['girls', 'boys', 'faith'].map(door);
  const neighbours = [...doors, door('readaloud')];
  const shelves = Object.entries(SHELVES).map(([key, art]) => {
    const text = copy.shelves[key];
    const shelfBooks = shelf.shelves[key][lang].map(card);
    // Lieferbare Bücher zuerst, sonst gilt die Rangfolge der Liste.
    return { ...text, key, url: text.to ? url(text.to) : text.url, picture: picture(art), books: [...shelfBooks.filter(b => b.available), ...shelfBooks.filter(b => !b.available)] };
  });

  const letter = {
    ...copy.letter,
    paragraphs: paragraphs(copy.letter.paragraphs).map(p => p.replace('{cornelli}',
      usable('cornelli') ? copy.letter.cornelli : copy.letter.cornelliReplacement)),
  };
  const entrance = {
    ...shared, type: 'entrance', url: base, alternates: alternates(),
    meta: copy.meta.entrance, doors, shelves, letter, heroAlt: copy.alt.hero,
    ogImage: '/assets/images/themen/hirzel-2400.webp',
  };

  const rubricPages = RUBRICS.map(r => {
    const all = rubrics[r].map(card).filter(Boolean);
    const shown = all.filter(c => usable(c.key));
    const page = copy.pages[r];
    const q = page.question;
    return {
      ...shared, type: 'rubric', key: r, url: url(r), alternates: alternates(r),
      meta: copy.meta[r], page: { ...page, paragraphs: paragraphs(page.paragraphs) },
      picture: picture(PICTURE[r].main), inner: picture(PICTURE[r].inner),
      featured: shown[0] || null, more: shown.slice(1),
      outlook: all.filter(c => !usable(c.key)),
      question: usable(q.needs) ? { label: `${q.label} · ${q.book}`, text: q.text } : { label: q.label, text: copy.openQuestion },
      pairs: pairFor(r),
      neighbours: neighbours.filter(d => d.key !== r),
      ogImage: picture(PICTURE[r].main).src,
    };
  });

  return { ...shared, pages: [entrance, ...rubricPages] };
};
