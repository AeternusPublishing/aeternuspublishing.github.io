const fs = require('node:fs');
const path = require('node:path');
const catalog = require('./catalog/index.cjs');
const { authorMoves, authorRoute, replaceLinks } = require('./catalog/site-routes.cjs');
const { seriesWorks, pageTitle } = require('./catalog/series-works.cjs');
const shelf = require('./catalog/shelf.cjs');
const { seriesMoves } = require('./international/_data/site.js');
module.exports = function(config) {
  config.addPlugin(require('./catalog/author-worlds.cjs').plugin);
  // International assets take precedence where both sites define the same path.
  config.addPassthroughCopy({ 'src/assets': 'assets' }, {
    filter: relative => {
      const override = path.join(__dirname, 'international/assets', relative);
      return !fs.existsSync(override) || fs.statSync(override).isDirectory();
    }
  });
  config.addPassthroughCopy({ 'international/assets': 'assets' });
  config.addFilter('plain', catalog.clean);
  config.addFilter('inlineEmphasis', value => String(value).replace(/\*([^*]+)\*/g, '<em>$1</em>'));
  config.addFilter('jsonld', value => JSON.stringify(value).replace(/</g, '\\u003c'));
  config.addFilter('formatName', require('./catalog/retail-state.cjs').formatName);
  config.addFilter('shopUrl', catalog.directShopUrl);
  config.addFilter('authorBooks', author => catalog.englishBooks.filter(b => b.author === author));
  config.addFilter('seriesBooks', series => catalog.englishBooks.filter(b => b.series === series));
  config.addFilter('seriesWorks', books => seriesWorks(books, 'en'));
  config.addFilter('shelfBooks', shelf.recent);
  config.addFilter('shelfAuthors', shelf.authors);
  config.addFilter('newest', shelf.newest);
  config.addFilter('firstItems', (items, count) => items.slice(0, count));
  config.addFilter('volumePageTitle', pageTitle);
  config.addFilter('listPriceEuro', isbn => {
    const price = require('./catalog/list-prices.cjs').euro(isbn);
    if (!price) throw new Error('No list price for ' + isbn);
    return price;
  });
  config.addFilter('authorRoute', authorRoute);
  config.addTransform('canonical-author-links', function(html) {
    return typeof this.page.outputPath === 'string' && this.page.outputPath.endsWith('.html')
      ? replaceLinks(html, { ...authorMoves, ...seriesMoves }, 'https://aeternuspublishing.com')
      : html;
  });
  config.addFilter('existingImage', filename => filename && fs.existsSync(path.join(__dirname, 'src', filename.replace(/^\//, ''))) ? filename : null);
  config.addFilter('bookSchema', book => ({ '@context': 'https://schema.org', '@type': 'Book', name: book.title, description: book.description.short, inLanguage: book.language, url: 'https://aeternuspublishing.com' + book.url, author: { '@type': 'Person', name: book.authorName }, publisher: { '@type': 'Organization', name: book.brandOnly || book.work_id === 'NAJ_001' || book.work_id === 'HDH_001' ? 'AETERNUS' : 'AETERNUS PUBLISHING' }, ...(book.cover ? { image: 'https://aeternuspublishing.com' + book.cover } : {}) }));
  const shop = require('./catalog/direct-shop.cjs');
  config.addFilter('directBuy', isbn => shop.directBuy(isbn));
  config.addFilter('directBuyBook', book => shop.directBuyBook(book));
  config.addFilter('productSchema', book => {
    const url = catalog.directShopUrl(book, 'en') || shop.directBuyBook(book)?.url;
    return url ? { '@context': 'https://schema.org', '@type': 'Product', name: book.title, sku: book.id, url } : null;
  });
  // Printed QR addresses wait for the visitor count (added by Cloudflare Pages) before forwarding.
  config.addTransform('qr-count', function(html) {
    return typeof this.page.outputPath === 'string' && this.page.outputPath.endsWith('.html')
      ? require('./catalog/qr-count.cjs').countScan(html, this.page.url)
      : html;
  });
  config.addPlugin(require('./catalog/thumbs.cjs'));
  // Typography: straight apostrophes inside words (Broadfoot's) become ’ in visible text only.
  // Tags, attributes, scripts and styles stay untouched.
  config.addTransform('typographic-apostrophes', function(content) {
    if (typeof this.page.outputPath !== 'string' || !this.page.outputPath.endsWith('.html')) return content;
    return content.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/)
      .map(part => /^<(?:script|style)/.test(part) ? part
        : part.startsWith('<') ? part.replace(/(?<=\s(?:alt|title|aria-label|placeholder|content)=")[^"]*(?=")/g, value => value.replace(/(?<=[A-Za-z])(?:'|&#39;|&#x27;)(?=[A-Za-z])/g, '’'))
        : part.replace(/(?<=[A-Za-z])(?:'|&#39;|&#x27;)(?=[A-Za-z])/g, '’'))
      .join('');
  });
  return { dir: { input: 'international', output: 'dist/international', includes: '_includes' }, templateFormats: ['njk'], htmlTemplateEngine: 'njk' };
};
