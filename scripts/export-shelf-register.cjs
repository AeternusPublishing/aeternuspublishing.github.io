const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const cli = 'C:/AETERNUS/00_BETRIEBSDATEN/WERKZEUG/aeternus.py';
const sql = "SELECT isbn13,asin,stand_utc FROM zeilen WHERE status = 'LIVE' ORDER BY isbn13,asin,stand_utc";
const output = execFileSync('python', [cli, 'buchregister', 'abfrage', sql], {
  encoding: 'utf8',
  env: { ...process.env, PYTHONUTF8: '1' },
});
const observations = {};
for (const { isbn13, asin, stand_utc } of JSON.parse(output)) {
  if (!stand_utc) continue;
  for (const id of [isbn13, asin].filter(Boolean)) {
    const key = id.replace(/[-\s]/g, '').toUpperCase();
    if (stand_utc > (observations[key] || '')) observations[key] = stand_utc;
  }
}
fs.writeFileSync(path.join(__dirname, '../catalog/shelf-register.json'),
  JSON.stringify({ source: 'aeternus.py buchregister abfrage', captured_date: new Date().toISOString().slice(0, 10), live: Object.fromEntries(Object.entries(observations).sort()) }, null, 2) + '\n');
