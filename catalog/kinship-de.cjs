// Buchempfehlungen auf den deutschen Buchseiten: nach Verwandtschaft, nicht nach Reihenfolge im
// Katalog. Gruende: gleicher Autor oder Zyklus, verwandte Erzaehltradition, historischer Bezug.
// Fehlt ein Buch hier, folgen Titel desselben Autors, dann derselben Reihe. Kennungen werden geprueft.
const KINSHIP = {
  // Nordamerika: Kentucky 1782, die Grenze, der Zug nach Westen
  'der-waldteufel': ['die-eroberung-des-westens-band-i', 'geschichte-der-feldzuege-von-1780-und-1781', 'der-oregon-trail'],
  'die-eroberung-des-westens-band-i': ['die-eroberung-des-westens-band-ii', 'der-waldteufel', 'der-oregon-trail'],
  'die-eroberung-des-westens-band-ii': ['die-eroberung-des-westens-band-iii', 'die-eroberung-des-westens-band-i', 'der-waldteufel'],
  'die-eroberung-des-westens-band-iii': ['die-eroberung-des-westens-band-iv', 'die-eroberung-des-westens-band-ii', 'der-oregon-trail'],
  'die-eroberung-des-westens-band-iv': ['die-eroberung-des-westens-band-i', 'die-eroberung-des-westens-band-iii', 'die-rough-riders'],
  'der-oregon-trail': ['die-eroberung-des-westens-band-i', 'strassen-des-fortschritts-uebersetzt', 'die-arktischen-praerien'],
  // Abenteuer und ferne Laender
  'fuenf-wochen-im-ballon': ['koenig-salomos-schatzkammer', 'mit-fuenf-pfennig-um-die-welt', 'kim'],
  'mit-fuenf-pfennig-um-die-welt': ['fuenf-wochen-im-ballon', 'koenig-salomos-schatzkammer', 'kim'],
  'koenig-salomos-schatzkammer': ['fuenf-wochen-im-ballon', 'mit-fuenf-pfennig-um-die-welt', 'kim'],
  'kim': ['das-dschungelbuch-illustriert', 'tagebuch-der-katastrophe', 'koenig-salomos-schatzkammer'],
  'das-dschungelbuch-illustriert': ['kim', 'wilde-tiere-die-ich-kannte', 'bambi'],
  // Feldzuege und Augenzeugen
  'die-rough-riders': ['die-eroberung-des-westens-band-i', 'die-eroberung-des-westens-band-iv', 'der-sturz-prempehs'],
  'tagebuch-der-katastrophe': ['kim', 'der-sturz-prempehs', 'geschichte-der-feldzuege-von-1780-und-1781'],
  'der-sturz-prempehs': ['scouting-for-boys-uebersetzt', 'tagebuch-der-katastrophe', 'die-rough-riders'],
  'scouting-for-boys-uebersetzt': ['der-sturz-prempehs', 'zwei-kleine-wilde', 'das-buch-des-waldhandwerks-und-der-indianerweisheit-band-i'],
  'das-volk-in-waffen': ['lebenserinnerungen', 'geschichte-der-feldzuege-von-1780-und-1781', 'die-annalen-band-i'],
  'geschichte-der-feldzuege-von-1780-und-1781': ['der-waldteufel', 'die-eroberung-des-westens-band-i', 'tagebuch-der-katastrophe'],
  'die-annalen-band-i': ['die-annalen-band-ii', 'der-abenteuerliche-simplicissimus', 'das-volk-in-waffen'],
  'die-annalen-band-ii': ['die-annalen-band-i', 'der-abenteuerliche-simplicissimus', 'das-volk-in-waffen'],
  // Unternehmer
  'mein-leben-und-werk': ['lebenserinnerungen', 'strassen-des-fortschritts-uebersetzt', 'die-rough-riders'],
  'lebenserinnerungen': ['mein-leben-und-werk', 'strassen-des-fortschritts-uebersetzt', 'das-volk-in-waffen'],
  'strassen-des-fortschritts-uebersetzt': ['mein-leben-und-werk', 'lebenserinnerungen', 'der-oregon-trail'],
  // Seton und das Waldhandwerk
  'wilde-tiere-die-ich-kannte': ['leben-der-gejagten', 'tierhelden-portraits-aus-der-wildnis', 'wahb-lebensgeschichte-eines-grizzlybaeren'],
  'leben-der-gejagten': ['wilde-tiere-die-ich-kannte', 'tierhelden-portraits-aus-der-wildnis', 'wahb-lebensgeschichte-eines-grizzlybaeren'],
  'tierhelden-portraits-aus-der-wildnis': ['wilde-tiere-die-ich-kannte', 'leben-der-gejagten', 'monarch'],
  'wahb-lebensgeschichte-eines-grizzlybaeren': ['monarch', 'wilde-tiere-die-ich-kannte', 'leben-der-gejagten'],
  'monarch': ['wahb-lebensgeschichte-eines-grizzlybaeren', 'tierhelden-portraits-aus-der-wildnis', 'das-dschungelbuch-illustriert'],
  'zwei-kleine-wilde': ['rolf-in-der-wildnis', 'das-buch-des-waldhandwerks-und-der-indianerweisheit-band-i', 'scouting-for-boys-uebersetzt'],
  'rolf-in-der-wildnis': ['zwei-kleine-wilde', 'waldhandwerk', 'der-waldteufel'],
  'die-arktischen-praerien': ['der-oregon-trail', 'rolf-in-der-wildnis', 'wilde-tiere-die-ich-kannte'],
  'das-buch-des-waldhandwerks-und-der-indianerweisheit-band-i': ['das-buch-des-waldhandwerks-und-der-indianerweisheit-band-ii', 'waldhandwerk', 'zwei-kleine-wilde'],
  'das-buch-des-waldhandwerks-und-der-indianerweisheit-band-ii': ['das-buch-des-waldhandwerks-und-der-indianerweisheit-band-i', 'waldhandwerk', 'scouting-for-boys-uebersetzt'],
  'waldhandwerk': ['das-buch-des-waldhandwerks-und-der-indianerweisheit-band-i', 'das-buch-des-waldhandwerks-und-der-indianerweisheit-band-ii', 'rolf-in-der-wildnis'],
  // Kinderklassiker, Maerchen, dunkle Romantik
  'heidi': ['pinocchio', 'bambi', 'die-biene-maja-und-ihre-abenteuer'],
  'bambi': ['bambis-kinder', 'die-biene-maja-und-ihre-abenteuer', 'wilde-tiere-die-ich-kannte'],
  'bambis-kinder': ['bambi', 'die-biene-maja-und-ihre-abenteuer', 'leben-der-gejagten'],
  'die-biene-maja-und-ihre-abenteuer': ['bambi', 'heidi', 'pinocchio'],
  'pinocchio': ['heidi', 'nussknacker-und-mausekoenig', 'die-biene-maja-und-ihre-abenteuer'],
  'nussknacker-und-mausekoenig': ['die-schreckensmaerchen-der-brueder-grimm-band-i', 'der-heimgesuchte', 'pinocchio'],
  'die-schreckensmaerchen-der-brueder-grimm-band-i': ['die-schreckensmaerchen-der-brueder-grimm-band-ii', 'die-slawischen-schreckensmaerchen-band-iii', 'nussknacker-und-mausekoenig'],
  'die-schreckensmaerchen-der-brueder-grimm-band-ii': ['die-slawischen-schreckensmaerchen-band-iii', 'die-schreckensmaerchen-der-brueder-grimm-band-i', 'nussknacker-und-mausekoenig'],
  'die-slawischen-schreckensmaerchen-band-iii': ['die-schreckensmaerchen-der-brueder-grimm-band-i', 'die-schreckensmaerchen-der-brueder-grimm-band-ii', 'nussknacker-und-mausekoenig'],
  'der-heimgesuchte': ['nussknacker-und-mausekoenig', 'der-waldteufel', 'die-schreckensmaerchen-der-brueder-grimm-band-i'],
  // Ritter und Landsknechte
  'the-white-company-band-i': ['the-white-company-band-ii', 'the-white-company-band-iii', 'der-abenteuerliche-simplicissimus'],
  'the-white-company-band-ii': ['the-white-company-band-iii', 'the-white-company-band-i', 'der-abenteuerliche-simplicissimus'],
  'the-white-company-band-iii': ['the-white-company-band-i', 'the-white-company-band-ii', 'der-abenteuerliche-simplicissimus'],
  'der-abenteuerliche-simplicissimus': ['the-white-company-band-i', 'die-schreckensmaerchen-der-brueder-grimm-band-i', 'die-annalen-band-i']
};
function related(books) {
  const byId = new Map(books.map(book => [book.id, book]));
  const check = id => { if (!byId.has(id)) throw new Error(`[kinship-de] Unbekanntes Buch: ${id}`); return id; };
  Object.keys(KINSHIP).forEach(check);
  return Object.fromEntries(books.map(book => {
    const ids = (KINSHIP[book.id] || []).map(check);
    for (const same of ['authorUrl', 'series']) for (const other of books)
      if (ids.length < 3 && other.id !== book.id && other[same] === book[same] && !ids.includes(other.id)) ids.push(other.id);
    if (ids.includes(book.id) || new Set(ids).size !== ids.length) throw new Error(`[kinship-de] Doppelung: ${book.id}`);
    return [book.id, ids];
  }));
}
// Jedes neue Buch braucht einen eigenen Eintrag (docs/REDAKTION_WEBSITE.md); geprueft in scripts/check-editorial.cjs.
module.exports = { related, KINSHIP };
