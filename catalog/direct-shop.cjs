// Link from a book page to the publisher's own shop. Returns null until the edition is approved in the shop
// catalogue and at least one country that sells its format is released, so nothing appears on the site before that.
const products = require('../commerce/app/catalog.json').items;
const plan = require('../commerce/app/release-plan.json');
const countries = require('../commerce/app/country-config.json');
const SHOP = 'https://shop.aeternuspublishing.com/shop/';
const digits = value => String(value || '').replace(/\D/g, '');

function directBuy(isbn, { items = products, release = plan, markets = countries } = {}) {
  const wanted = digits(isbn);
  const item = wanted && items.find(i => i.isbn === wanted);
  if (!item || item.approved !== true || release.live_enabled !== true) return null;
  const open = Object.entries(markets)
    .filter(([code, m]) => /^[A-Z]{2}$/.test(code) && !m.blocked && m.sale_approval?.decision && m.tax_approval?.decision
      && m.formats.includes(item.format) && item.prices[m.currency] > 0)
    .sort(([, a], [, b]) => a.order - b.order);
  if (!open.length) return null;
  const [, first] = open[0];
  return {
    url: `${SHOP}?lang=en&isbn=${wanted}`,
    price: new Intl.NumberFormat('en-US', { style: 'currency', currency: first.currency }).format(item.prices[first.currency] / 100),
    countries: open.map(([, m]) => m.name.en),
  };
}
// First edition of a book that can be bought direct.
const directBuyBook = (book, context) => (book.retailer_formats || []).map(f => directBuy(f.isbn, context)).find(Boolean) || null;
module.exports = { directBuy, directBuyBook };
