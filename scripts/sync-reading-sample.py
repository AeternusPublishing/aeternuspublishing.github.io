"""Leseprobe der deutschen Website aus der verkauften Ausgabe uebernehmen.

Es gibt nur eine Textquelle: das E-Book, das im Buchregister als LIVE steht. Nach jedem Tausch:
    python scripts/sync-reading-sample.py --epub <E-Book> --fassung <Version laut Buchregister>
Pruefen, ohne zu schreiben (Exit 1 bei Abweichung):
    python scripts/sync-reading-sample.py --epub <E-Book> --check
Die Leseprobe wird nie von Hand bearbeitet; scripts/check-editorial.cjs prueft ihre Pruefsumme.
"""
import argparse, hashlib, html, json, pathlib, re, sys, zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
TARGET = ROOT / 'src/_data/readingSample.json'


def paragraphs(epub, start, count):
    with zipfile.ZipFile(epub) as book:
        for name in sorted(n for n in book.namelist() if n.endswith(('.xhtml', '.html'))):
            page = book.read(name).decode('utf-8')
            found = [' '.join(html.unescape(re.sub(r'<[^>]+>', '', p)).replace('\u00ad', '').split())
                     for p in re.findall(r'<p\b[^>]*>(.*?)</p>', page, re.S)]
            for index, text in enumerate(found):
                if text.startswith(start):
                    return name, found[index:index + count]
    raise SystemExit(f'Anfang der Leseprobe nicht gefunden: {start}')


def main():
    args = argparse.ArgumentParser()
    args.add_argument('--epub', required=True); args.add_argument('--fassung'); args.add_argument('--check', action='store_true')
    args = args.parse_args()
    current = json.loads(TARGET.read_text(encoding='utf-8'))
    source = current['source']
    epub = pathlib.Path(args.epub)
    if not epub.exists():
        raise SystemExit(f'E-Book nicht gefunden: {epub}')
    sha = hashlib.sha256(epub.read_bytes()).hexdigest()
    if source['sha256'] != sha and (args.check or not args.fassung):
        raise SystemExit('Anderes E-Book als hinterlegt. Zu einem neuen gehoert --fassung (Version laut Buchregister).')
    part, text = paragraphs(epub, source['start'], source['count'])
    if args.check:
        if text != current['paragraphs']:
            raise SystemExit('Die Leseprobe weicht von der verkauften Ausgabe ab.')
        print('PASS Leseprobe = verkaufte Ausgabe', source['fassung'])
        return
    source.update(datei=epub.name, sha256=sha, teil=part, fassung=args.fassung or source['fassung'])
    current['paragraphs'] = text
    current['textSha256'] = hashlib.sha256('\n'.join(text).encode('utf-8')).hexdigest()
    TARGET.write_text(json.dumps(current, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('geschrieben', len(text), 'Absaetze aus', part)


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
