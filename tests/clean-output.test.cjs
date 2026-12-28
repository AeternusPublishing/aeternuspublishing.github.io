const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { clearOutput, stalePages, assertOnlyThisBuild } = require('../scripts/clean-output.cjs');

const page = (root, name, ageSeconds = 0) => {
  const file = path.join(root, name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, '<html></html>');
  const time = new Date(Date.now() - ageSeconds * 1000);
  fs.utimesSync(file, time, time);
};

test('a page left over from an earlier build stops the deployment', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'clean-output-'));
  const start = Date.now();
  page(root, 'dist/release/authors/draft/index.html', 3600);
  page(root, 'dist/release/index.html');
  const out = path.join(root, 'dist/release');
  assert.deepEqual(stalePages(out, start), ['authors/draft/index.html']);
  assert.throws(() => assertOnlyThisBuild(out, start), /authors\/draft/);
  clearOutput(root, 'dist/release');
  assert.equal(fs.existsSync(out), false);
  page(root, 'dist/release/index.html');
  assert.doesNotThrow(() => assertOnlyThisBuild(out, start));
  fs.rmSync(root, { recursive: true, force: true });
});

test('each npm script is defined once and prebuild keeps its earlier steps', () => {
  const text = fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8');
  const block = text.slice(text.indexOf('"scripts"')).split('}')[0];
  const names = [...block.matchAll(/^\s+"([^"]+)":/gm)].map(match => match[1]);
  assert.deepEqual(names.filter((name, index) => names.indexOf(name) !== index), []);
  const { prebuild } = JSON.parse(text).scripts;
  for (const step of ['clean-output', 'export-wilderness-register', 'build-library-graph']) assert.ok(prebuild.includes(step), step);
});
