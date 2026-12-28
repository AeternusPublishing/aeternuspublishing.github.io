// Eleventy never removes pages from its output folder. A folder left over from an earlier build
// (a draft, another branch) would be deployed with it: on 27.12.2026 an unapproved author page
// went live that way. So the output is removed before the build and checked after it.
const fs = require('node:fs');
const path = require('node:path');

function clearOutput(root, ...dirs) {
  for (const dir of dirs) fs.rmSync(path.join(root, dir), { recursive: true, force: true });
}

function stalePages(dir, builtSince) {
  return fs.readdirSync(dir, { recursive: true })
    .map(name => String(name).replace(/\\/g, '/'))
    .filter(name => name.endsWith('.html') && fs.statSync(path.join(dir, name)).mtimeMs < builtSince - 2000)
    .sort();
}

function assertOnlyThisBuild(dir, builtSince) {
  const stale = stalePages(dir, builtSince);
  if (stale.length) throw new Error(`pages not written by this build, nothing deployed: ${stale.slice(0, 10).join(', ')}`);
}

module.exports = { clearOutput, stalePages, assertOnlyThisBuild };

if (require.main === module) clearOutput(path.resolve(__dirname, '..'), ...process.argv.slice(2));
