// Terra Incognita: cross-series theme world for the adventure novels (DE and EN).
// Texts follow the publisher's guideline of 27.12.2026; every fact is listed in
// editorial/terra-incognita/SOURCES.md. Books with `book` are resolved from the
// catalogue of the site being built; all others are announced as in preparation.
const DE = {
  lang: 'de', url: '/terra-incognita/',
  ui: { start: 'Die Reise beginnen', map: 'Die Karte entfalten', prep: 'In Vorbereitung', credit: 'Alle Szenenbilder dieser Seite wurden für den Verlag neu geschaffen.' },
  hero: {
    title: 'Terra Incognita', line: 'Die Welt war noch voller Geheimnisse.',
    text: 'Jenseits der letzten bekannten Küsten, tief unter den Meeren und weit über den Wolken warteten Reiche, die noch kein Mensch betreten hatte. Einige ihrer Entdecker trugen keine Waffen und keine Kompasse. Sie hielten allein eine Feder in der Hand.',
    alt: 'Drei Reisende auf einer hohen Klippe blicken im Morgenlicht über eine unbekannte Küste'
  },
  ways: { title: 'Sieben Wege ins Unbekannte', lead: 'Wohin zieht es Sie? Über die Wolken, unter die Wogen oder in jene verlorenen Reiche, von denen alte Bücher noch zu erzählen wissen?' },
  gates: [
    { id: 'luft', name: 'In die Lüfte', short: 'Dorthin, wo die Erde unter den Wolken versinkt.',
      alt: 'Ein Ballon über den Wolken, daneben sein Spiegelbild im Nebel',
      text: 'Ein Korb aus Weidengeflecht, ein wenig Seide, ein günstiger Wind. Mehr brauchten drei Reisende nicht, um einen Erdteil zu überqueren, dessen Mitte auf den Karten noch weiß geblieben war.',
      books: [{ book: 'fuenf-wochen-im-ballon', title: 'Fünf Wochen im Ballon', author: 'Jules Verne', year: '1863', text: 'Unter ihnen Afrika, über ihnen nur der Wind. Mit dieser Fahrt begann Verne seine Reise um alle Welten.' }] },
    { id: 'erde', name: 'Unter die Erde', short: 'Hinab in die ältesten Geheimnisse unseres Planeten.',
      alt: 'Zwei Männer vor riesenhaften weißen Pilzen in einer unterirdischen Welt',
      text: 'Ein vergilbtes Pergament, eine Handvoll Runen, ein erloschener Vulkan auf Island. Wer dem Schatten des Berges folgt, findet eine Tür, die niemand mehr geschlossen hat.',
      books: [{ title: 'Reise zum Mittelpunkt der Erde', author: 'Jules Verne', year: '1864', cover: 'mitte-de', text: 'Drei Menschen, ein Seil und ein Meer, über dem nie eine Sonne aufgegangen ist.' }] },
    { id: 'meer', name: 'Auf den Grund der Meere', short: 'Wo im ewigen Dunkel fremde Lichter brennen.',
      alt: 'Eine erleuchtete Kuppel aus Glas auf dem Meeresgrund, umschwärmt von Fischen',
      text: 'Seit jeher verbirgt das Meer seine Geheimnisse vor den Menschen. Melville verfolgte seinen weißen Wal über die Ozeane. Verne ließ die Nautilus in ihre Tiefen hinabgleiten. Und André Laurie entzündete dort unten das Licht einer längst versunkenen Zivilisation.',
      books: [
        { title: 'Moby-Dick', author: 'Herman Melville', year: '1851', cover: 'moby-de', text: 'Ein weißer Wal. Ein unversöhnlicher Kapitän. Und zwischen ihnen die grenzenlose Einsamkeit des Ozeans.' },
        { title: 'Zwanzigtausend Meilen unter dem Meer', author: 'Jules Verne', year: '1869/70', text: 'An Bord der Nautilus öffnet Kapitän Nemo die Tore zu einer Welt, die dem Menschen bis dahin verschlossen geblieben war.' },
        { title: 'Atlantis. Die Stadt aus Kristall', author: 'André Laurie', year: '1895', cover: 'atlantis-de', text: 'Tief unter den Wogen des Atlantiks haben die letzten Erben eines verlorenen Volkes ihr Licht bewahrt.' }] },
    { id: 'reiche', name: 'In verlorene Reiche', short: 'Jenseits der letzten eingezeichneten Grenze.',
      alt: 'Verhüllte steinerne Kolosse auf einem hohen Felsen',
      text: 'Eine alte Karte, mit Blut gezeichnet. Eine Insel ohne Namen. Ein Hochland, das die Zeit vergessen hat. Manche Türen öffnen sich nur dem, der bereit ist, nicht zurückzukehren.',
      books: [
        { book: 'koenig-salomos-schatzkammer', title: 'König Salomos Schatzkammer', author: 'Henry Rider Haggard', year: '1885', text: 'Hinter der Wüste erheben sich zwei Berge. Und hinter den Bergen wartet, was ein König verbarg.' },
        { title: 'Allan Quatermain', author: 'Henry Rider Haggard', year: '1887', cover: 'quatermain-de', text: 'Ein alter Jäger erträgt die Stille seines Hauses nicht mehr und bricht noch einmal auf.' },
        { title: 'Nada die Lilie', author: 'Henry Rider Haggard', year: '1892', cover: 'nada-de', text: 'Ein Lied von Liebe und Untergang aus dem alten Reich der Zulu.' },
        { title: 'Die Schatzinsel', author: 'Robert Louis Stevenson', year: '1883', cover: 'schatzinsel-de', text: 'Eine Seekiste, eine Karte, ein Mann mit einem Bein. Seither riecht jedes Abenteuer nach Salz.' },
        { title: 'Die verlorene Welt', author: 'Arthur Conan Doyle', year: '1912', text: 'Oben auf dem Plateau geht ein Zeitalter weiter, das überall sonst zu Stein geworden ist.' }] },
    { id: 'rund', name: 'Rund um die Welt', short: 'Über Ozeane, Kontinente und ferne Horizonte.',
      alt: 'Reiter jagen in einer verschneiten Ebene neben einem Eisenbahnzug her',
      text: 'Dampfer, Schlitten, Elefant und Eisenbahn: Die Erde war klein genug geworden, um sie zu umrunden, und noch groß genug, um sich auf ihr zu verlieren.',
      books: [
        { title: 'In achtzig Tagen um die Welt', author: 'Jules Verne', year: '1873', cover: 'tage-de', text: 'Ein Mann, eine Wette, eine Uhr. Und die ganze Erde dazwischen.' },
        { title: 'Mit fünf Pfennig um die Welt', author: 'Paul d’Ivoi und Henri Chabrillat', year: '1894', cover: 'pfennig-de', text: 'Ein Vermögen wartet auf den, der mit fast leerer Tasche einmal um die Erde kommt.' }] },
    { id: 'sterne', name: 'Zu den Sternen', short: 'Als der Mond noch ein unerreichbares Königreich war.',
      alt: 'Ein Astronom mit Öllampe unter einem riesigen Fernrohr vor einem gewaltigen Mond',
      text: 'In einsamen Observatorien brannte noch Licht, wenn die Städte längst schliefen. Dort oben hing er, zum Greifen nah. Man musste nur einen Weg finden.',
      books: [
        { title: 'Von der Erde zum Mond', author: 'Jules Verne', year: '1865', text: 'Drei Männer, eine Kanone und ein Ziel, das jede Nacht am Himmel steht.' },
        { title: 'Die Verbannten der Erde', author: 'André Laurie', year: '1888', text: 'Wenn der Mensch nicht zum Mond gelangt, muss der Mond eben zum Menschen kommen.' },
        { title: 'Die Zeitmaschine', status: 'Vorgemerkt', author: 'Herbert George Wells', year: '1895', text: 'Der fernste aller Sterne ist die Zukunft. Einer ist hingefahren.' }] },
    { id: 'london', name: 'In den Nebel von London', short: 'Wo hinter jeder Gaslaterne ein Geheimnis lauert.',
      alt: 'Ein Polizist und ein Mann mit Hut im Licht einer Laterne, nachts vor einem dunklen Haus',
      text: 'Nicht jede unbekannte Küste liegt am Ende der Welt. Manche beginnt an der nächsten Straßenecke, wenn der Nebel steigt und jemand an der Tür läutet.',
      books: [{ title: 'Eine Studie in Scharlachrot', author: 'Arthur Conan Doyle', year: '1887', cover: 'studie-de', text: 'Ein leeres Haus, ein Toter, ein Wort an der Wand. Und zum ersten Mal: Sherlock Holmes.' }] }
  ],
  threads: { title: 'Ein unsichtbares Geflecht',
    lead: 'Diese Bücher entstanden nicht in Einsamkeit. Ihre Schöpfer lasen einander, schrieben einander, und mancher griff erst zur Feder, weil ihn das Buch eines anderen nicht mehr losließ. Zwischen ihren Werken verlaufen unsichtbare Fäden, denen wir noch heute folgen können.',
    items: [
      ['Die Schatzinsel', 'Haggard las Stevensons Schatzinsel und wollte nun selbst ein solches Buch schreiben. Man erzählt, er habe mit seinem Bruder darum gewettet. Sechs Wochen später war es vollendet, und Stevenson schrieb ihm einen Brief.', 'König Salomos Schatzkammer'],
      ['Robert Louis Stevenson', 'André Laurie übertrug die Schatzinsel ins Französische, für Hetzel, den Verleger Jules Vernes. Und Verne, ein alter Herr in Amiens, sprach noch Jahre später mit Entzücken von diesem Buch.', 'Jules Verne'],
      ['Jules Verne', 'Ein Schuljunge entzifferte sein erstes Französisch unter den Bildern der Verne-Bände. Später schickte er selbst einen Professor in eine verlorene Welt.', 'Arthur Conan Doyle'],
      ['André Laurie', 'Hetzel erwarb Lauries Handschrift, Verne schrieb sie neu. So entstand „Die fünfhundert Millionen der Begum“. Auf dem Titel stand allein der Name Vernes.', 'Jules Verne']] },
  future: { title: 'Als die Zukunft noch ein Traum war', lead: 'Lange bevor die ersten Menschen den Mond betraten und die Maschinen unserer Zeit die Tiefen der Ozeane erreichten, hatten Schriftsteller diese Reiche bereits in ihrer Vorstellung durchmessen.', items: [
    ['1865', 'Verne lässt drei Männer in Florida zum Mond aufbrechen, in einem Geschoss aus einer Kanone. Im Juli 1969 verlassen wieder drei Männer Florida. Sie reisen mit einer Rakete, und sie kommen an.'],
    ['1869', 'Kapitän Nemos Nautilus gleitet durch die Meere, von Elektrizität getrieben. Am 21. Januar 1954 läuft das erste Unterseeboot mit Kernantrieb vom Stapel. Auch dieses Boot heißt Nautilus.'],
    ['1888', 'André Laurie will den Mond nicht besuchen, sondern herabholen, mit einem Berg, der zum Magneten wird. Es ist nie geschehen. Aber wer den Roman gelesen hat, sieht den Mond ein wenig anders an.'],
    ['1895', 'Wells baut eine Maschine, die nicht durch den Raum fährt, sondern durch die Zeit. Auf diese Abreise warten wir noch.']] },
  onward: { title: 'Die Reise ist noch nicht zu Ende', lead: 'Hinter jedem dieser Bücher wartet ein weiteres. Manchmal führt der Weg zurück zu seinem Ursprung, manchmal tiefer in dieselbe Welt — und manchmal dorthin, wo man ihn am wenigsten vermutet hätte.',
    labels: { thread: 'Dem unsichtbaren Faden folgen', stay: 'Im selben Reich verweilen', turn: 'Einen neuen Horizont entdecken' } }
};
const EN = {
  lang: 'en', url: '/collections/terra-incognita/',
  ui: { start: 'Begin the journey', map: 'Unfold the map', prep: 'In preparation', credit: 'All scenes on this page were newly created for AETERNUS and are not period images.' },
  hero: {
    title: 'Terra Incognita', line: 'The world still kept its secrets.',
    text: 'Past the last charted coast, far down beneath the seas and high above the clouds lay realms where no one had ever set foot. Some of those who found them carried neither rifle nor compass. They had only a pen.',
    alt: 'Three travelers on a high cliff look out at dawn over an unknown coast'
  },
  ways: { title: 'Seven Ways into the Unknown', lead: 'Where are you drawn? Above the clouds, beneath the waves, or to those lost realms of which only old books still speak?' },
  gates: [
    { id: 'air', img: 'luft', name: 'Into the Air', short: 'Where the earth sinks away beneath the clouds.',
      alt: 'A balloon above the clouds, its mirror image beside it in the mist',
      text: 'A wicker basket, a few yards of silk, a fair wind. Three travelers asked for nothing more to cross a continent whose heart was still a blank upon the map.',
      books: [{ title: 'Five Weeks in a Balloon', author: 'Jules Verne', year: '1863', cover: 'ballon-en', text: 'Africa below them, and above them only the wind. With this voyage Verne set out for all the others.' }] },
    { id: 'earth', img: 'erde', name: 'Beneath the Earth', short: 'Down among the oldest secrets of our planet.',
      alt: 'Two men before gigantic white mushrooms in a world underground',
      text: 'A yellowed parchment, a handful of runes, a dead volcano in Iceland. Follow the shadow of the mountain, and you will come to a door that no one has troubled to close.',
      books: [{ title: 'Journey to the Centre of the Earth', author: 'Jules Verne', year: '1864', cover: 'mitte-en', text: 'Three men, one rope, and a sea on which no sun has ever risen.' }] },
    { id: 'sea', img: 'meer', name: 'To the Floor of the Sea', short: 'Where strange lights burn in the everlasting dark.',
      alt: 'A lighted dome of glass on the sea floor, with fish swarming round it',
      text: 'The sea has always kept its own counsel. Melville hunted his white whale from ocean to ocean. Verne sent the Nautilus gliding down into the deep. And there, on the very bottom, André Laurie lit the lamps of a civilization long since drowned.',
      books: [
        { title: 'Moby-Dick', author: 'Herman Melville', year: '1851', text: 'A white whale. A captain who will not forgive. And between them the boundless solitude of the ocean.' },
        { title: 'Twenty Thousand Leagues Under the Sea', author: 'Jules Verne', year: '1869–70', text: 'Aboard the Nautilus, Captain Nemo throws open a world that had been closed to mankind since the beginning.' },
        { title: 'The Crystal City Under the Sea', author: 'André Laurie', year: '1895', text: 'Far beneath the Atlantic swell, the last heirs of a vanished people have kept their light burning.' }] },
    { id: 'realms', img: 'reiche', name: 'Into Lost Realms', short: 'Beyond the last frontier anyone had drawn.',
      alt: 'Shrouded colossi of stone upon a high rock',
      text: 'An old map drawn in blood. An island without a name. A tableland that time forgot. Some doors open only to those who are prepared not to return.',
      books: [
        { book: 'en-h-rider-haggard-king-solomons-mines', title: 'King Solomon’s Mines', author: 'Henry Rider Haggard', year: '1885', text: 'Beyond the desert stand two mountains, and beyond the mountains lies what a king once hid.' },
        { book: 'en-h-rider-haggard-allan-quatermain', title: 'Allan Quatermain', author: 'Henry Rider Haggard', year: '1887', text: 'An old hunter can bear the quiet of his house no longer, and sets out once more.' },
        { book: 'en-h-rider-haggard-she', title: 'She', author: 'Henry Rider Haggard', year: '1887', text: 'She has waited two thousand years in the caves of Kôr. She is still waiting.' },
        { book: 'en-h-rider-haggard-nada-the-lily', title: 'Nada the Lily', author: 'Henry Rider Haggard', year: '1892', text: 'A song of love and ruin from the old Zulu kingdom.' },
        { book: 'en-h-rider-haggard-ayesha', title: 'Ayesha', author: 'Henry Rider Haggard', year: '1905', text: 'The flame in the caves was not the end. The road leads on, into the mountains of Asia.' },
        { book: 'en-robert-louis-stevenson-treasure-island-annotated', title: 'Treasure Island', author: 'Robert Louis Stevenson', year: '1883', text: 'A sea chest, a chart, a man with one leg. Adventure has smelled of salt ever since.' },
        { book: 'en-arthur-conan-doyle-the-lost-world', title: 'The Lost World', author: 'Arthur Conan Doyle', year: '1912', text: 'Up on the plateau an age goes on that everywhere else has turned to stone.' }] },
    { id: 'world', img: 'rund', name: 'Around the World', short: 'Over oceans, continents and far horizons.',
      alt: 'Horsemen racing beside a railway train across a snowbound plain',
      text: 'Steamer, sledge, elephant, and railway: the earth had grown small enough to go round, and was still large enough to be lost in.',
      books: [
        { title: 'Around the World in Eighty Days', author: 'Jules Verne', year: '1873', cover: 'tage-en', text: 'One man, one wager, one watch, and the whole earth in between.' },
        { title: 'Round the World on Fivepence', author: 'Paul d’Ivoi and Henri Chabrillat', year: '1894', cover: 'pfennig-en', text: 'A fortune awaits the man who can circle the globe with next to nothing in his pocket.' }] },
    { id: 'stars', img: 'sterne', name: 'To the Stars', short: 'When the moon was still a kingdom out of reach.',
      alt: 'An astronomer with an oil lamp beside a great telescope, before an immense moon',
      text: 'In lonely observatories a light still burned when the cities had long been asleep. There it hung, near enough to touch. One had only to find the way.',
      books: [
        { title: 'From the Earth to the Moon', author: 'Jules Verne', year: '1865', text: 'Three men, one great gun, and a destination that rises every night.' },
        { title: 'Les Exilés de la Terre', author: 'André Laurie', year: '1888', text: 'If man cannot come to the moon, then the moon must be made to come to man.' },
        { title: 'The Time Machine', status: 'Planned', author: 'Herbert George Wells', year: '1895', text: 'The farthest of all the stars is the future. One man has been there.' }] },
    { id: 'london', name: 'Into the London Fog', short: 'Where a secret waits behind every gas lamp.',
      alt: 'A constable and a man in a hat by lantern light, at night before a dark house',
      text: 'Not every unknown shore lies at the end of the earth. Some begin at the next street corner, when the fog comes up and someone rings the bell.',
      books: [{ title: 'A Study in Scarlet', author: 'Arthur Conan Doyle', year: '1887', cover: 'studie-en', text: 'An empty house, a dead man, a word upon the wall. And, for the first time, Sherlock Holmes.' }] }
  ],
  threads: { title: 'An Invisible Web',
    lead: 'These books were not born in solitude. Their makers read one another and wrote to one another, and more than one took up his pen because another man’s story would not let him rest. Between their works run unseen threads, and we may follow them still.',
    items: [
      ['Treasure Island', 'Haggard read Stevenson’s tale and resolved to write such a book himself. The story goes that he had a wager on it with his brother. Six weeks later it was done, and in time there came a letter from Stevenson.', 'King Solomon’s Mines'],
      ['Robert Louis Stevenson', 'André Laurie turned Treasure Island into French for Hetzel, who was Jules Verne’s own publisher. And Verne, an old man in Amiens, was still speaking of the book with delight ten years on.', 'Jules Verne'],
      ['Jules Verne', 'A schoolboy spelled out his first French beneath the pictures in Verne’s volumes. One day he would send a professor of his own into a lost world.', 'Arthur Conan Doyle'],
      ['André Laurie', 'Hetzel bought Laurie’s manuscript, and Verne wrote it anew. So “The Begum’s Fortune” came into the world, with Verne’s name alone upon the title page.', 'Jules Verne']] },
  future: { title: 'When the Future Was Still a Dream', lead: 'Long before anyone walked upon the moon, and before the engines of our own day went down into the deep, there were writers who had already made the journey in their minds.', items: [
    ['1865', 'Verne sends three men from Florida to the moon in a shell fired from a gun. In July 1969 three men leave Florida once more. They travel by rocket, and they arrive.'],
    ['1869', 'Captain Nemo’s Nautilus glides through the seas, driven by electricity. On January 21, 1954, the first nuclear-powered submarine goes down the slipway. She too is called Nautilus.'],
    ['1888', 'André Laurie would not visit the moon but fetch it down, with a mountain turned into a magnet. It never came to pass. Yet no one who has read him looks at the moon in quite the same way.'],
    ['1895', 'Wells builds a machine that travels not through space but through time. For that departure we are waiting still.']] },
  onward: { title: 'The Journey Is Not Yet Over', lead: 'Behind each of these books another is waiting. Sometimes the path leads back to where it began, sometimes deeper into the same world, and sometimes to the one place you would never have thought to look.',
    labels: { thread: 'Follow the unseen thread', stay: 'Linger in the same realm', turn: 'Discover a new horizon' } }
};

// "Onward" doors on the book pages: per catalogue book three targets
// [gate id, title of the target book, sentence]. Titles must exist in the gates above.
DE.onward.books = {
  'koenig-salomos-schatzkammer': {
    thread: ['reiche', 'Die Schatzinsel', 'Haggard las es, und es ließ ihn nicht mehr los.'],
    stay: ['reiche', 'Die verlorene Welt', 'Ein Hochland, auf dem ein Zeitalter weitergeht, das überall sonst zu Stein geworden ist.'],
    turn: ['rund', 'Mit fünf Pfennig um die Welt', 'Zwei vergessene Franzosen und die ganze Erde, zu durchqueren mit fast leerer Tasche.'] },
  'fuenf-wochen-im-ballon': {
    thread: ['meer', 'Atlantis. Die Stadt aus Kristall', 'Sein Autor schrieb die erste Fassung eines Romans, der unter Vernes Namen erschien.'],
    stay: ['sterne', 'Von der Erde zum Mond', 'Noch höher hinaus, als je ein Ballon gelangte.'],
    turn: ['reiche', 'König Salomos Schatzkammer', 'Dasselbe Afrika, zu Fuß, mit einer alten Karte in der Hand.'] }
};
EN.onward.books = {
  'en-h-rider-haggard-king-solomons-mines': {
    thread: ['realms', 'Treasure Island', 'Haggard read it, and could not rest until he had written one of his own.'],
    stay: ['realms', 'The Lost World', 'A tableland where an age goes on that everywhere else has turned to stone.'],
    turn: ['world', 'Round the World on Fivepence', 'Two forgotten Frenchmen, and the whole earth to be crossed on next to nothing.'] },
  'en-h-rider-haggard-allan-quatermain': {
    thread: ['realms', 'Nada the Lily', 'Umslopogaas was young once. Here is the tale of his youth.'],
    stay: ['realms', 'King Solomon’s Mines', 'Where the old hunter first set out.'],
    turn: ['stars', 'From the Earth to the Moon', 'Another departure from which no one could promise a return.'] },
  'en-h-rider-haggard-nada-the-lily': {
    thread: ['realms', 'Allan Quatermain', 'Umslopogaas, grown old, takes up his axe for the last time.'],
    stay: ['realms', 'She', 'Another of Haggard’s queens, and an older sorrow.'],
    turn: ['sea', 'Moby-Dick', 'Fate again, but this time upon the open sea.'] },
  'en-h-rider-haggard-she': {
    thread: ['realms', 'Ayesha', 'She said that she would come again.'],
    stay: ['realms', 'King Solomon’s Mines', 'The book that first opened the door to the lost realms.'],
    turn: ['sea', 'The Crystal City Under the Sea', 'Another vanished people, another light that never went out.'] },
  'en-h-rider-haggard-ayesha': {
    thread: ['realms', 'She', 'Go back to the caves of Kôr, where it all began.'],
    stay: ['realms', 'The Lost World', 'One more place the maps had failed to mention.'],
    turn: ['world', 'Around the World in Eighty Days', 'Out of the mountains and into the express.'] },
  'en-robert-louis-stevenson-treasure-island-annotated': {
    thread: ['realms', 'King Solomon’s Mines', 'Haggard read this very book and took up his pen. Here is his answer.'],
    stay: ['realms', 'The Lost World', 'Another chart, another shore that ought not to exist.'],
    turn: ['london', 'A Study in Scarlet', 'From the open sea to a locked house in London.'] },
  'en-arthur-conan-doyle-the-lost-world': {
    thread: ['london', 'A Study in Scarlet', 'The same pen, a quarter of a century earlier, in the fog.'],
    stay: ['realms', 'King Solomon’s Mines', 'The older road into the unknown.'],
    turn: ['earth', 'Journey to the Centre of the Earth', 'Creatures of another age are waiting down there as well.'] }
};

// Resolve against the catalogue of the site being built. An unknown book or title
// stops the build, so a door never leads nowhere.
function resolve(world, books, toCard) {
  const byId = new Map(books.map(book => [book.id, book]));
  const gates = world.gates.map(gate => ({ ...gate, img: gate.img || gate.id, books: gate.books.map(entry => {
    if (!entry.book) return { ...entry, cover: entry.cover ? `/assets/images/terra-incognita/cover-${entry.cover}.webp` : null, prep: true };
    const book = byId.get(entry.book);
    if (!book) throw new Error(`[terra-incognita] Unknown book: ${entry.book}`);
    return { ...entry, ...toCard(book) };
  }) }));
  const door = ([gateId, title, text]) => {
    const target = gates.find(gate => gate.id === gateId)?.books.find(book => book.title === title);
    if (!target) throw new Error(`[terra-incognita] Unknown door: ${gateId} / ${title}`);
    return { title, author: target.author, cover: target.cover, prep: target.prep, text, url: target.url || `${world.url}#${gateId}` };
  };
  const onward = {};
  for (const [id, doors] of Object.entries(world.onward.books)) {
    if (!byId.has(id)) throw new Error(`[terra-incognita] Unknown onward book: ${id}`);
    onward[id] = Object.entries(doors).map(([kind, value]) => ({ label: world.onward.labels[kind], ...door(value) }));
  }
  const all = gates.flatMap(gate => gate.books);
  const start = all.find(book => book.book === (world.lang === 'de' ? 'koenig-salomos-schatzkammer' : 'en-h-rider-haggard-king-solomons-mines'));
  return { ...world, gates, onward: { ...world.onward, books: onward, start } };
}
module.exports = { DE, EN, resolve };
