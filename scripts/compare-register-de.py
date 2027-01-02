"""Compare the German catalogue with the local Buchregister (read-only).

Reports list prices, ISBNs and availability that differ, and German editions in the
register that have no book page. Register paperback and hardcover prices from KDP may be
net prices; a net price times 1.07 that equals the site price is not reported. Price changes made in
the retailer accounts never reach the register: the amounts shown on the sites come from
catalog/list-prices-<date>.json (scripts/export-list-prices.py), so a price difference reported here
points to a missing register entry, not to a wrong page.
Usage: python scripts/compare-register-de.py
"""
import os,subprocess
import json,re,collections,sys
sys.stdout.reconfigure(encoding='utf8')
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
dg=lambda v:re.sub(r'[^0-9X]','',str(v or ''))
ev=collections.defaultdict(list)
for l in open('C:/AETERNUS/00_BUCHREGISTER/BUCHREGISTER.ndjson',encoding='utf8'):
    if not l.strip(): continue
    e=json.loads(l)
    if e.get('isbn') and e.get('sprache')=='de': ev[dg(e['isbn'])].append(e)
for v in ev.values(): v.sort(key=lambda e:str(e.get('utc')))
B=json.loads(subprocess.run(['node','-e','process.stdout.write(JSON.stringify(require("./src/_data/catalogue.js").books))'],cwd=ROOT,capture_output=True,encoding='utf8',check=True).stdout);site={}
num=lambda s:(re.search(r'(\d+)[.,](\d\d)',str(s or '')) or None)
pr=lambda s:(num(s).group(1)+'.'+num(s).group(2)) if num(s) else None
for b in B:
    for f in b['formats']:
        i=dg(f.get('isbn'))
        if len(i)==13: site[i]=b
        L=ev.get(i,[]);h=[e for e in L if e['status'] in('LIVE','EINGEREICHT')]
        p=[e for e in h if 'EUR' in str(e.get('preis'))]
        out=[]
        reg=pr(p[-1]['preis']) if p else None
        if reg and pr(f.get('price')) and abs(float(reg)-float(pr(f['price'])))>.011 and abs(float(reg)*1.07-float(pr(f['price'])))>.011: out.append(f"Preis Seite {f['price']} | Register {[(e['plattform'],e['status'],e['preis'],e['utc'][:10]) for e in p[-3:]]}")
        if i and not L: out.append('ISBN nicht im Register')
        live=any(e['status']=='LIVE' for e in L); off=L and L[-1]['status'] in('ZURUECKGEZOGEN','BLOCKIERT')
        if live and not off and b['status']!='Im Programm': out.append('LIVE im Register, Seite: '+b['status'])
        if off: out.append('Register zuletzt '+L[-1]['status'])
        if L and not live and b['status']=='Im Programm': out.append('nie LIVE: '+L[-1]['status']+' '+L[-1]['utc'][:10])
        if out: print(b['id'],f['name'],i,*out,sep=' | ')
print('== DE im Register, nicht auf Seite')
m=collections.defaultdict(list)
for i,L in ev.items():
    if i not in site: m[L[-1]['werk_id']].append((L[-1]['plattform'],i,L[-1]['status'],'LIVE' if any(e['status']=='LIVE' for e in L) else '',L[-1]['titel'],L[-1]['manifestation'],L[-1]['utc'][:10]))
for w,x in sorted(m.items()):
    if any(y[2] in('LIVE','EINGEREICHT','HOCHGELADEN','FREIGEGEBEN') or y[3] for y in x):
        print(w);[print('    ',*y,sep=' | ') for y in x]
