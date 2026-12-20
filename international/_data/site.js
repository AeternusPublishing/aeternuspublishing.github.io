const catalog = require('../../catalog/index.cjs');
const { authorMoves } = require('../../catalog/site-routes.cjs');
const programme = require('../../src/_data/i18n');
const seriesMoves = Object.fromEntries(catalog.collectionArchitecture.landingSeries.map(entry => [
  entry.url, '/series/' + entry.series.id + '/',
]));
module.exports = {
  name: 'AETERNUS PUBLISHING', origin: 'https://aeternuspublishing.com',
  preview: process.env.AETERNUS_SITE_MODE !== 'production', language: 'en', email: 'kontakt@aeternus-verlag.de',
  social: require('../../catalog/social.json'),
  // Offline series (REIHENVERZEICHNIS status offline, e.g. weiss 27.11.2026) get no page and no listing; their address redirects.
  series: catalog.series.filter(s => !s.offline), collections: catalog.collectionArchitecture.bySeries,
  greenSeries: catalog.collectionArchitecture.green,
  collectionLanding: [],
  seriesIntroductions: Object.fromEntries(programme.seriesItems.map(series => [series.slug, series.desc.en])),
  collectionLines: catalog.collectionArchitecture.lines.filter(line => line.collections.length),
  collectionPages: catalog.collectionArchitecture.collections.filter(c => c.public),
  collectionThemes: catalog.collectionArchitecture.themes,
  seriesMoves: { '/collections/': '/series/', ...seriesMoves },
  collectionRedirects: [...Object.entries({ ...catalog.collectionArchitecture.redirects, '/collections/': '/series/', ...seriesMoves, ...authorMoves }).map(([from, to]) => ({ from, to: seriesMoves[to] || to })), ...catalog.series.filter(s => s.offline).map(s => ({ from: '/series/' + s.id + '/', to: '/series/' }))],
  books: catalog.englishBooks, authors: catalog.authorsEn.filter(author => author.slug !== 'younghusband'),
  nav: [ ['Books', '/books/'], ['Series', '/series/'], ['Authors', '/authors/'], ['About', '/about/'], ['Shop', '/shop/'] ],
  footer: [ ['About the House', '/about/'], ['How We Work', '/how-we-work/'], ['Editorial Method', '/editorial-method/'], ['Reading Room', '/reading-room/'], ['Press / Booksellers', '/press/'], ['Contact', '/contact/'], ['Legal', '/legal/'], ['Privacy', '/privacy/'] ]
};
