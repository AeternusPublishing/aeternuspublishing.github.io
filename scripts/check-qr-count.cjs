// QR scans stay countable and printed short addresses stay valid (publisher 30.12.2026).
// Run after both builds (quality gate). International output: dist/release.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const REGISTER = 'international/_data/qrCodes.json';
const codes = JSON.parse(fs.readFileSync(path.join(root, REGISTER), 'utf8'));
const { authorRoute } = require('../catalog/site-routes.cjs');
const { SNIPPET } = require('../catalog/visitor-count.cjs');
const site = require('../international/_data/site.js');

const checkStub = (html, name) => {
  assert.match(html, /<noscript><meta http-equiv="refresh"/, `${name}: refresh must only run without JavaScript`);
  assert(html.includes('function qrGo('), `${name}: waiting forwarder missing`);
  assert.equal((html.match(/window\.location\.replace\(/g) || []).length, 1, `${name}: forwards before the count`);
  const [scripts, calls] = [/<script\b[^>]*>([\s\S]*?)<\/script>/g, /qrGo\((?!u\))/g];
  assert.equal((html.match(calls) || []).length, 1, `${name}: expected one forwarding call`);
  for (const [, code] of html.matchAll(scripts)) if (code.trim()) new Function(code); // syntax
};

(async () => {
  const { authors } = await (typeof site === 'function' ? site() : site);
  const slugs = new Set(authors.map(a => a.slug));
  for (const [short, slug] of Object.entries(codes)) {
    assert.match(short, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, short);
    assert(slugs.has(slug), `${REGISTER}: ${short} -> unknown author ${slug}`);
  }
  const covered = new Set(Object.values(codes));
  const missing = authors.filter(a => !covered.has(a.slug)).map(a => a.slug);
  assert.deepEqual(missing, [], `${REGISTER}: author without short address (surname if free, otherwise the full slug)`);

  // A printed address never disappears and never changes its author.
  for (const ref of ['origin/main', 'HEAD']) {
    const old = spawnSync('git', ['show', `${ref}:${REGISTER}`], { cwd: root, encoding: 'utf8' });
    if (old.status !== 0) continue;
    for (const [short, slug] of Object.entries(JSON.parse(old.stdout))) {
      assert(codes[short], `${REGISTER}: printed address /qr/${short}/ was removed`);
      assert.equal(authorRoute(codes[short]), authorRoute(slug), `${REGISTER}: /qr/${short}/ changed its author`);
    }
  }

  for (const [short, slug] of Object.entries(codes)) {
    const html = fs.readFileSync(path.join(root, 'dist/release/qr', short, 'index.html'), 'utf8');
    checkStub(html, `EN /qr/${short}/`);
    assert(html.includes(`qrGo("${authorRoute(slug)}?"`), `EN /qr/${short}/: wrong target`);
  }
  let german = 0;
  for (const file of fs.readdirSync(path.join(root, 'public/qr'), { recursive: true }).filter(f => f.endsWith('index.html'))) {
    const html = fs.readFileSync(path.join(root, 'public/qr', file), 'utf8');
    assert(html.includes('static.cloudflareinsights.com'), `DE /qr/${file}: not counted`);
    if (/http-equiv="refresh"/.test(html)) { checkStub(html, `DE /qr/${file}`); german++; }
  }
  assert(SNIPPET.includes('beacon.min.js') && german > 40);
  console.log(`QR addresses counted: ${german} German, ${Object.keys(codes).length} English`);
})().catch(e => { console.error(e.message); process.exit(1); });
