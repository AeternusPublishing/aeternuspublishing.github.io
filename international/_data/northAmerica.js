// "The North American Theatre": historical panorama of the line page. Sources for every date,
// figure and picture: editorial/north-america-panorama/SOURCES.md. Map places: number on the map.
const book = id => `/books/${id}/`;
module.exports = {
  timeline: [
    ['1607', 'Jamestown', 'The first permanent English settlement in North America takes root in Virginia. Quebec follows a year later.'],
    ['1759', 'Quebec', 'James Wolfe and Louis-Joseph de Montcalm both fall on the Plains of Abraham. Four years later France gives up the mainland.'],
    ['1776', 'Independence', 'Thirteen colonies declare themselves free of the Crown.'],
    ['1781', 'Yorktown', 'Charles Cornwallis surrenders on October 19. The peace of 1783 recognizes the United States.'],
    ['1803', 'Louisiana', 'For fifteen million dollars the republic buys some 828,000 square miles from France.'],
    ['1812', 'War with Britain', 'Two and a half years of war at sea, on the lakes, and along the border with Canada.'],
    ['1830', 'Removal', 'The Indian Removal Act. In 1838 the Cherokee are driven west on the Trail of Tears.'],
    ['1848', 'Mexico', 'By the Treaty of Guadalupe Hidalgo Mexico loses more than half of its territory.'],
    ['1861', 'Fort Sumter', 'On April 12 Confederate guns open fire in Charleston harbor. Eleven states have left the Union.'],
    ['1863', 'Emancipation and Gettysburg', 'The Emancipation Proclamation takes effect on January 1. In July the Confederacy is turned back in Pennsylvania.'],
    ['1865', 'Appomattox', 'Robert Edward Lee surrenders on April 9. Five days later Abraham Lincoln is shot.'],
    ['1867', 'Canada and Alaska', 'Canada becomes a Dominion on July 1. The United States buys Alaska from Russia for 7.2 million dollars.'],
    ['1869', 'The golden spike', 'The rails from east and west meet at Promontory, Utah, on May 10.'],
    ['1876', 'Little Bighorn', 'Lakota and Cheyenne warriors destroy George Armstrong Custer and five companies of the 7th Cavalry on June 25.'],
    ['1890', 'The frontier closes', 'Wounded Knee in December. The census finds that a frontier line can no longer be drawn.'],
    ['1898', 'San Juan Hill', 'A short war with Spain brings Puerto Rico, Guam, and the Philippines. The republic now has colonies of its own.']
  ],
  places: [
    { name: 'Lake George', lon: -73.7, lat: 43.4, d: [40, -46], when: '1757', text: 'Fort William Henry surrenders in August. The next day the column marching out under parole is attacked. James Fenimore Cooper set his novel here.', book: 'The Last of the Mohicans', url: book('en-james-fenimore-cooper-the-last-of-the-mohicans') },
    { name: 'Detroit', lon: -83.05, lat: 42.33, d: [-6, -48], when: '1763', text: 'In May the Odawa leader Pontiac lays siege to Fort Detroit, and the frontier from the lakes to Virginia rises with him.', book: 'The Conspiracy of Pontiac', url: book('en-francis-parkman-the-conspiracy-of-pontiac') },
    { name: 'The Mississippi', lon: -89.4, lat: 29.2, d: [-34, 30], when: '1682', text: 'René-Robert Cavelier de La Salle follows the river to the Gulf and claims its whole basin for France.', book: 'The Discovery of the Great West', url: book('en-francis-parkman-the-discovery-of-the-great-west') },
    { name: 'The Forks of the Delaware', lon: -75.2, lat: 40.8, d: [52, 4], when: '1787', text: 'A sleepwalker, a murder, and a frontier still at war, in the hills of eastern Pennsylvania.', book: 'Edgar Huntly', url: book('en-charles-brockden-brown-edgar-huntly-illustrated') },
    { name: 'The Carolinas', lon: -80.6, lat: 34.25, d: [44, 22], when: '1780–1781', text: 'Banastre Tarleton’s own account of the war in the South, from Charleston to Yorktown. In German.', book: 'Geschichte der Feldzüge von 1780 und 1781', url: 'https://aeternus-verlag.de/buecher/geschichte-der-feldzuege-von-1780-und-1781/' },
    { name: 'Lake Erie', lon: -82.8, lat: 41.65, d: [-52, 10], when: '1813', text: 'Oliver Hazard Perry reports: “We have met the enemy and they are ours.” Theodore Roosevelt told the whole war at sea and on the lakes.', book: 'The Naval War of 1812', url: book('en-theodore-roosevelt-the-naval-war-of-1812') },
    { name: 'Mexico City', lon: -99.13, lat: 19.43, when: '1847', text: 'Winfield Scott lands at Veracruz in March and fights his way up to the capital, which he enters in September.', book: 'Memoirs of Lieutenant-General Scott, Volume II', url: book('en-winfield-scott-memoirs-volume-ii') },
    { name: 'The Oregon Trail', lon: -104.56, lat: 42.2, when: '1846', text: 'Francis Parkman, aged twenty-two, rides west from the Missouri and spends weeks with a band of Lakota.', book: 'The Oregon Trail', url: book('en-francis-parkman-edition-oregon-trail') },
    { name: 'The Shenandoah Valley', lon: -78.3, lat: 39.0, d: [-60, -28], when: '1864', text: 'Philip Henry Sheridan rides from Winchester to Cedar Creek on October 19 and turns a defeat into a victory.', book: 'Personal Memoirs of P. H. Sheridan, Volume II', url: book('en-philip-h-sheridan-personal-memoirs-volume-ii') },
    { name: 'Appomattox', lon: -78.8, lat: 37.38, d: [-58, 18], when: '1865', text: 'Five Forks on April 1, then the chase west. On April 9 Robert Edward Lee surrenders to Ulysses S. Grant.', book: 'Personal Memoirs of P. H. Sheridan, Volume II', url: book('en-philip-h-sheridan-personal-memoirs-volume-ii') },
    { name: 'The Nueces Strip', lon: -98.3, lat: 27.3, d: [26, 26], when: 'the 1870s', text: 'Napoleon Augustus Jennings rides with Leander McNelly’s company in the wild country between the Nueces and the Rio Grande.', book: 'A Texas Ranger', url: book('en-napoleon-augustus-jennings-a-texas-ranger-annotated') },
    { name: 'West Texas', lon: -101.5, lat: 31.2, when: '1875–1881', text: 'James Buchanan Gillett serves six years with the Frontier Battalion, from the Comanche raids to the Mexican border.', book: 'Six Years with the Texas Rangers', url: book('en-james-b-gillett-six-years-with-the-texas-rangers-illustrated') },
    { name: 'Santiago de Cuba', lon: -75.82, lat: 20.02, when: '1898', text: 'On July 1 the Rough Riders storm Kettle Hill, Theodore Roosevelt at their head.', book: 'The Rough Riders', url: book('en-theodore-roosevelt-the-rough-riders-annotated') },
    { name: 'The Alaska coast', lon: -139.5, lat: 59.6, when: '1899', text: 'Edward Henry Harriman takes scientists, painters, the photographer Edward Sheriff Curtis, and John Muir up the coast in a chartered steamer.', book: 'Alaska. The Harriman Alaska Expedition', url: book('en-harriman-alaska-expedition-alaska-1899') },
    { name: 'The Mackenzie and the Yukon', lon: -123.5, lat: 64.5, when: '1906', text: 'Elihu Stewart, Superintendent of Forestry for Canada, goes down the Mackenzie almost to the Arctic Ocean, then over the mountains to the Yukon.', book: 'Down the Mackenzie and Up the Yukon', url: book('en-elihu-stewart-down-the-mackenzie-and-up-the-yukon-in-1906') }
  ],
  people: [
    { img: 'washington', w: 800, h: 896, alt: 'George Washington, painted by Gilbert Stuart in 1803', name: 'George Washington', role: 'Commander-in-Chief 1775–1783 · President 1789–1797', text: 'He held a beaten army together through eight years of war. Then, on December 23, 1783, he handed back his commission.' },
    { src: '/assets/images/portrait-winfield-scott-cover-20261122.webp', w: 561, h: 750, name: 'Winfield Scott', role: 'General-in-Chief 1841–1861', text: 'A soldier of 1812 and the conqueror of Mexico City. In 1861, too old to take the field, he drew the plan to blockade the South.', url: '/authors/winfield-scott/' },
    { img: 'douglass-color', w: 800, h: 1149, name: 'Frederick Douglass', role: 'Escaped from slavery in 1838', text: 'His Narrative of 1845 made him the most famous voice against slavery. In the war he recruited Black soldiers for the 54th Massachusetts; two of his sons were among the first to join.' },
    { img: 'lee-color', w: 800, h: 1184, name: 'Robert Edward Lee', role: 'Commander of the Army of Northern Virginia', text: 'In April 1861 he declined command of the Union armies and went with Virginia. He beat larger armies again and again, until Gettysburg.' },
    { img: 'grant-color', w: 800, h: 899, name: 'Ulysses S. Grant', role: 'General-in-Chief from 1864 · President 1869–1877', text: 'A clerk in his father’s leather store in 1860, the victor of Vicksburg in 1863. At Appomattox he let Lee’s men keep their horses.' },
    { src: '/assets/images/portrait-philip-h-sheridan-20261205.webp', w: 957, h: 1200, name: 'Philip Henry Sheridan', role: 'Commander of the Cavalry Corps, Army of the Potomac', text: 'Small, fierce, and fast. He laid waste the Shenandoah Valley and cut off Lee’s retreat in the last week of the war.', url: '/authors/philip-h-sheridan/' },
    { img: 'sittingbull-color', w: 800, h: 1103, name: 'Sitting Bull', role: 'Tatanka Iyotake, Hunkpapa Lakota leader', text: 'He drew the Lakota and Cheyenne together before the Little Bighorn and never agreed to sell the Black Hills. He was killed during his arrest in 1890.' },
    { img: 'roosevelt-color', w: 690, h: 960, name: 'Theodore Roosevelt', role: 'Colonel of the Rough Riders · President 1901–1909', text: 'He wrote the history of the naval war of 1812 at twenty-three and led a regiment up Kettle Hill at thirty-nine.', url: '/authors/theodore-roosevelt/' }
  ],
  credits: [
    ['Scenes', 'The scenes of Gettysburg, Quebec, Yorktown, the railroad across the prairie, the frigates of 1812, Mexico City, Shiloh, the Shenandoah Valley, the Southern Plains, the Texas Rangers, and the San Juan Heights were newly created for AETERNUS and are not period images.'],
    ['Four Bears, Second Chief of the Mandan', 'George Catlin, 1832. Smithsonian American Art Museum, Washington.'],
    ['George Washington', 'Gilbert Stuart, 1803. Clark Art Institute, Williamstown.'],
    ['Abraham Lincoln', 'Photograph by Alexander Gardner, Washington, November 8, 1863. Newly colored.'],
    ['Frederick Douglass', 'Photograph, circa 1879. Newly colored.'],
    ['Robert Edward Lee', 'Photograph by Julian Vannerson, Richmond, March 1864. Newly colored.'],
    ['Ulysses S. Grant', 'Photograph, City Point, Virginia, August 1864. Library of Congress. Newly colored.'],
    ['Sitting Bull', 'Photograph by David Francis Barry, circa 1883. Newly colored.'],
    ['Philip Henry Sheridan', 'After the portrait used for our editions.'],
    ['Theodore Roosevelt', 'After the portrait by Philip Alexius de László, 1908. Newly colored.'],
    ['Winfield Scott', 'After the portrait used for our editions.'],
    ['Map', 'Drawn for this page. Coastlines and state borders from Natural Earth.']
  ]
};
