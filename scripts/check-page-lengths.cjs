const fs = require('node:fs');
const file = process.env.AETERNUS_VIEWPORT_REPORT || 'work/viewport-measurements.json';
const limits = { home: 4, series: 4, author: 2.5, book: 3, catalogue: 3, shop: 6 };
if (!fs.existsSync(file)) {
  console.warn('Viewport report unavailable. Measure at 1280 × 800 before preview review.');
  process.exitCode = 1;
} else {
  const rows = JSON.parse(fs.readFileSync(file, 'utf8'));
  const warnings = [];
  for (const [site, origin] of [['de', 'DE'], ['en', 'EN']]) {
    for (const [type, limit] of Object.entries(limits)) {
      const sample = rows.find(row => row.phase === 'after' && row.lang === site && row.type === type && row.viewport === 1280);
      if (sample?.status !== 200 || !Number.isFinite(sample.screens)) warnings.push(`${origin} ${type}: measurement unavailable`);
      else if (sample.screens > limit) warnings.push(`${origin} ${type}: ${sample.screens} screens (target ${limit})`);
    }
  }
  warnings.forEach(warning => console.warn(warning));
  if (warnings.length) process.exitCode = 1;
  else console.log('The measured pages fit their desktop length targets.');
}
