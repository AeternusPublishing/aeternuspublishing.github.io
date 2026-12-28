const { DE, resolve } = require('../../catalog/terra-incognita.cjs');
module.exports = resolve(DE, require('./catalogue').books, book => ({ url: book.url, cover: `/assets/images/${book.cover}.webp`, prep: Boolean(book.pending) }));
