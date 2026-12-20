// "To Command and to Conquer": historical panorama of the British Empire (line page) and the
// pictures that introduce each Green subseries. Sources for every date, figure and picture:
// editorial/empire-panorama/SOURCES.md. Map places: work order = number on the map.
const book = id => `/books/${id}/`;
module.exports = {
  timeline: [
    ['1600', 'The Company', 'Queen Elizabeth I grants a charter to the merchants of the East India Company.'],
    ['1607', 'Jamestown', 'The first permanent English settlement in North America takes root in Virginia.'],
    ['1757', 'Plassey', 'Robert Clive defeats the Nawab of Bengal. A trading company begins to rule.'],
    ['1783', 'America lost', 'Thirteen colonies leave the Empire as the United States. Its centre shifts towards Asia.'],
    ['1788', 'Sydney Cove', 'Captain Arthur Phillip lands the First Fleet and founds New South Wales.'],
    ['1834', 'Slavery abolished', 'From 1 August slavery is unlawful in the British colonies. Forced “apprenticeship” drags on until 1838.'],
    ['1842', 'Kabul', 'An army retreats into the winter passes of Afghanistan and is destroyed.'],
    ['1877', 'Empress of India', 'Queen Victoria takes the title. India has been under the Crown since 1858.'],
    ['1901', 'Australia', 'Six colonies become one Commonwealth on the first day of the new century.'],
    ['1914', 'World war', 'India and the Dominions send well over two million men.'],
    ['1920', 'The widest map', 'The Empire covers about a quarter of the land surface of the earth.'],
    ['1931', 'Westminster', 'A statute recognises the Dominions as equal in law to the mother country.'],
    ['1947', 'India', 'India and Pakistan become independent at midnight, 14 to 15 August.'],
    ['1997', 'Hong Kong', 'The flag comes down over the last great colony on 1 July.']
  ],
  places: [
    { name: 'Persia', lon: 51.4, lat: 35.7, d: [-30, -40], when: '1889–1890', text: 'George Nathaniel Curzon rides through the country that lies between Russia and India, ten years before he rules India himself.', book: 'Persia and the Persian Question', url: book('en-george-nathaniel-curzon-persia-and-the-persian-question-volume-i') },
    { name: 'Kabul', lon: 69.2, lat: 34.5, d: [-30, -62], when: '1841–1842', text: 'Lady Florentia Sale keeps her journal through the rising, the retreat and nine months of captivity.', book: 'A Journal of the Disasters in Affghanistan', url: book('en-lady-florentia-sale-a-journal-of-the-disasters-in-affghanistan') },
    { name: 'Tirah', lon: 70.8, lat: 33.8, d: [-34, 52], when: '1897–1898', text: 'A large field force marches into the Afridi highlands, which few Europeans had seen.', book: 'The Campaign in Tirah, 1897–1898', url: book('en-henry-doveton-hutchinson-the-campaign-in-tirah') },
    { name: 'Chitral', lon: 71.8, lat: 35.9, d: [22, -72], when: '1895', text: 'A small garrison is besieged in a fort below the Hindu Kush. Two columns race to reach it.', book: 'The Relief of Chitral', url: book('en-younghusband-the-relief-of-chitral') },
    { name: 'Kumasi', lon: -1.6, lat: 6.7, when: '1895–1896', text: 'The Ashanti expedition ends with the arrest of King Prempeh I in his own capital.', book: 'The Downfall of Prempeh', url: book('en-robert-baden-powell-the-downfall-of-prempeh') },
    { name: 'Matabeleland', lon: 28.6, lat: -20.2, when: '1896', text: 'The Ndebele rise against the rule of the British South Africa Company.', book: 'The Matabele Campaign, 1896', url: book('en-robert-baden-powell-the-matabele-campaign-1896') },
    { name: 'Khartoum and Omdurman', lon: 32.5, lat: 15.6, when: '1885 and 1898', text: 'The relief comes too late for Charles George Gordon. Thirteen years later Herbert Kitchener returns with an army.', book: 'With Kitchener to Khartum', url: book('en-george-warrington-steevens-with-kitchener-to-khartum-annotated') },
    { name: 'Kut and Baghdad', lon: 44.4, lat: 33.3, d: [-14, 44], when: '1915–1917', text: 'Defeat and surrender at Kut, then the long advance that takes Baghdad.', book: 'My Campaign in Mesopotamia', url: book('en-charles-vere-ferrers-townshend-my-campaign-in-mesopotamia-annotated') },
    { name: 'Gallipoli', lon: 26.3, lat: 40.3, d: [-10, -34], when: '1915', text: 'Ian Hamilton commands the landings and writes down, day by day, how the campaign slips away.', book: 'Gallipoli Diary', url: book('en-ian-hamilton-gallipoli-diary-volume-i') },
    { name: 'The North-West Passage', lon: -115, lat: 73.5, when: '1850–1854', text: 'Robert Le Mesurier McClure enters the ice from the west. His men walk out on the other side.', book: 'The Discovery of the North-West Passage', url: book('en-robert-mcclure-the-discovery-of-the-north-west-passage') },
    { name: 'Ross Island, Antarctica', lon: 166.7, lat: -77.6, when: '1911–1912', text: 'From the hut at Cape Evans Captain Robert Falcon Scott sets out for the South Pole.', book: 'Scott’s Last Expedition', url: book('en-robert-falcon-scott-scotts-last-expedition-volume-i') },
    { name: 'The Canadian West', lon: -113.4, lat: 49.7, when: 'from 1874', text: 'Samuel Benfield Steele rides west with the North-West Mounted Police.', book: 'Forty Years in Canada', url: book('en-samuel-benfield-steele-forty-years-in-canada') },
    { name: 'Australia', lon: 134, lat: -25, when: '1788 and 1901', text: 'From a convict settlement at Sydney Cove to a Commonwealth of six states.', book: 'The Dominions', url: '#dominions' },
    { name: 'Mount Everest', lon: 86.9, lat: 28, d: [46, -42], when: '1921–1924', text: 'Three expeditions go to the mountain. George Herbert Leigh Mallory and Andrew Comyn Irvine do not come back.', book: 'The Epic of Mount Everest', url: book('en-francis-younghusband-the-epic-of-mount-everest-illustrated') },
    { name: 'Somaliland', lon: 45, lat: 10, d: [36, 16], when: 'the 1890s', text: 'An officer of the Indian Army spends his leave on the track of the lion.', book: 'Lion-Hunting in Somali-land', url: book('en-melliss-lion-hunting-in-somali-land-annotated') }
  ],
  flags: [
    { id: 'ca', name: 'Canada', when: '1867', text: 'The first Dominion. Four provinces at the start, a continent soon after.', note: 'Red Ensign in the early form with four provinces' },
    { id: 'nz', name: 'New Zealand', when: '1907', text: 'A Dominion by its own wish, after declining to join Australia.', note: 'Flag adopted in 1902' },
    { id: 'nf', name: 'Newfoundland', when: '1907', text: 'The island on the fishing banks went its own way and joined Canada only in 1949.', note: 'Red Ensign of Newfoundland' },
    { id: 'za', name: 'South Africa', when: '1910', text: 'A Union made eight years after the Boer War. The black majority had next to no voice in it.', note: 'Red Ensign of 1910 to 1912' },
    { id: 'in', name: 'India', when: 'not a Dominion until 1947', text: 'The greatest possession of all sent more men to war than any Dominion and had to wait for a Dominion’s freedom.', note: 'Red Ensign with the Star of India, used for India abroad' }
  ],
  people: [
    { img: 'victoriap-color', w: 800, h: 1132, name: 'Queen Victoria', role: 'Queen 1837–1901 · Empress of India from 1877', text: 'She never saw India. Her name stood on its coins, its courts and its railway stations.' },
    { img: 'phillip', w: 800, h: 983, name: 'Arthur Phillip', role: 'First Governor of New South Wales', text: 'He brought eleven ships to the far side of the world and had to keep a hungry settlement alive.' },
    { img: 'duleep', w: 580, h: 725, name: 'Maharaja Duleep Singh', role: 'Last Sikh ruler of the Punjab', text: 'He was ten when the British took his kingdom in 1849, and with it the Koh-i-Noor. Five years later Queen Victoria had him painted.' },
    { img: 'curzon-color', w: 800, h: 1047, name: 'George Nathaniel Curzon', role: 'Viceroy of India 1899–1905', text: 'Traveller, scholar, ruler. He knew Asia better than any Viceroy before him, and fell in a quarrel with his own Commander-in-Chief.', url: '/authors/george-nathaniel-curzon/' },
    { img: 'robertsp-color', w: 800, h: 960, name: 'Frederick Sleigh Roberts', role: 'Commander-in-Chief in India 1885–1893', text: 'His march from Kabul to Kandahar covered 280 miles in 20 days. The soldiers called him “Bobs”.', url: '/authors/frederick-sleigh-roberts/' },
    { img: 'rhodes-color', w: 800, h: 1073, name: 'Cecil John Rhodes', role: 'Prime Minister of the Cape Colony 1890–1896', text: 'Diamonds, gold and a private company with an army. Two territories were named after him, and neither kept the name.' },
    { img: 'cetshwayo-color', w: 800, h: 1034, name: 'Cetshwayo kaMpande', role: 'King of the Zulu', text: 'His army destroyed a British camp at Isandlwana in January 1879. Seven months later he was a prisoner; in 1882 he came to London and met the Queen.' },
    { img: 'prempeh', w: 400, h: 500, name: 'Prempeh I', role: 'King of Ashanti', text: 'Arrested in 1896 and exiled to the Seychelles, here with his attendants. He came home in 1924.' }
  ],
  // One picture for each Green subseries.
  theatres: {
    'geostrategic-works': { img: 'samarkand', w: 960, h: 691, alt: 'The Registan square in Samarkand, painted by Vasily Vasilyevich Vereshchagin', line: 'Who holds the roads to India?' },
    'indian-operations': { img: 'remnants', w: 960, h: 548, alt: 'William Brydon reaches Jalalabad on an exhausted horse, painted by Elizabeth Thompson, Lady Butler', line: 'From the retreat from Kabul to the heights of Tirah.' },
    'imperial-campaigns': { img: 'omdurman', s: 800, w: 800, h: 469, alt: 'Charge of the 21st Lancers at Omdurman, painted by Edward Matthew Hale', line: 'Ashanti, the Sudan, Gallipoli, Baghdad.' },
    'polar-world': { img: 'terranova-color', w: 960, h: 686, alt: 'The Terra Nova in the Antarctic, photographed by Herbert George Ponting', line: 'Ships, ice and men who wrote to the last page.' },
    'the-dominions': { img: 'sydney', w: 960, h: 699, alt: 'The founding of Australia at Sydney Cove, painted by Algernon Talmage', line: 'New nations under an old crown.' },
    'imperial-expeditions': { img: 'lear', w: 960, h: 586, alt: 'Kangchenjunga seen from Darjeeling, painted by Edward Lear', line: 'The highest mountains and the last blank spaces.' },
    'civil-war': { img: 'sheridan', w: 960, h: 672, alt: 'Philip Henry Sheridan rides along the line at Cedar Creek, after Thure de Thulstrup', line: 'A nation at war with itself, told by its commanders.' },
    'wars-for-the-continent': { img: 'constitution', w: 960, h: 741, alt: 'The frigates Constitution and Guerriere in action, painted by Thomas Birch', line: 'From the Revolution to San Juan Hill.' },
    'frontier-and-rangers': { img: 'timber', w: 960, h: 544, alt: 'A Dash for the Timber, painted by Frederic Sackrider Remington', line: 'Hard riding on the Texas border.' },
    'the-far-north': { img: 'muir-color', w: 960, h: 807, alt: 'Muir Glacier in Alaska, photographed by Edward Sheriff Curtis in 1899', line: 'Alaska and the Arctic, before the roads.' }
  },
  credits: [
    ['The Defence of Rorke’s Drift', 'Alphonse-Marie-Adolphe de Neuville, 1880. Art Gallery of New South Wales, Sydney.'],
    ['A Fleet of East Indiamen at Sea', 'Nicholas Pocock, 1803. National Maritime Museum, Greenwich.'],
    ['Robert Clive and Mir Jafar after the Battle of Plassey', 'Francis Hayman, circa 1760. National Portrait Gallery, London.'],
    ['The State Entry into Delhi, 1903', 'Roderick Dempster MacKenzie, 1907. Bristol Museum and Art Gallery.'],
    ['Description of a Slave Ship', 'Printed by James Phillips, London, 1789.'],
    ['The Remnants of an Army', 'Elizabeth Thompson, Lady Butler, 1879. Tate, London.'],
    ['The Charge of the 21st Lancers at Omdurman', 'Edward Matthew Hale, 1899. National Army Museum, London.'],
    ['Anzac, the Landing 1915', 'George Washington Lambert, 1920 to 1922. Australian War Memorial, Canberra.'],
    ['The Opening of the First Parliament of the Commonwealth of Australia', 'Tom Roberts, 1903. Royal Collection, on loan to the Parliament of Australia.'],
    ['The Founding of Australia', 'Algernon Talmage, 1937. State Library of New South Wales, Sydney.'],
    ['Arthur Phillip', 'Francis Wheatley, 1786. State Library of New South Wales, Sydney.'],
    ['The Terra Nova', 'Herbert George Ponting, circa 1911. Newly coloured.'],
    ['Muir Glacier', 'Edward Sheriff Curtis, 1899. Newly coloured.'],
    ['The Registan in Samarkand', 'Vasily Vasilyevich Vereshchagin, 1869 to 1870. State Tretyakov Gallery, Moscow.'],
    ['Kinchinjunga', 'Edward Lear, 1877.'],
    ['George Nathaniel Curzon and Frederick Sleigh Roberts', 'Library of Congress, Washington. Newly coloured.'],
    ['Queen Victoria, Cetshwayo kaMpande and Cecil John Rhodes', 'Photographs by Alexander Bassano, London. Newly coloured.'],
    ['Maharaja Duleep Singh', 'Franz Xaver Winterhalter, 1854. Royal Collection, Osborne House.'],
    ['Winston Leonard Spencer Churchill and Jawaharlal Nehru', 'Photographs of 1895 and 1947. Newly coloured.'],
    ['Prempeh I', 'Coloured picture postcard, circa 1900.'],
    ['World map', 'Drawn for this page. Coastlines from Natural Earth.']
  ]
};
