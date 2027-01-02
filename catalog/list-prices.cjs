// The one price source of both websites: the newest list-prices-<date>.json, written by
// scripts/export-list-prices.py from the publisher's price sheet. A price recorded with a single
// book is only used for editions the sheet does not know; where both exist, the sheet wins.
const fs = require('fs');
const file = fs.readdirSync(__dirname).filter(f => /^list-prices-\d{8}\.json$/.test(f)).sort().pop();
const snapshot = require('./' + file);
const key = value => String(value || '').replace(/[^0-9A-Z]/g, '');
const amount = (edition, currency) => snapshot.prices[key(edition)]?.[currency] ?? null;
const euro = edition => { const v = amount(edition, 'EUR'); return v ? v.toFixed(2).replace('.', ',') + ' €' : null; };
const dollar = edition => { const v = amount(edition, 'USD'); return v ? 'US$' + v.toFixed(2) : null; };
// Prices inside a German sentence ("Taschenbuch 14,99 €", "Hardcover für 28,99 €") follow the same source.
// editions: { ebook, paperback, hardcover } with the ISBN or ASIN of each binding.
const NAMES = { 'E-Book': 'ebook', Taschenbuch: 'paperback', Hardcover: 'hardcover' };
const inText = (text, editions) => typeof text !== 'string' ? text
  : text.replace(/(E-Book|Taschenbuch|Hardcover)((?: für)? )\d{1,3},\d{2} €/g, (all, name, gap) => {
    const price = euro(editions[NAMES[name]]);
    return price ? name + gap + price : all;
  });
module.exports = { file, captured: snapshot.captured_date, prices: snapshot.prices, amount, euro, dollar, inText };
