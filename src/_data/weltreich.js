// „Das Britische Weltreich“: deutsche Einstiegsseite zur Linie „To Command and to Conquer“.
// Orte, Karte und Bilder kommen aus dem englischen Panorama; jede Sachangabe ist in
// editorial/empire-panorama/SOURCES.md belegt. Hier stehen nur die deutschen Fassungen.
const fs = require('node:fs');
const path = require('node:path');
const empire = require('../../international/_data/empire.js');
const { seriesLines } = require('./editionCollections');
const { books } = require('./catalogue');

const ORTE = {
  'Persia': ['Persien', '1889–1890', 'George Nathaniel Curzon reitet durch das Land zwischen Russland und Indien. Zehn Jahre später regiert er selbst in Kalkutta.'],
  'Kabul': ['Kabul', '1841–1842', 'Lady Florentia Sale führt ihr Tagebuch durch Aufstand, Rückzug und neun Monate Gefangenschaft.', 'tagebuch-der-katastrophe'],
  'Tirah': ['Tirah', '1897–1898', 'Eine große Streitmacht rückt in das Hochland der Afridi ein, das bis dahin kaum ein Europäer gesehen hatte.'],
  'Chitral': ['Chitral', '1895', 'In einem Fort unter dem Hindukusch wird eine kleine Garnison belagert. Zwei Kolonnen eilen ihr zu Hilfe.'],
  'Kumasi': ['Kumasi', '1895–1896', 'Der Feldzug gegen Aschanti endet mit der Gefangennahme König Prempehs I. in seiner eigenen Hauptstadt.', 'der-sturz-prempehs'],
  'Matabeleland': ['Matabeleland', '1896', 'Die Ndebele erheben sich gegen die Herrschaft der British South Africa Company.'],
  'Khartoum and Omdurman': ['Khartum und Omdurman', '1885 und 1898', 'Für Charles George Gordon kommt der Entsatz zu spät. Dreizehn Jahre später kehrt Herbert Kitchener mit einer Armee zurück.'],
  'Kut and Baghdad': ['Kut und Bagdad', '1915–1917', 'Bei Kut muss sich eine ganze Division ergeben. Dann beginnt der lange Vormarsch bis nach Bagdad.'],
  'Gallipoli': ['Gallipoli', '1915', 'Ian Hamilton befehligt die Landung und schreibt Tag für Tag auf, wie ihm der Feldzug entgleitet.'],
  'The North-West Passage': ['Die Nordwestpassage', '1850–1854', 'Robert Le Mesurier McClure segelt von Westen her ins Eis. Seine Männer kommen auf der anderen Seite zu Fuß wieder heraus.'],
  'Ross Island, Antarctica': ['Ross-Insel, Antarktis', '1911–1912', 'Von der Hütte am Kap Evans bricht Captain Robert Falcon Scott zum Südpol auf.'],
  'The Canadian West': ['Der kanadische Westen', 'ab 1874', 'Samuel Benfield Steele reitet mit der North-West Mounted Police nach Westen.'],
  'Australia': ['Australien', '1788 und 1901', 'Aus einer Sträflingssiedlung an der Sydney Cove wird ein Bund von sechs Staaten.'],
  'Mount Everest': ['Mount Everest', '1921–1924', 'Drei Expeditionen ziehen zum Berg. George Herbert Leigh Mallory und Andrew Comyn Irvine kehren nicht zurück.'],
  'Somaliland': ['Somaliland', 'in den 1890er Jahren', 'Ein Offizier der Indischen Armee verbringt seinen Urlaub auf der Fährte des Löwen.'],
};
const LINIEN = {
  'geostrategic-works': ['Wer beherrscht die Wege nach Indien?', 'Indien, Persien und Zentralasien'],
  'indian-operations': ['Vom Rückzug aus Kabul bis auf die Höhen von Tirah.', 'Afghanistan und die Nordwestgrenze'],
  'imperial-campaigns': ['Aschanti, der Sudan, Gallipoli, Bagdad.', 'Afrika und der Nahe Osten'],
  'polar-world': ['Schiffe, Eis und Männer, die bis zur letzten Seite schrieben.', 'Arktis und Antarktis'],
  'the-dominions': ['Junge Nationen unter einer alten Krone.', 'Kanada und Australien'],
  'imperial-expeditions': ['Die höchsten Berge und die letzten weißen Flecken der Karte.', 'Himalaya und Ostafrika'],
};
const EN = 'https://aeternuspublishing.com';

const places = empire.places.map(p => {
  const [name, when, text, german] = ORTE[p.name];
  const book = german && books.find(b => b.id === german);
  if (german && !book) throw new Error(`Weltreich: deutsche Ausgabe fehlt: ${german}`);
  return { name, when, text, book: book ? book.title : p.book, url: book ? book.url : EN + p.url.replace(/^#dominions$/, '').replace(/^$/, '/collections/green-series/to-command-and-to-conquer/the-dominions/'), english: !book };
});
let map = fs.readFileSync(path.join(__dirname, '../../international/_includes/empire-map.svg.njk'), 'utf8')
  .replace('World map of the British Empire in 1921 with fifteen places from our books', 'Weltkarte des Britischen Weltreichs im Jahr 1921 mit fünfzehn Orten aus unseren Büchern');
for (const [en, [de]] of Object.entries(ORTE)) map = map.replaceAll(`. ${en}"`, `. ${de}"`).replaceAll(`<title>${en}</title>`, `<title>${de}</title>`);
const subseries = seriesLines.filter(l => l.line === 'to-command-and-to-conquer').map(l => ({
  ...l, picture: empire.theatres[l.id], text: LINIEN[l.id][0], region: LINIEN[l.id][1], english: l.link.startsWith('http'),
}));
const editions = ['tagebuch-der-katastrophe', 'der-sturz-prempehs', 'scouting-for-boys-uebersetzt'].map(id => books.find(b => b.id === id));
module.exports = { places, map, subseries, editions };
