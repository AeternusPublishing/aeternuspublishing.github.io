const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '../editorial/author-worlds/authors');
const profiles = fs.readdirSync(root).filter(f => f.endsWith('.json')).map(f => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8')));
const index = new Map(profiles.map(p => [p.slug, p]));
const labels = {
  de: {context:'Leben und Werk',about:'Historischer Überblick',origin:'Herkunft und frühe Jahre',career:'Lebensweg',literature:'Das literarische Werk',legacy:'Das Vermächtnis',timeline:'Stationen des Lebens',honours:'Auszeichnungen und Würden',moreHonours:'Weitere Ehrungen',places:'Historische Schauplätze',connections:'Verbundene Autoren',sources:'Historische Quellen und weiterführende Literatur',gallery:'Historische Bilder und Dokumente',read:'Mehr zu Leben und Werk',works:'Zu den Ausgaben',order:'Orden',decoration:'Auszeichnung',prize:'Preis',title:'Würde',academic:'Akademische Ehrung',otherLanguage:'englische Autorenseite'},
  en: {context:'Life and work',about:'A life in context',origin:'Origins and early years',career:'The course of a life',literature:'The literary work',legacy:'The legacy',timeline:'A life in dates',honours:'Honors and distinctions',moreHonours:'Further distinctions',places:'Historical places',connections:'Connected authors',sources:'Historical sources and further reading',gallery:'Historical images and documents',read:'Explore the life and work',works:'Return to the editions',order:'Order',decoration:'Decoration',prize:'Prize',title:'Title',academic:'Academic honor',otherLanguage:'English author page'}
};
// Timeline dates are shared by both sites; the English site prints them in American order.
const MONTH = 'January|February|March|April|May|June|July|August|September|October|November|December';
const usDate = text => text.replace(new RegExp(`\\b(\\d{1,2}(?:[–-]\\d{1,2})?) (${MONTH})(?: (\\d{4}))?\\b`, 'g'), (_, day, month, year) => `${month} ${day}${year ? `, ${year}` : ''}`);
// The German site prints the same dates in German order with German month names.
const MONTHS_DE = { January: 'Januar', February: 'Februar', March: 'März', April: 'April', May: 'Mai', June: 'Juni', July: 'Juli', August: 'August', September: 'September', October: 'Oktober', November: 'November', December: 'Dezember' };
const deDate = text => text
  .replace(new RegExp(`\\b(${MONTH}) (\\d{1,2}), (\\d{4})\\b`, 'g'), (_, month, day, year) => `${day}. ${MONTHS_DE[month]} ${year}`)
  .replace(new RegExp(`\\b(\\d{1,2})[–-](\\d{1,2}) (${MONTH})\\b`, 'g'), (_, from, to, month) => `${from}. bis ${to}. ${MONTHS_DE[month]}`)
  .replace(new RegExp(`\\b(\\d{1,2}) (${MONTH})\\b`, 'g'), (_, day, month) => `${day}. ${MONTHS_DE[month]}`)
  .replace(new RegExp(`\\b(${MONTH})\\b`, 'g'), month => MONTHS_DE[month])
  .replace(/^after (?=\d)/, 'nach ').replace(/^before (?=\d)/, 'vor ');
function portraitFor(slugOrRoute, lang) {
  const slug = slugOrRoute?.match(/^\/autoren\/([^/]+)\/$/)?.[1] ?? slugOrRoute;
  const profile = index.get(slug);
  const image = profile?.image;
  if (!image || !['verified', 'publisher-approved'].includes(image.status)) return null;
  return {
    file: image.webDerivatives?.[lang]?.file || image.file,
    name: image.personName || profile.name,
    caption: image.caption[lang] || image.caption.en || image.caption.de,
    source: image.sourceUrl || image.provenance?.match(/^https?:\/\/\S+/)?.[0] || null,
  };
}
function get(slug,lang) {
  const p=index.get(slug);
  if(['de','en'].includes(lang)&&!p?.locales[lang]) throw new Error(`Missing editorial author profile: ${slug}/${lang}. New authors and languages require an explicit editorial brief.`);
  if(!p?.locales[lang]) return null;
  const connections=(p.connections||[]).map(c=>{
    const target=index.get(c.slug);
    if(!target) throw new Error(`Unknown author connection: ${p.slug} → ${c.slug}`);
    const targetLang=target.scope[lang]?lang:'en';
    return {...c,name:target.name,text:c[lang]||c.en,url:targetLang==='de'?`https://aeternus-verlag.de/autoren/${c.slug}/`:`https://aeternuspublishing.com/authors/${c.slug}/`,languageNote:targetLang!==lang?labels[lang].otherLanguage:null};
  });
  const localSource = source => source[`title_${lang}`] ? {...source, title: source[`title_${lang}`]} : source;
  const sources = new Map(p.sources.map(source => [source.id, localSource(source)]));
  return {...p,...p.locales[lang],dates:p.localDates?.[lang]||p.dates,lang,labels:labels[lang],rankLine:p.rank?.[lang],portrait:portraitFor(slug,lang),
    // A source may be limited to one site ("languages"); claim checks always see the full list.
    sources:p.sources.filter(source => !source.languages || source.languages.includes(lang)).map(localSource),
    timeline:(p.timeline||[]).filter(row=>row[lang==='de'?2:1]).map(row=>({date:lang==='en'?usDate(row[0]):lang==='de'?deDate(row[0]):row[0],text:row[lang==='de'?2:1]})),
    places:(p.places||[]).filter(item=>item[lang]).map(item=>({title:item[lang][0],text:item[lang][1]})),connections,
    honours:(p.honours||[]).map(h=>({...h,name:h.localName?.[lang]||h.name,year:h.localYear?.[lang]||h.year,categoryLabel:labels[lang][h.category],note:h.note?.[lang],references:h.sources.map(id=>sources.get(id)).filter(Boolean)})),
    gallery:(p.gallery||[]).filter(g=>g.caption[lang]).map(g=>({...g,caption:g.caption[lang]}))};
}
function englishBooks(slug,absolute=false){const wilderness=require('./wilderness.cjs');return require('./index.cjs').englishBooks.filter(b=>b.author===slug&&(!wilderness.commissioned.includes(slug)||wilderness.live(b))).map(b=>({...b,url:absolute?'https://aeternuspublishing.com'+b.url:b.url}));}
function furtherEditions(slug){const catalog=require('./index.cjs');return require('./wilderness.cjs').further(slug,catalog.englishBooks,catalog.german.books);}
function profileSchema(world,origin,route){return {'@context':'https://schema.org','@type':'ProfilePage',name:world.name,inLanguage:world.lang,url:origin+route,mainEntity:{'@type':'Person',name:world.name,description:world.intro}};}
// Short description on the author page: whole sentences only, never cut inside a word or sentence.
const teaser = (value, limit = 260) => {
  const text = String(value || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  if (text.length <= limit) return text;
  const ends = [...text.matchAll(/(?<!\b\p{Lu}|\b\d{1,2}|\bSt|\bDr)[.!?][“”"]?(?= \p{Lu}| [„“])/gu)].map(m => m.index + m[0].length);
  const end = ends.filter(i => i <= limit).pop() || ends[0];
  return end ? text.slice(0, end) : text;
};
function plugin(config){config.addFilter('teaser',teaser);config.addFilter('authorWorld',get);config.addFilter('authorPortrait',portraitFor);config.addFilter('worldEnglishBooks',englishBooks);config.addFilter('authorWorldSchema',profileSchema);config.addFilter('wildernessFurtherEditions',furtherEditions);}
module.exports={profiles,get,plugin};
