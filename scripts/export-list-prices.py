#!/usr/bin/env python3
"""Writes catalog/list-prices-<date>.json, the one price source of both websites.

Source is the publisher's price sheet (xlsx): what Amazon and Ingram actually charge, read from
the accounts. The edition register only knows the price a file package was submitted with; later
price changes made in the retailer accounts never reach it, which is why the sites showed old prices.

Amazon leads, Ingram is used where Amazon holds no price of its own. Prices are taken as they are:
nothing is calculated, estimated or rounded, and only ISBNs already published in the two website
catalogues are written out.

Usage: python scripts/export-list-prices.py --sheet <price sheet.xlsx> --date 2026-12-28
"""
import argparse, json, pathlib, re, subprocess, sys
import openpyxl

ROOT = pathlib.Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser()
ap.add_argument('--sheet', required=True)
ap.add_argument('--date', required=True, help='reading date of the sheet, YYYY-MM-DD')
args = ap.parse_args()

NODE = r"""
process.env.AETERNUS_SITE_MODE='production';
const d=v=>String(v||'').replace(/[^0-9X]/g,'');const out=[];
for(const b of require('./src/_data/catalogue').books)for(const f of b.formats)out.push({isbn:d(f.isbn),asin:f.asin||String(f.url||'').match(/dp\/([A-Z0-9]{10})/)?.[1]||null,title:b.title,lang:b.language,ebook:/e-?book|kindle/i.test(f.name),live:!b.pending});
for(const b of require('./catalog/index.cjs').englishBooks)for(const f of b.retailer_formats||[])out.push({isbn:d(f.isbn),asin:f.buy?.asin||String(f.links?.[0]?.url||'').match(/dp\/([A-Z0-9]{10})/)?.[1]||null,title:b.title,lang:'en',ebook:/e-?book|kindle/i.test(f.label),live:b.availability==='AVAILABLE'});
console.log(JSON.stringify(out));
"""
formats = json.loads(subprocess.run(['node', '-e', NODE], cwd=ROOT, capture_output=True, check=True).stdout.decode('utf-8'))
known = {f['isbn'] for f in formats if f['isbn']}
# The Spanish edition has one page of its own and stands in neither catalogue.
known |= {re.sub(r'[^0-9X]', '', i) for i in re.findall(r'isbn: "([^"]+)"', (ROOT / 'international/es-bernal-diaz.njk').read_text(encoding='utf-8'))}

book = openpyxl.load_workbook(args.sheet, read_only=True)
number = lambda v: round(float(v), 2) if isinstance(v, (int, float)) else None
prices = {}
for sheet, currency in (('Deutschland €', 'EUR'), ('USA $', 'USD')):
    rows = book[sheet].iter_rows(values_only=True)
    col = {name: i for i, name in enumerate(next(rows))}
    for row in rows:
        isbn = re.sub(r'[^0-9X]', '', str(row[col['ISBN']] or ''))
        value = number(row[col['heute Amazon']]) or number(row[col['heute Ingram']])
        if isbn in known and value:
            prices.setdefault(isbn, {})[currency] = value

# E-books carry no ISBN in the sheet, only the retailer title. They are matched by the complete
# website title at the start of it, and only when exactly one edition fits.
plain = lambda s: re.sub(r'[^a-z0-9]+', ' ', re.sub(r'\((?:Übersetzt|Translated|Annotated|Illustrated|Illustriert|Kommentiert)\)', '', s or '').lower().translate(str.maketrans('äöüß’', 'aous '))).strip()
rows = book['E-Book'].iter_rows(values_only=True)
col = {name: i for i, name in enumerate(next(rows))}
skipped = []
# Rows whose sheet title is cut off or differs from the website title, assigned by hand to the edition (ISBN or ASIN).
ASSIGNED = {
    'Recollections of the Kabul Campaign (Annotated): 1': ['9783676051279'],
    'Die Schreckensmärchen der Brüder Grimm (Illustrier': ['9783676050326'],
    'Tagebuch der Katastrophe in Afghanistan 1841-1842': ['B0HGNNN9BS'],
    'Woodcraft (Illustrated): The 1884 Classic of Going': ['B0HHXSJLX1'],
    'Six Years with the Texas Rangers (Illustrated): 18': ['B0HJXX6366'],
    'Das Buch des Waldhandwerks und der Indianerweishei': ['B0HJR7X4W2', 'B0HJQNKYB1'],  # both volumes, same price
}
by_key = {k: f for f in formats if f['ebook'] for k in (f['isbn'], f['asin']) if k}
def language(title):
    if re.search(r'\((?:Annotated|Illustrated)\)', title): return 'en'
    return 'de' if re.search(r'\((?:Übersetzt|Illustriert|Kommentiert)\)', title) else None
def store(key, f, row):
    currency, value = ('EUR', number(row[col['DE heute']])) if f['lang'] == 'de' else ('USD', number(row[col['US heute']]))
    if value: prices.setdefault(key, {})[currency] = value
for row in rows:
    if row[0] in ASSIGNED:
        for key in ASSIGNED[row[0]]: store(key, by_key[key], row)
        continue
    name = plain(row[0])
    fit = {}
    for f in formats:
        if f['ebook'] and f['live'] and language(row[0]) in (None, f['lang']) and (name == plain(f['title']) or name.startswith(plain(f['title']) + ' ')):
            fit[f['isbn'] or f['asin']] = f
    fit = {k: f for k, f in fit.items() if k}
    longest = max((len(plain(f['title'])) for f in fit.values()), default=0)
    fit = {k: f for k, f in fit.items() if len(plain(f['title'])) == longest}
    if len(fit) != 1:
        skipped.append(row[0]); continue
    (key, f), = fit.items()
    store(key, f, row)

target = ROOT / 'catalog' / f"list-prices-{args.date.replace('-', '')}.json"
target.write_text(json.dumps({
    'schema': 'AETERNUS_WEBSITE_LIST_PRICES_V1',
    'captured_date': args.date,
    'source': "scripts/export-list-prices.py from the publisher's price sheet; prices charged at Amazon, otherwise at Ingram. EUR: German retail price including VAT. USD: US list price.",
    'prices': {k: prices[k] for k in sorted(prices)}
}, indent=1, ensure_ascii=False) + '\n', encoding='utf-8', newline='\n')
print(f'{target.name}: {len(prices)} editions')
print('e-books without a unique edition on the websites:', *skipped, sep='\n  ')
