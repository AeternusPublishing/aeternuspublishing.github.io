module.exports = function(eleventyConfig){
    const { legacyEnglish, replaceLinks } = require('./catalog/site-routes.cjs');
    const { seriesWorks } = require('./catalog/series-works.cjs');
    eleventyConfig.addFilter('seriesWorks', (books, series) =>
        seriesWorks(books.filter(book => book.series === series), 'de'));
    eleventyConfig.addTransform('legacy-english-routes', function(html) {
        if (!this.page.outputPath?.endsWith('.html')) return html;
        const target = legacyEnglish[this.page.url];
        if (!target) return replaceLinks(html, legacyEnglish, 'https://aeternus-verlag.de');
        return '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
            '<title>Page moved · AETERNUS</title><meta name="robots" content="noindex">' +
            '<link rel="canonical" href="' + target + '">' +
            '<meta http-equiv="refresh" content="0; url=' + target + '"></head>' +
            '<body><p><a href="' + target + '">Continue to AETERNUS PUBLISHING</a></p></body></html>';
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
