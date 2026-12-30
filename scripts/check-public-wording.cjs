// Public pages carry no trade jargon, no raw markdown and no outdated availability wording
// (findings of 2026-12-23). Reads both finished builds.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const { englishBooks } = require('../catalog/index.cjs');
const RULES = [
  [/in KDP-Prüfung|KDP-Einreichung|Bei (?:KDP|Ingram(?:Spark)?) eingereicht|bei IngramSpark eingereicht|Verlagsfreigegeben|eProof|Submitted to (?:KDP|IngramSpark)|nach Freischaltung|Freischaltung bei|Ingram-Ausgaben|vom Verlag abgenommen|(?:approved by the publisher|[Pp]ublisher-approved)/, 'trade jargon'],
  [/(?<![*\w])\*[A-ZÄÖÜ][^*<>"]{2,60}\*(?!\*)/, 'raw markdown asterisks'],
  [/(?<!\d)1 titles\b|Alle 1 Titel/, 'plural with one title'],
];
const visible = html => html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
const findings = [];
let pages = 0;
for (const site of ['dist/release', 'public']) {
  const base = path.join(root, site);
  for (const file of fs.readdirSync(base, { recursive: true }).filter(f => f.endsWith('.html'))) {
    pages++;
    const text = visible(fs.readFileSync(path.join(base, file), 'utf8'));
    for (const [pattern, name] of RULES) {
      const hit = text.match(pattern);
      if (hit) findings.push(`${site}/${file}: ${name}: ${hit[0].slice(0, 70)}`);
    }
  }
}
for (const slug of new Set(englishBooks.map(b => b.author))) {
  const books = englishBooks.filter(b => b.author === slug);
  const file = path.join(root, 'dist/release/authors', String(slug), 'index.html');
  if (!books.every(b => b.availability === 'AVAILABLE') || !fs.existsSync(file)) continue;
  if (/English AETERNUS edition[^.<]{0,40} is in preparation|English editions in preparation|The English edition is in preparation/.test(visible(fs.readFileSync(file, 'utf8')))) {
    findings.push(`authors/${slug}: says "in preparation" although every listed edition is available`);
  }
}
if (findings.length) { console.error(findings.join('\n')); process.exit(1); }
console.log(JSON.stringify({ status: 'PASS', pages }));
