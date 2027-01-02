module.exports = function(eleventyConfig){
    const { legacyEnglish, replaceLinks } = require('./catalog/site-routes.cjs');
    const moved = { ...legacyEnglish, '/sammlungen/gruen/': '/reihen/gruen/' };
    const { seriesWorks, pageTitle } = require('./catalog/series-works.cjs');
    eleventyConfig.addFilter('volumePageTitle', pageTitle); // shared author-world components
    const shelf = require('./catalog/shelf.cjs');
    eleventyConfig.addFilter('shelfBooks', shelf.recent);
    eleventyConfig.addFilter('shelfAuthors', shelf.authors);
    eleventyConfig.addFilter('newest', shelf.newest);
    eleventyConfig.addFilter('relatedBooks', id => {
        const { books } = require('./src/_data/catalogue');
        const ids = require('./catalog/kinship-de.cjs').related(books)[id];
        return ids.map(other => books.find(book => book.id === other));
    });
    eleventyConfig.addFilter('firstItems', (items, count) => items.slice(0, count));
    eleventyConfig.addFilter('seriesWorks', (books, series) =>
        seriesWorks(books.filter(book => book.series === series), 'de'));
    // A price never breaks before its euro sign (phone cards showed "17,99 / €").
    eleventyConfig.addTransform("price-nbsp", function (content) {
      return (this.page.outputPath || "").endsWith(".html") ? content.replace(/(\d,\d\d) €/g, "$1\u00a0€") : content;
    });
    eleventyConfig.addTransform('legacy-english-routes', function(html) {
        if (!this.page.outputPath?.endsWith('.html')) return html;
        const target = moved[this.page.url];
        if (!target) return replaceLinks(html, moved, 'https://aeternus-verlag.de');
        const local = target.startsWith('/');
        const canonical = local ? 'https://aeternus-verlag.de' + target : target;
        const label = local ? 'Weiter zur Grünen Reihe' : 'Continue to AETERNUS PUBLISHING';
        return '<!doctype html><html lang="' + (local ? 'de' : 'en') + '"><head><meta charset="utf-8">' +
            '<title>AETERNUS</title><meta name="robots" content="noindex">' +
            '<link rel="canonical" href="' + canonical + '">' +
            '<meta http-equiv="refresh" content="0; url=' + target + '"></head>' +
            '<body><p><a href="' + target + '">' + label + '</a></p></body></html>';
    });
    // Cookie-free visitor count (Cloudflare Web Analytics). The site id is public by design.
    // Printed QR addresses are counted before they forward; other redirect stubs are skipped,
    // their visit is counted on the target page.
    eleventyConfig.addTransform('visitor-count', function(html) {
        if (!this.page.outputPath?.endsWith('.html')) return html;
        const { countScan, isQrForward } = require('./catalog/qr-count.cjs');
        const { inject } = require('./catalog/visitor-count.cjs');
        if (isQrForward(html, this.page.url)) return inject(countScan(html, this.page.url));
        return /http-equiv=["']?refresh/i.test(html) ? html : inject(html);
    });
    eleventyConfig.addPlugin(require('./catalog/author-worlds.cjs').plugin);
    eleventyConfig.addPlugin(require('./catalog/thumbs.cjs'));
    eleventyConfig.addFilter('authorImage', (name, modern, cover) => {
        if (!name) return null;
        const fs = require('node:fs');
        const path = require('node:path');
        const names = modern ? [name + '.webp', name + (cover ? '-fallback.jpg' : '.jpg'), name + '.jpg', name] : [name];
        const found = names.find(file => fs.existsSync(path.join(__dirname, 'src/assets/images', file)));
        return found ? '/assets/images/' + found : null;
    });
    eleventyConfig.addFilter("bookUrl", cover => {
        const book = require("./src/_data/catalogue").books.find(b => b.cover === cover);
        return book ? book.url : "";
    });
    eleventyConfig.addPassthroughCopy('./src/css/style.css')
    eleventyConfig.addPassthroughCopy('./src/assets')
    // Das Britische Weltreich teilt Gestaltung und Bilder mit dem englischen Panorama.
    eleventyConfig.addPassthroughCopy({ './international/assets/css/empire.css': 'assets/css/empire.css' })
    for (const name of ['indiamen-960', 'indiamen-1920', 'retreat-960', 'retreat-1920', 'samarkand-960', 'lancers-800', 'terranova-color-960', 'sydney-960', 'kangchenjunga-960'])
        eleventyConfig.addPassthroughCopy({ [`./international/assets/images/empire/${name}.webp`]: `assets/images/empire/${name}.webp` })

    // Minify HTML output (conservative: collapse indentation whitespace but keep
    // inline spacing, strip HTML comments; inline JS/CSS left untouched to be safe).
    eleventyConfig.addTransform("htmlmin", async function(content){
        if ((this.page.outputPath || "").endsWith(".html")) {
            try {
                const { minify } = await import("html-minifier-terser");
                return await minify(content, {
                    collapseWhitespace: true,
                    conservativeCollapse: true,
                    removeComments: true,
                    keepClosingSlash: true,
                });
            } catch (e) {
                console.warn(`[htmlmin] skipped ${this.page.inputPath}: ${e.message}`);
                return content;
            }
        }
        return content;
    });

    return{
        dir:{
            input:"src",
            output:"public",
            includes: "_includes"
            
        }
    }
}
