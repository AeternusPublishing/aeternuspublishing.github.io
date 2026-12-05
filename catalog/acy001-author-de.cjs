// German author landing page; the edition remains in the English catalogue.
const world = require('../editorial/author-worlds/authors/arthur-campbell-yate.json');
const text = world.locales.de;
module.exports = {
  slug: world.slug,
  name: world.name,
  dates: world.dates,
  eyebrow: 'GRÜNE REIHE · AETERNUS',
  tagline: text.tagline,
  intro: text.intro,
  metaDescription: text.description,
  portrait: {modern: false},
  preview: false,
  editionLanguage: 'en',
  sisterUrl: 'https://aeternuspublishing.com/authors/arthur-campbell-yate/',
  sisterLabel: 'Zur englischen Autorenseite',
  books: [],
  schema: {birthDate: '1853-02-28', deathDate: '1929-06-11', description: text.description},
};
