const { EN, resolve } = require('../../catalog/terra-incognita.cjs');
module.exports = resolve(EN, require('../../catalog/index.cjs').englishBooks, book => ({ url: book.url, cover: book.coverWebp || book.cover, prep: book.availability !== 'AVAILABLE' }));
