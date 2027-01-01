// English author landing pages. One record per author; src/en/authors.njk paginates
// over this array and emits /en/authors/<slug>/.
//
// Provenance: the Seton and Bird copy is the English text that previously lived on the
// external draft site and was reached through the ?lang=en iframe. Pulling those pages
// in-house broke that route, so the same copy now lives here. Ford, Sale, and
// Baden-Powell are new and mirror their German pages.
//
// books: [] means nothing is in print yet — the page then shows the preview banner and
// no retailer button.

module.exports = [
  {
    slug: "ernest-thompson-seton",
    name: "Ernest Thompson Seton",
    monogram: "ETS",
    dates: "1860&ndash;1946",
    seriesClass: "",
    preview: false,
    portrait: { file: "portrait-seton-clean-20260923", alt: "Historical portrait of Ernest Thompson Seton", modern: true },
    schema: { birthDate: "1860-08-14", deathDate: "1946-10-23", description: "Naturalist, animal artist, writer, and pioneer of outdoor education." },
    eyebrow: "Amber &middot; Nature writing &amp; character",
    tagline: "The wild as a school of close attention.",
    intro: "Naturalist, animal artist, and storyteller, Seton joined field observation to an ethic of responsibility and helped shape modern outdoor education.",
    metaDescription: "Ernest Thompson Seton: biography, works, and the AETERNUS editions in the Amber series — Rolf in the Woods, Two Little Savages and The Arctic Prairies in English, with the German translations.",
    bioKicker: "Author &amp; context",
    bioTitle: "Observe,<br>narrate,<br>preserve",
    bioLede: "A writer at the threshold of Victorian natural history, modern ethology, and popular storytelling.",
    blocks: [
      { h: "Life &amp; period", p: ["Born in England in 1860 and raised in Canada, Seton found his earliest field laboratory in the landscapes of Manitoba and Ontario.", "As artist and naturalist, he published richly illustrated animal stories, expedition narratives, and field manuals."] },
      { h: "Philosophy", p: ["Seton treated animals as individuals with memory, strategy, and social bonds. His stories dramatize without abandoning behavioral observation.", "For him, woodcraft meant independence built through attention, practice, and restraint."] },
      { h: "Legacy", p: ["The Woodcraft Indians and his role in the early Scout movement gave Seton's ideas international reach.", "Today his work is read at once as literature, natural history, and testimony from a contradictory era."] }
    ],
    worksKicker: "Selected works",
    worksTitle: "Books that teach you to look",
    worksIntro: "Three illustrated English editions, followed by the German translations of the AETERNUS programme. Select a title for context and its Amazon page.",
    gridClass: "",
    books: [
      {"id": "edition-rolf", "cover": {"img": "cover-rolf-in-the-woods-en"}, "meta": "English edition &middot; Illustrated &middot; 1911", "title": "Rolf in the Woods (Illustrated)", "subtitle": "The adventures of a boy scout with Indian Quonab and little dog Skookum", "status": "Available now", "modal": {"metadata": "AETERNUS · English · 453 print pages · Kindle, paperback & hardcover", "summary": "At sunrise, Quonab climbs the rock above his shelter and sings. Into his life comes Rolf, a boy who needs a home and has much to learn.", "sample": "Rolf’s education in the woods brings practical outdoor learning into an adventure story. This AETERNUS edition presents Seton’s text, newly typeset and illustrated.", "amazon": "#edition-rolf"}, "formats": [{"name": "Kindle", "isbn": "978-3-912883-64-0", "price": "US list price $11.99", "links": [{"label": "United States", "url": "https://www.amazon.com/dp/B0HJ2S6J8Q"}, {"label": "United Kingdom", "url": "https://www.amazon.co.uk/dp/B0HJ2S6J8Q"}, {"label": "Australia", "url": "https://www.amazon.com.au/dp/B0HJ2S6J8Q"}, {"label": "Canada", "url": "https://www.amazon.ca/dp/B0HJ2S6J8Q"}]}, {"name": "Paperback", "isbn": "978-3-912883-63-3", "price": "US list price $19.99", "links": [{"label": "United States", "url": "https://www.amazon.com/dp/3912883637"}, {"label": "United Kingdom", "url": "https://www.amazon.co.uk/dp/3912883637"}, {"label": "Australia", "url": "https://www.amazon.com.au/dp/3912883637"}, {"label": "Canada", "url": "https://www.amazon.ca/dp/3912883637"}]}, {"name": "Hardcover", "isbn": "978-3-912883-68-8", "price": "US list price $29.99", "links": [{"label": "United States", "url": "https://www.amazon.com/dp/3912883688"}, {"label": "United Kingdom", "url": "https://www.amazon.co.uk/dp/3912883688"}, {"label": "Canada", "url": "https://www.amazon.ca/dp/3912883688"}]}]},
      {"id": "edition-two-little-savages", "cover": {"img": "cover-two-little-savages-en"}, "meta": "English edition &middot; Illustrated &middot; 1903", "title": "Two Little Savages (Illustrated)", "subtitle": "Being the adventures of two boys who lived as Indians and what they learned", "status": "Available now", "modal": {"metadata": "AETERNUS · English · 470 print pages · Kindle, paperback & hardcover", "summary": "Yan can spend hours at a taxidermist's window, longing to know the names of the birds. Give him a patch of woods, a friend like Sam, and the old woodsman Caleb, and that hunger becomes a life: a teepee to raise, tracks to read, a bow to make, a camp to keep going.", "sample": "First published in 1903, Two Little Savages turns outdoor instruction into the adventures of boys learning to see and act for themselves. This AETERNUS edition presents Seton’s text, newly typeset and illustrated.", "amazon": "#edition-two-little-savages"}, "formats": [{"name": "Kindle", "isbn": "978-3-912883-62-6", "price": "US list price $11.99", "links": [{"label": "United States", "url": "https://www.amazon.com/dp/B0HJ2PRS9G"}, {"label": "United Kingdom", "url": "https://www.amazon.co.uk/dp/B0HJ2PRS9G"}, {"label": "Australia", "url": "https://www.amazon.com.au/dp/B0HJ2PRS9G"}, {"label": "Canada", "url": "https://www.amazon.ca/dp/B0HJ2PRS9G"}]}, {"name": "Paperback", "isbn": "978-3-912883-61-9", "price": "US list price $19.99", "links": [{"label": "United States", "url": "https://www.amazon.com/dp/3912883610"}, {"label": "United Kingdom", "url": "https://www.amazon.co.uk/dp/3912883610"}, {"label": "Australia", "url": "https://www.amazon.com.au/dp/3912883610"}, {"label": "Canada", "url": "https://www.amazon.ca/dp/3912883610"}]}, {"name": "Hardcover", "isbn": "978-3-912883-67-1", "price": "US list price $29.99", "links": [{"label": "United States", "url": "https://www.amazon.com/dp/391288367X"}, {"label": "United Kingdom", "url": "https://www.amazon.co.uk/dp/391288367X"}, {"label": "Canada", "url": "https://www.amazon.ca/dp/391288367X"}]}]},
      {"id": "edition-arctic-prairies", "cover": {"img": "cover-arctic-prairies-en"}, "meta": "English edition &middot; Northern Canada &middot; 1911", "title": "The Arctic Prairies (Illustrated)", "subtitle": "A canoe journey of 2,000 miles in search of the caribou", "status": "Available now", "modal": {"metadata": "AETERNUS · English · 414 print pages · Kindle, paperback & hardcover", "summary": "Two thousand miles by canoe, with caribou somewhere ahead. In 1907 Ernest Thompson Seton traveled north with the naturalist Edward A. Preble, following waterways toward Great Slave Lake and the country beyond Aylmer Lake.", "sample": "The Arctic Prairies grew from that journey, which joined travel, animal observation, and the mapping of a northern landscape. This AETERNUS edition presents Seton’s text, newly typeset and illustrated.", "amazon": "#edition-arctic-prairies"}, "formats": [{"name": "Kindle", "isbn": "978-3-912883-66-4", "price": "US list price $11.99", "links": [{"label": "United States", "url": "https://www.amazon.com/dp/B0HJ2P7ZD9"}, {"label": "United Kingdom", "url": "https://www.amazon.co.uk/dp/B0HJ2P7ZD9"}, {"label": "Australia", "url": "https://www.amazon.com.au/dp/B0HJ2P7ZD9"}, {"label": "Canada", "url": "https://www.amazon.ca/dp/B0HJ2P7ZD9"}]}, {"name": "Paperback", "isbn": "978-3-912883-65-7", "price": "US list price $19.99", "links": [{"label": "United States", "url": "https://www.amazon.com/dp/3912883653"}, {"label": "United Kingdom", "url": "https://www.amazon.co.uk/dp/3912883653"}, {"label": "Australia", "url": "https://www.amazon.com.au/dp/3912883653"}, {"label": "Canada", "url": "https://www.amazon.ca/dp/3912883653"}]}, {"name": "Hardcover", "isbn": "978-3-912883-69-5", "price": "US list price $29.99", "links": [{"label": "United States", "url": "https://www.amazon.com/dp/3912883696"}, {"label": "United Kingdom", "url": "https://www.amazon.co.uk/dp/3912883696"}, {"label": "Canada", "url": "https://www.amazon.ca/dp/3912883696"}]}]},
      {"id": "edition-wild-animals-de", "cover": {"img": "cover-wilde-tiere"}, "meta": "German edition &middot; 1898", "title": "Wild Animals I Have Known", "subtitle": "Wilde Tiere, die ich kannte &middot; German translation", "status": "German edition", "modal": {"metadata": "Aeternus Verlag · German translation · Hardcover, paperback & Kindle", "summary": "From Lobo the wolf to Silverspot the crow, Seton's landmark collection joins close field observation with dramatic storytelling.", "sample": "This is the German translation, sold on Amazon.de. An English AETERNUS edition of this title has not been published.", "amazon": "#edition-wild-animals-de"}, "formats": [{"name": "German edition", "isbn": "978-3-912883-20-6", "price": "Amazon.de", "links": [{"label": "Germany", "url": "https://www.amazon.de/dp/3912883203"}]}]},
      {"id": "edition-grizzly-de", "cover": {"img": "cover-wahb"}, "meta": "German edition &middot; 1900", "title": "The Biography of a Grizzly", "subtitle": "Wahb &middot; German translation", "status": "German edition", "modal": {"metadata": "Aeternus Verlag · German translation · Hardcover, paperback & Kindle", "summary": "The life of Wahb from cubhood to old age, rendered with unsparing precision and an unusual intimacy with the wild.", "sample": "This is the German translation, sold on Amazon.de. An English AETERNUS edition of this title has not been published.", "amazon": "#edition-grizzly-de"}, "formats": [{"name": "German edition", "isbn": "978-3-912883-26-8", "price": "Amazon.de", "links": [{"label": "Germany", "url": "https://www.amazon.de/dp/3912883262"}]}]},
      {"id": "edition-animal-heroes-de", "cover": {"img": "cover-tierhelden"}, "meta": "German edition &middot; 1905", "title": "Animal Heroes", "subtitle": "Tierhelden &middot; German translation", "status": "German edition", "modal": {"metadata": "Aeternus Verlag · German translation · Hardcover, paperback & Kindle", "summary": "Eight animal portraits from Seton's later work — from the slum cat to the Winnipeg wolf.", "sample": "This is the German translation, sold on Amazon.de. An English AETERNUS edition of this title has not been published.", "amazon": "#edition-animal-heroes-de"}, "formats": [{"name": "German edition", "isbn": "978-3-912883-21-3", "price": "Amazon.de", "links": [{"label": "Germany", "url": "https://www.amazon.de/dp/3912883211"}]}]},
      {"id": "edition-woodcraft-de", "cover": {"img": "cover-waldhandwerk-band-i"}, "meta": "German edition &middot; Two volumes &middot; 1912", "title": "The Book of Woodcraft and Indian Lore", "subtitle": "Das Buch des Waldhandwerks und der Indianerweisheit &middot; German translation", "status": "German edition", "modal": {"metadata": "Aeternus Verlag · German translation · Hardcover, paperback & Kindle", "summary": "An encyclopedic guide to tracking, campcraft, navigation, natural history, and cooperative education outdoors. The link opens Volume I.", "sample": "This is the German translation, sold on Amazon.de. An English AETERNUS edition of this title has not been published.", "amazon": "#edition-woodcraft-de"}, "formats": [{"name": "German edition", "isbn": "978-3-67605-009-8", "price": "Amazon.de", "links": [{"label": "Germany", "url": "https://www.amazon.de/dp/3676050096"}]}]}
    ],
    brand: "AETERNUS",
    sampleLabel: "About this edition",
    editionSection: true,
    editionsTitle: "Choose your edition",
    modalActionLabel: "Formats & availability",
    editionsNote: "Prices and delivery depend on your Amazon store; the applicable local taxes are handled by Amazon. US prices may have sales tax added at checkout. Hardcover is offered in the US, UK and Canada; Amazon.com.au supports the Kindle and paperback editions. The German translations are sold on Amazon.de. Availability checked 21 September 2026.",
    sisterUrl: "/autoren/ernest-thompson-seton/",
    sisterLabel: "Looking for the German editions?"
  },
  {
    "slug": "robert-montgomery-bird",
    "name": "Robert Montgomery Bird",
    "monogram": "RMB",
    "dates": "1806&ndash;1854",
    "seriesClass": "series-anthracite",
    "preview": false,
    "nameClass": "bird-name",
    "portrait": {
      "file": "portrait-bird",
      "alt": "Historical portrait of Robert Montgomery Bird",
      "modern": true
    },
    "schema": {
      "birthDate": "1806-02-05",
      "deathDate": "1854-01-23",
      "description": "American physician, dramatist, novelist, and artist."
    },
    "eyebrow": "Anthracite &middot; Frontier literature &amp; primal conflict",
    "tagline": "Where civilization becomes a fragile line.",
    "intro": "Physician, dramatist, novelist, and artist, Bird wrote about identity, violence, and social order on the borders of early America.",
    "metaDescription": "Robert Montgomery Bird at AETERNUS: illustrated English editions of Nick of the Woods and The Hawks of Hawk-Hollow, with formats and international Amazon links.",
    "bioKicker": "Author &amp; context",
    "bioTitle": "The dark anatomy of the frontier",
    "bioLede": "Bird's work joins historical romance, political satire, and stage drama to an unusually sharp view of power and transformation.",
    "blocks": [
      {
        "h": "Life &amp; period",
        "p": [
          "Born in Delaware in 1806, Bird studied medicine in Philadelphia and soon left practice for literature.",
          "His most productive years yielded plays and novels before he turned toward medicine, politics, and journalism."
        ]
      },
      {
        "h": "Form &amp; conflict",
        "p": [
          "Bird uses the frontier as a moral pressure chamber. Disguise, double identity, and rumor propel his figures through unstable orders.",
          "Even his historical novels retain a dramatist's instinct, tightening decisions around their consequences."
        ]
      },
      {
        "h": "Rediscovery",
        "p": [
          "<i>Nick of the Woods</i> made Bird internationally known in the nineteenth century. <i>Sheppard Lee</i> is now read anew as early experimental satire.",
          "AETERNUS brings these novels back to English-language readers in illustrated editions. New editorial material gives readers a way into their historical world without smoothing away its conflicts."
        ]
      }
    ],
    "worksKicker": "Selected works",
    "worksTitle": "The frontier under pressure",
    "worksIntro": "Two illustrated English editions: Kentucky frontier suspense and a Pennsylvania romance of divided loyalties. Explore each book, then choose a format and your Amazon store.",
    "gridClass": "single-row",
    "books": [
      {
        "cover": {
          "img": "cover-nick-en"
        },
        "meta": "Frontier novel &middot; Kentucky &middot; 1837",
        "title": "Nick of the Woods",
        "subtitle": "A tale of the Kentucky frontier",
        "modal": {
          "metadata": "AETERNUS · English · Illustrated · Kindle, paperback & hardcover",
          "summary": "Kentucky, 1782. A party of travelers enters a forest haunted by the name Jibbenainosay. Their guide, Nathan Slaughter, is a Quaker who appears to reject violence; the dangers around him make that conviction increasingly difficult to read. Bird turns a frontier adventure into a story of hidden identity and vengeance.",
          "sample": "An illustrated English edition with a glossary, an afterword and a note on the edition. Bird’s portrayal of frontier warfare, including its hostility toward Indigenous people, belongs to the novel’s historical perspective; the editorial material helps readers place it in context.",
          "amazon": "#edition-nick"
        },
        "id": "edition-nick",
        "status": "Available now",
        "formats": [
          {
            "name": "Kindle",
            "isbn": "978-3-912883-14-5",
            "price": "US list price $6.99",
            "links": [
              {
                "label": "United States",
                "url": "https://www.amazon.com/dp/B0HFG6QCY5"
              },
              {
                "label": "United Kingdom",
                "url": "https://www.amazon.co.uk/dp/B0HFG6QCY5"
              },
              {
                "label": "Australia",
                "url": "https://www.amazon.com.au/dp/B0HFG6QCY5"
              },
              {
                "label": "Canada",
                "url": "https://www.amazon.ca/dp/B0HFG6QCY5"
              }
            ]
          },
          {
            "name": "Paperback",
            "isbn": "978-3-912883-25-1",
            "price": "US list price $14.99",
            "links": [
              {
                "label": "United States",
                "url": "https://www.amazon.com/dp/3912883254"
              },
              {
                "label": "United Kingdom",
                "url": "https://www.amazon.co.uk/dp/3912883254"
              },
              {
                "label": "Australia",
                "url": "https://www.amazon.com.au/dp/3912883254"
              },
              {
                "label": "Canada",
                "url": "https://www.amazon.ca/dp/3912883254"
              }
            ]
          },
          {
            "name": "Hardcover",
            "isbn": "978-3-912883-11-4",
            "price": "US list price $24.99",
            "links": [
              {
                "label": "United States",
                "url": "https://www.amazon.com/dp/3912883114"
              },
              {
                "label": "United Kingdom",
                "url": "https://www.amazon.co.uk/dp/3912883114"
              },
              {
                "label": "Canada",
                "url": "https://www.amazon.ca/dp/3912883114"
              }
            ]
          }
        ]
      },
      {
        "cover": {
          "img": "cover-hawks-en"
        },
        "meta": "Historical novel &middot; Pennsylvania &middot; 1835",
        "title": "The Hawks of Hawk-Hollow",
        "subtitle": "A tradition of Pennsylvania",
        "modal": {
          "metadata": "AETERNUS · English · 468 print pages · 15 illustrations",
          "summary": "In Pennsylvania, the Revolution has left loyalties divided and old injuries unsettled. The return of a dispossessed family draws love, inheritance, and revenge into the same conflict. A mysterious stranger and the outlaw reputation of the Hawks turn a quiet valley into a place where every allegiance has a price.",
          "sample": "The complete novel of 1835, both original volumes in one, with 15 new illustrations, a new foreword, historical context, and a selective glossary. Spelling has been lightly modernized for readability; Bird’s narrative voice and the characters’ dialects are preserved.",
          "amazon": "#edition-hawks"
        },
        "id": "edition-hawks",
        "status": "Available now",
        "formats": [
          {
            "name": "Kindle",
            "isbn": "978-3-912883-90-9",
            "price": "German list price €10.99 incl. VAT",
            "links": [{ "label": "United States", "url": "https://www.amazon.com/dp/B0HJ2HX6CD" }, { "label": "United Kingdom", "url": "https://www.amazon.co.uk/dp/B0HJ2HX6CD" }, { "label": "Australia", "url": "https://www.amazon.com.au/dp/B0HJ2HX6CD" }, { "label": "Canada", "url": "https://www.amazon.ca/dp/B0HJ2HX6CD" }]
          },
          {
            "name": "Paperback",
            "isbn": "978-3-912883-88-6",
            "price": "German list price €17.99 incl. VAT",
            "links": [{ "label": "United States", "url": "https://www.amazon.com/dp/3912883882" }, { "label": "United Kingdom", "url": "https://www.amazon.co.uk/dp/3912883882" }, { "label": "Australia", "url": "https://www.amazon.com.au/dp/3912883882" }, { "label": "Canada", "url": "https://www.amazon.ca/dp/3912883882" }]
          },
          {
            "name": "Hardcover",
            "isbn": "978-3-912883-89-3",
            "price": "German list price €27.99 incl. VAT",
            "links": [{ "label": "United States", "url": "https://www.amazon.com/dp/3912883890" }, { "label": "United Kingdom", "url": "https://www.amazon.co.uk/dp/3912883890" }, { "label": "Canada", "url": "https://www.amazon.ca/dp/3912883890" }]
          }
        ],
      }
    ],
    "brand": "AETERNUS",
    "sampleLabel": "About this edition",
    "editionSection": true,
    "editionsTitle": "Choose your edition",
    "modalActionLabel": "Formats & availability",
    "ogDescription": "Where civilization becomes a fragile line.",
    "editionsNote": "Prices and delivery depend on your Amazon store; the applicable local taxes are handled by Amazon. US prices may have sales tax added at checkout. Hardcover is offered in the US, UK and Canada; Amazon.com.au supports the Kindle and paperback editions. Availability checked 21 September 2026.",
    "sisterUrl": "/autoren/robert-montgomery-bird/",
    "sisterLabel": "Looking for the German editions?"
  },
  {
    slug: "henry-ford",
    name: "Henry Ford",
    monogram: "HF",
    dates: "1863&ndash;1947",
    seriesClass: "series-blue",
    preview: false,
    nameClass: "bird-name",
    portrait: { file: "portrait-ford", alt: "Henry Ford at his desk, photographic portrait", modern: true },
    schema: { birthDate: "1863-07-30", deathDate: "1947-04-07", description: "American industrialist, founder of the Ford Motor Company, and author of industrial self-accounts." },
    eyebrow: "Blue &middot; Economy, industry, and the titans of progress",
    tagline: "The factory as an argument.",
    intro: "Mechanic, manufacturer, world-changer, and point of contention: in his own books Ford set out how work, machine, and wage should interlock &mdash; terse, unwavering, and in a language that wastes no words.",
    metaDescription: "Henry Ford: life, work, and the new German Aeternus Verlag edition of My Life and Work in the Blue series — submitted to Amazon as paperback and Kindle eBook.",
    bioKicker: "Author &amp; context",
    bioTitle: "A mechanic who<br>reordered work",
    bioLede: "Between workbench and world market: the story of a man whose ideas shaped the working life of the twentieth century &mdash; for better and for worse.",
    blocks: [
      { h: "Life &amp; period", p: ["Ford was born on a Michigan farm in 1863 and came to automobile building by way of the machine shop. He founded the Ford Motor Company in 1903.", "With the Model T of 1908, the moving assembly line of 1913, and the five-dollar day of 1914, he changed manufacturing, wages, and daily life alike."] },
      { h: "Method", p: ["Ford's prose does not narrate; it argues. He reasons with unit counts, wages, prices, and hand movements, and the figures are the argument rather than its decoration.", "His sentences are strikingly short and aphoristic &mdash; a manner of writing that mirrors his own doctrine of efficiency."] },
      { h: "Influence", p: ["Ford's manufacturing idea was copied worldwide and still bears his name.", "Aeternus presents the source text unaltered; any contextualization is kept visibly separate, in the publisher's apparatus."] }
    ],
    facts: [["Series", "Blue line &middot; Pillar IV"], ["First edition", "New York, 1922"], ["Formats", "Paperback &middot; Kindle eBook"], ["Status", "Submitted to Amazon"]],
    worksKicker: "New from Aeternus",
    worksTitle: "The work behind the works",
    worksIntro: "An industrial self-account that is at once autobiography, manufacturing doctrine, and economic polemic &mdash; translated close to the source and historically contextualized.",
    gridClass: "single-item",
    books: [
      { cover: { img: "cover-ford" }, meta: "Industrial autobiography &middot; 1922", title: "Mein Leben und Werk", subtitle: "Die Autobiographie",
        modal: { metadata: "Aeternus Verlag · Blue series · Paperback €15.99 · Kindle €11.99", summary: "Ford recounts his path from the workshop to a global corporation and lays bare a complete system: how a product comes into being, what labour may cost, and why a low price is to him not a concession but a calculation.", sample: "The German edition follows the wording of the 1922 first edition. Figures, prices, wages, and measures stand unchanged; conversions and historical context belong in the publisher's apparatus, not in the work text.", amazon: "https://www.amazon.de/s?k=Mein+Leben+und+Werk+Henry+Ford+AETERNUS" } }
    ]
  },
  {
    slug: "lady-florentia-sale",
    name: "Lady Florentia Sale",
    monogram: "FS",
    dates: "1790&ndash;1853",
    seriesClass: "series-green",
    preview: false,
    nameClass: "bird-name",
    portrait: { file: "portrait-sale", alt: "Portrait of Lady Florentia Sale", modern: true },
    schema: { birthDate: "1790", deathDate: "1853", description: "British diarist and eyewitness of the retreat from Kabul in 1842." },
    eyebrow: "Green &middot; Military, expeditions, frontier regions",
    tagline: "A diary written inside the collapse.",
    intro: "She kept writing in the middle of the catastrophe: day after day Florentia Sale records how a British army in Afghanistan falls apart &mdash; soberly, precisely, and without the shelter of later explanation.",
    metaDescription: "Lady Florentia Sale: life, journal, and the Aeternus Verlag edition Tagebuch der Katastrophe, available from Amazon in the Green series.",
    bioKicker: "Author &amp; context",
    bioTitle: "The witness<br>of the collapse",
    bioLede: "A woman at the headquarters of a failing campaign &mdash; and the only voice that wrote it down day by day, without knowing how it would end.",
    blocks: [
      { h: "Life &amp; period", p: ["Born Florentia Wynch in 1790, she followed her husband, the British general Sir Robert Sale, to the garrisons of India and finally to Kabul.", "She spent the winter of 1841&ndash;42 in the besieged cantonment, endured the retreat from Kabul as a wounded woman, and the months that followed in Afghan captivity."] },
      { h: "The voice", p: ["Her text is a true diary, not a retrospective report: first person, often in the present tense of the writing, with dates, marching figures, and names.", "She judges her own command sharply and describes cold, hunger, and violence without heroic inflation. Preserving that voice is the central editorial task of the edition."] },
      { h: "Afterlife", p: ["The journal appeared in 1843 from John Murray in London and made her known overnight; the press called her the <i>Grenadier in Petticoats</i>.", "Her diary still counts among the most important eyewitness sources for the First Anglo-Afghan War."] }
    ],
    facts: [["Series", "Green line &middot; Pillar II"], ["First edition", "John Murray, London 1843"], ["Formats", "Paperback &middot; Kindle eBook"], ["Status", "Available from Amazon"]],
    worksKicker: "Available from Amazon",
    worksTitle: "Tagebuch der Katastrophe",
    worksIntro: "A dated eyewitness diary from the First Anglo-Afghan War, with the appendices and documents of the first edition &mdash; translated close to the source and historically contextualized.",
    gridClass: "single-item",
    books: [
      { cover: { img: "cover-sale" }, meta: "Journal &middot; Paperback €19.99 &middot; Kindle €11.99", title: "Tagebuch der Katastrophe", subtitle: "Afghanistan 1841&ndash;1842",
        modal: { metadata: "Aeternus Verlag · Green line · Paperback €19.99 · Kindle €11.99", summary: "Kabul, winter 1841: a British army of occupation loses control, negotiates, withdraws, and is destroyed on the march through the passes. Florentia Sale writes it all down as it happens — date by date, into captivity itself.", sample: "The German edition follows the London first edition of 1843, including the introduction, notes, addenda, and appendix. The diary voice is preserved; recasting it as detached chronicle prose would be a loss of substance.", amazon: "https://www.amazon.de/dp/3912883424" } }
    ]
  },
  {
    slug: "robert-baden-powell",
    name: "Robert Baden-Powell",
    monogram: "BP",
    dates: "1857&ndash;1941",
    seriesClass: "",
    preview: false,
    nameClass: "bird-name",
    portrait: { file: "portrait-baden-powell", alt: "Robert Baden-Powell in profile, wearing the Scout hat", modern: true },
    schema: { birthDate: "1857-02-22", deathDate: "1941-01-08", description: "British army officer, author, and founder of the Scout movement." },
    eyebrow: "Green Series &middot; Volume 1",
    tagline: "A handbook that set off a world movement.",
    intro: "Officer, scout, draughtsman, and storyteller: in 1908 Baden-Powell wrote a book of instruction for boys &mdash; and unintentionally founded one of the largest youth movements in the world.",
    metaDescription: "Robert Baden-Powell at AETERNUS: Scouting for Boys in a complete German translation, submitted to KDP as paperback and hardcover.",
    bioKicker: "Author &amp; context",
    bioTitle: "From the scouting<br>patrol to a movement",
    bioLede: "A military handbook for scouts, rewritten for fourteen-year-olds &mdash; and out of that detour came a worldwide youth movement.",
    blocks: [
      { h: "Life &amp; period", p: ["Born in London in 1857, Baden-Powell served as a British army officer in India and southern Africa. The siege of Mafeking in 1899&ndash;1900 made him famous across the Empire.", "In 1907 he tested his idea at a camp on Brownsea Island; the book that set off the movement followed in 1908. He died in Nyeri, Kenya, in 1941."] },
      { h: "The form", p: ["<i>Scouting for Boys</i> is not a treatise but a handbook: campfire yarns, games, tests, maxims, and drawings alternate in short, practical units.", "The tone speaks directly to young readers &mdash; vivid, demanding, often dryly funny. A translation has to hold exactly that register."] },
      { h: "Reach and context", p: ["Within a few years Scout troops had formed on every continent; the book ranks among the most widely circulated books for young readers of the twentieth century.", "It is at the same time a document of the British Empire and carries its worldview plainly. Aeternus preserves the historical wording and makes that context visible rather than smoothing it away."] }
    ],
    facts: [["Series", "Green Series &middot; Volume 1"], ["First edition", "London, 1908"], ["Source language", "English"], ["Status", "Submitted to KDP"]],
    worksKicker: "New edition",
    worksTitle: "The founding text",
    worksIntro: "The 1908 handbook in full: campcraft, tracking, tests, and yarns &mdash; completely translated into German, with the first-edition drawings, 41 new plates, and editorial context. Paperback and hardcover have been submitted to KDP; order links will follow after approval.",
    gridClass: "single-item",
    books: [
      { cover: { img: "cover-scouting-for-boys" }, meta: "Green Series &middot; Volume 1 &middot; London 1908", title: "Scouting for Boys (Translated)", subtitle: "The Original Handbook of the Scout Movement",
        modal: { metadata: "504 pages · Paperback €19.99 · Hardcover €34.99", summary: "London 1908: an officer rewrites his military handbook for scouts into a book for boys. Campcraft, tracking, first aid, tests of nerve, and campfire yarns stand side by side — and became the founding text of the Scout movement.", sample: "Complete German translation of the 1908 first edition with the author's drawings, 41 new plates, 29 editorial notes, glossary, author portrait, publisher's foreword, and editorial afterword. Paperback ISBN 978-3-67605-007-4. Hardcover ISBN 978-3-67605-008-1.", status: "Submitted to KDP · Order links will follow after approval" } }
    ]
  },
  {
    // George Washington Sears, "Nessmuk" (GWS_001). The English edition gives Sears' own text
    // of 1884 — no translation. Amber line. In preparation: preview banner, no retailer button.
    slug: "george-washington-sears",
    name: "George Washington Sears",
    monogram: "GWS",
    dates: "1821&ndash;1890",
    seriesClass: "",
    preview: false,
    nameClass: "bird-name",
    portrait: { file: "portrait-sears", alt: "George Washington Sears, “Nessmuk,” wood engraving after a photograph, about 1887", modern: true },
    schema: { birthDate: "1821-12-02", deathDate: "1890-05-01", description: "American shoemaker, canoeist, and writer; as Nessmuk the founder of going light in the woods and by canoe." },
    eyebrow: "Amber &middot; Youth, adventure, character",
    tagline: "Go light; the lighter the better.",
    intro: "Shoemaker, canoeist, and woodsman: in 1884, under the name “Nessmuk,” Sears wrote the first book to teach not abundance in the woods but going light &mdash; a small kit, an open camp, and a fire built as it should be.",
    metaDescription: "George Washington Sears (Nessmuk): life, work, and the Aeternus edition of Woodcraft (1884) in the Amber series — the complete first-edition text, fully illustrated.",
    bioKicker: "Author &amp; context",
    bioTitle: "Through the woods<br>with little",
    bioLede: "A small, frail shoemaker from Pennsylvania became the best-loved voice of American outdoor life &mdash; because he could not carry much, and so had to carry wisely.",
    blocks: [
      { h: "Life &amp; period", p: ["Born in Massachusetts in 1821, Sears grew up in modest circumstances, learned the shoemaker’s trade, and as a young man sailed on a New Bedford whaler to the South Pacific. He took the name Nessmuk from a Narragansett who had taken him into the woods as a boy.", "He settled in Wellsboro in northern Pennsylvania and made his forest journeys from there for decades. Between 1880 and 1883 he cruised the Adirondack lakes in ever lighter canoes that J. Henry Rushton built to his specifications; the lightest, the <i>Sairy Gamp</i>, weighed ten and a half pounds."] },
      { h: "The stance", p: ["Sears wrote for the “outers”: artisans, clerks, and small merchants who need one real rest a year and cannot buy it with guides, pack baskets, and forest hotels. His advice is plain: go light, build an open camp with a fire in front of it, cook simply, and shoot no more than you can eat.", "He saw the plunder of his day and condemned it in bitter words &mdash; in a book that otherwise sparkles with dry humor and long experience."] },
      { h: "The legacy", p: ["<i>Woodcraft</i> was published in 1884 by the Forest and Stream Publishing Company and has been reprinted countless times since. His trio of a light hatchet, a sturdy sheath knife, and a two-blade pocket knife is still copied as the “Nessmuk trio.”", "Sears died in Wellsboro in 1890. A mountain and a lake in Pennsylvania bear his name; the <i>Sairy Gamp</i> is preserved at the Adirondack Experience museum."] }
    ],
    facts: [["Series", "Amber line &middot; Pillar V"], ["First edition", "New York, 1884"], ["Text", "The author’s own English, first edition"], ["Print edition", "189 pages"], ["Formats", "Paperback &middot; Kindle"]],
    worksKicker: "The AETERNUS edition",
    worksTitle: "The book of going light",
    worksIntro: "The Aeternus edition gives the complete text of the 1884 first edition &mdash; kit, camp building, fire, fishing, camp cookery, a wilderness tramp, and the light canoe &mdash; with all ten original illustrations recreated as photorealistic reconstructions, Sears’ own chapter summaries in the table of contents, a glossary of the terms of his day, and an afterword on his legacy.",
    gridClass: "single-item",
    books: [
      { cover: { img: "cover-woodcraft-en" }, meta: "Outdoor classic &middot; New York &middot; 1884", title: "Woodcraft (Illustrated)", subtitle: "The 1884 Classic of Going Light, Fully Illustrated",
        modal: { metadata: "AETERNUS · Amber Series · 189 print pages · Paperback & Kindle", summary: "New York, 1884: a Pennsylvania shoemaker who weighs little more than a hundred pounds writes down how to travel for weeks through the wilderness with twenty-six pounds of duffle. Knapsack, hatchet and knives, the shanty-tent, the camp-fire built as it should be, frogging and camp cookery, a ten days’ tramp alone across Michigan, and the ten-and-a-half-pound cedar canoe—Sears’ book is instruction and story in one.", sample: "The edition follows the first edition of 1884 word for word; later reprints revised Sears’ wording and dropped passages, and none of those changes are adopted. The ten woodcuts of the original are recreated as photorealistic reconstructions.", amazon: "https://www.amazon.com/dp/3912883599" } }
    ]
  }
];

module.exports.push({
  "slug": "francis-parkman",
  "name": "Francis Parkman",
  "brand": "AETERNUS",
  "monogram": "FP",
  "dates": "1823–1893",
  "seriesClass": "series-anthracite",
  "preview": false,
  "sampleLabel": "About this edition",
  "portrait": {
    "file": "portrait-parkman",
    "alt": "Historical portrait of Francis Parkman",
    "modern": true
  },
  "schema": {
    "birthDate": "1823-09-16",
    "deathDate": "1893-11-08",
    "description": "American historian and author of The Oregon Trail."
  },
  "eyebrow": "Anthracite · The American frontier",
  "tagline": "The West before it became a legend.",
  "intro": "In 1846, aged twenty-two, Francis Parkman rode west from Missouri, followed the Platte towards Fort Laramie, and spent weeks in an Oglala camp. The journey became his first book.",
  "metaDescription": "The Oregon Trail by Francis Parkman: freshly typeset from the 1849 English text, with 13 illustrations created for this edition and a carefully composed print layout.",
  "bioKicker": "Author & context",
  "bioTitle": "First the journey,<br>then the history",
  "bioLede": "Parkman went to see the country for himself: its trails, trading posts, hunting grounds, and camps.",
  "blocks": [
    {
      "h": "A historian in the making",
      "p": [
        "Born in Boston in 1823, Parkman studied at Harvard and began planning a history of the struggle for North America. His later work would follow the contest between France and England across the continent."
      ]
    },
    {
      "h": "The journey of 1846",
      "p": [
        "With his cousin Quincy Adams Shaw, Parkman travelled from St. Louis into the Great Plains. Emigrant wagons, buffalo hunts, Fort Laramie, and life among the Oglala form the substance of his account.",
        "The return journey took him by Bent’s Fort and the Arkansas. He wrote as a young traveller, close to the encounters and hardships he described."
      ]
    },
    {
      "h": "The book and its text",
      "p": [
        "The narrative appeared in the <i>Knickerbocker Magazine</i> before its publication as <i>The California and Oregon Trail</i> in 1849. Parkman later became known for <i>The Conspiracy of Pontiac</i> and <i>France and England in North America</i>.",
        "This AETERNUS edition returns to the English text of the first edition, with its chapter epigraphs and concluding note on Henry Chatillon. Thirteen newly created plates accompany the narrative."
      ]
    }
  ],
  "facts": [
    [
      "Series",
      "Anthracite"
    ],
    [
      "Text",
      "English · first edition, 1849"
    ],
    [
      "Print edition",
      "478 pages · 13 plates"
    ],
    [
      "Formats",
      "Hardcover · Paperback · Kindle"
    ]
  ],
  "worksKicker": "The AETERNUS edition",
  "worksTitle": "The Oregon Trail",
  "worksIntro": "A classic given a carefully composed new form. Fresh typesetting brings clear, readable text to every page; balanced margins, chapter openings, and thoughtfully placed illustrations give the book a coherent rhythm. Thirteen plates were created specifically for this edition. The English text of 1849 retains its chapter epigraphs and concluding note on Henry Chatillon. Available in hardcover, paperback, and Kindle.",
  "gridClass": "single-item",
  "books": [
    {
      "cover": {
        "img": "cover-oregon-trail-en"
      },
      "meta": "Travel narrative · 1849",
      "title": "The Oregon Trail (Illustrated)",
      "subtitle": "Sketches of Prairie and Rocky Mountain Life",
      "modal": {
        "metadata": "AETERNUS · Anthracite Series · 478 print pages",
        "summary": "The Great Plains in 1846: emigrant trains, buffalo hunts, trading posts, and weeks in an Oglala camp. Parkman’s first book records a journey into a West still being traveled and contested.",
        "sample": "Parkman’s journey of 1846 furnished the material for the book he published in 1849: a shaped account of travel, in which landscape becomes setting and remembered encounter becomes narrative. This edition follows the text of 1849, including its chapter epigraphs and concluding note on Henry Chatillon, with 13 illustrations created specifically for it.",
        "status": "Available now",
        "amazon": "#edition-oregon-trail"
      },
      "id": "edition-oregon-trail",
      "status": "Available now",
      "formats": [
        { "name": "Kindle", "isbn": "978-3-67605-029-6", "price": "US list price $12.99", "links": [
            { "label": "United States", "url": "https://www.amazon.com/dp/B0HJXVW262" },
            { "label": "United Kingdom", "url": "https://www.amazon.co.uk/dp/B0HJXVW262" },
            { "label": "Australia", "url": "https://www.amazon.com.au/dp/B0HJXVW262" },
            { "label": "Canada", "url": "https://www.amazon.ca/dp/B0HJXVW262" }
        ] },
        { "name": "Paperback", "isbn": "978-3-67605-030-2", "price": "US list price $21.99", "links": [
            { "label": "United States", "url": "https://www.amazon.com/dp/3676050304" },
            { "label": "United Kingdom", "url": "https://www.amazon.co.uk/dp/3676050304" },
            { "label": "Australia", "url": "https://www.amazon.com.au/dp/3676050304" },
            { "label": "Canada", "url": "https://www.amazon.ca/dp/3676050304" }
        ] },
        { "name": "Hardcover", "isbn": "978-3-67605-031-9", "price": "US list price $29.99", "links": [
            { "label": "United States", "url": "https://www.amazon.com/dp/3676050312" },
            { "label": "United Kingdom", "url": "https://www.amazon.co.uk/dp/3676050312" },
            { "label": "Canada", "url": "https://www.amazon.ca/dp/3676050312" }
        ] }
      ]
    }
  ],
  "editionSection": true,
  "editionsTitle": "Choose your edition",
  "modalActionLabel": "Formats & availability",
  "editionsNote": "Prices and delivery depend on your Amazon store; the applicable local taxes are handled by Amazon. US prices may have sales tax added at checkout. Hardcover is offered in the US, UK and Canada; Amazon.com.au supports the Kindle and paperback editions. Availability checked 21 September 2026.",
  "sisterUrl": "/autoren/francis-parkman/",
  "sisterLabel": "Looking for the German edition?"
});

// James Hall (JH_001-EN, The Harpe's Head). Copy follows the English publisher's
// apparatus of the English edition (PARATEXT_EN, claims register BEHAUPTUNGSREGISTER_EN).
// The edition is being typeset; no ISBN, no retailer link yet — preview page.
module.exports.push({
  "slug": "james-hall",
  "name": "James Hall",
  "brand": "AETERNUS",
  "monogram": "JH",
  "dates": "1793–1868",
  "seriesClass": "series-anthracite",
  "preview": true,
  "sampleLabel": "About this edition",
  "portrait": {
    "file": "portrait-hall",
    "alt": "James Hall, steel engraving by J. C. Buttre after a painting by J. O. Eaton",
    "modern": true
  },
  "schema": {
    "birthDate": "1793-08-19",
    "deathDate": "1868-07-05",
    "description": "American soldier, frontier judge, editor, and author of The Harpe's Head (1833)."
  },
  "eyebrow": "Anthracite · The American frontier",
  "tagline": "Soldier, frontier judge, chronicler of the West.",
  "intro": "On his circuit rounds through Illinois, James Hall collected the recollections of hunters, scouts, and old settlers — and gave the literature of the early West its first forums.",
  "metaDescription": "James Hall at AETERNUS: The Harpe's Head, A Legend of Kentucky (1833), in the complete text of the Philadelphia first edition with a frontispiece and nine new plates.",
  "bioKicker": "Author & context",
  "bioTitle": "Soldier, judge,<br>chronicler of the frontier",
  "bioLede": "Military service gave Hall an unsentimental eye for how men behave under the worst conditions, and that eye is at work throughout his one novel.",
  "blocks": [
    {
      "h": "Philadelphia and the War of 1812",
      "p": [
        "James Hall was born in Philadelphia on August 19, 1793. In the War of 1812 he was distinguished at the battle of Lundy’s Lane and at the siege of Fort Erie, and served as a lieutenant under Colonel Winfield Scott on the Canadian frontier.",
        "In 1815 he took part in Commodore Stephen Decatur’s operations against the Barbary corsairs in the Mediterranean."
      ]
    },
    {
      "h": "A judge on the Illinois frontier",
      "p": [
        "In 1820 Hall moved to Shawneetown, Illinois, where he practiced law, edited the <i>Illinois Gazette</i>, served as state’s attorney, and in 1824 was appointed a circuit judge.",
        "His rounds through a raw and thinly settled country brought him into contact with the hunters, scouts, and old settlers whose recollections of the frontier’s first generation he began to collect and publish."
      ]
    },
    {
      "h": "The first voice of the West",
      "p": [
        "The <i>Western Souvenir</i> (1828) was the first literary annual published west of the Allegheny Mountains; the <i>Illinois Monthly Magazine</i>, founded by Hall in 1830, the first literary periodical west of the Ohio.",
        "<i>Letters from the West</i> (1828) and <i>Legends of the West</i> (1832) collected sketches and tales of the border; <i>The Harpe’s Head</i> (1833) was his only novel. With Thomas L. McKenney he produced the <i>History of the Indian Tribes of North America</i> (1838–1844). Hall died on July 5, 1868, at Loveland, near Cincinnati."
      ]
    },
    {
      "h": "Image and source",
      "p": [
        "Portrait: steel engraving by J. C. Buttre after a painting by J. O. Eaton, frontispiece to <i>The Romance of Western History</i>, 1857.",
        "Text: <i>The Harpe’s Head; A Legend of Kentucky</i>, Key &amp; Biddle, Philadelphia, 1833."
      ]
    }
  ],
  "facts": [
    ["Series", "Anthracite"],
    ["Text", "English · first edition, 1833"],
    ["Print edition", "270 pages · frontispiece and nine plates"],
    ["Available", "Hardcover through booksellers · ISBN 978-3-67605-060-9"]
  ],
  "worksKicker": "The AETERNUS edition",
  "worksTitle": "The Harpe’s Head",
  "worksIntro": "The complete text of the Philadelphia first edition of 1833, checked word by word against the original page images, with a publisher’s apparatus, a frontispiece, and nine new plates. The hardcover edition is available to order through booksellers under ISBN 978-3-67605-060-9.",
  "gridClass": "single-item",
  "books": [
    {
      "cover": { "img": "cover-harpes-head-en-20260924", "title": "The Harpe’s<br>Head" },
      "meta": "Frontier novel · Philadelphia · 1833",
      "title": "The Harpe’s Head (Illustrated)",
      "subtitle": "A Legend of Kentucky",
      "modal": {
        "metadata": "AETERNUS · Anthracite Series · 270 print pages",
        "summary": "Virginia in the 1790s: a young stranger rides into the settled world of the planter aristocracy, while in the mountains and canebrakes of Kentucky the Harpe brothers make the borderlands a place where no traveler rides safe. Hall sets a romance of planters and pioneers against the darkest legend of the Kentucky frontier.",
        "sample": "The complete text of the 1833 first edition, checked word by word against the original page images. Publisher’s foreword, note on the text, historical note, afterword, and glossary; a frontispiece and nine plates created for this edition.",
        "status": "Available now",
        "amazon": "/"
      }
    }
  ]
});

// Daniel Carter Beard (DCB_001-EN, Shelters, Shacks, and Shanties). The copy follows the
// approved English paratext package of the edition (PARATEXT_PAKET_EN_V1: publisher’s note,
// about the author, afterword, editorial note, blurb). English-only edition, so there is no
// German counterpart page and /qr/beard/ leads straight here. Preview until the edition is
// live on Amazon; the ordering link is activated with publication.
module.exports.push({
  "slug": "daniel-carter-beard",
  "name": "Daniel Carter Beard",
  "brand": "AETERNUS",
  "monogram": "DCB",
  "dates": "1850&ndash;1941",
  "seriesClass": "",
  "preview": true,
  "previewStatus": "Paperback and Kindle in preparation &middot; ordering links to follow",
  "sampleLabel": "About this edition",
  "portrait": {
    "file": "portrait-beard",
    "alt": "Daniel Carter Beard in Scout uniform, photographed by Bain News Service",
    "modern": true
  },
  "schema": {
    "birthDate": "1850-06-21",
    "deathDate": "1941-06-11",
    "description": "American illustrator, author and outdoor educator; cofounder of the Boy Scouts of America."
  },
  "eyebrow": "Amber &middot; Youth, adventure, character",
  "tagline": "The buildings here suggested require a woodsman more than an architect.",
  "intro": "Illustrator, author and outdoor teacher: in 1914 Beard wrote down how a shelter is built in the woods &mdash; from a bed of balsam boughs to a log house with a wooden latch &mdash; and drew every stage himself.",
  "metaDescription": "Daniel Carter Beard: life, work and the AETERNUS edition of Shelters, Shacks, and Shanties (1914) in the Amber series &mdash; the complete first-edition text with all 63 plates of the author’s own drawings.",
  "bioKicker": "Author &amp; context",
  "bioTitle": "First the drawing,<br>then the roof",
  "bioLede": "A draughtsman who taught building by making its parts visible: the frame under the covering, the mechanism inside the latch.",
  "blocks": [
    {
      "h": "Life &amp; period",
      "p": [
        "Born in Cincinnati, Ohio, in 1850, Beard spent part of his childhood in Covington, Kentucky, where the frontier and the figure of Daniel Boone caught his imagination early. He worked in engineering, surveying and mapmaking before turning to professional illustration in New York; the Library of Congress dates his study at the Art Students League to 1880&ndash;1884.",
        "Those occupations explain the range of skills his books bring together: observing an object, understanding its structure, and making that structure intelligible on paper."
      ]
    },
    {
      "h": "The draughtsman as teacher",
      "p": [
        "<i>The American Boy’s Handy Book</i> appeared in 1882 under the fuller title <i>What to Do and How to Do It</i>. Beard also illustrated Mark Twain, including the first edition of <i>A Connecticut Yankee in King Arthur’s Court</i> in 1889.",
        "In <i>Shelters, Shacks, and Shanties</i> his method becomes explicit: he says his readers rely more on the diagrams than on the written explanation, and that he has tried to make those diagrams explain themselves."
      ]
    },
    {
      "h": "Scouting &amp; legacy",
      "p": [
        "In 1905 Beard founded the Sons of Daniel Boone; in 1910 he became a cofounder of the Boy Scouts of America, serving as a national Scout commissioner and on its executive board until his death. The outdoor school he established in 1915 gave another setting to the activities he described in print.",
        "He published his autobiography, <i>Hardly a Man Is Now Alive</i>, in 1939 and died at Suffern, New York, in 1941. In the foreword to this book, dated at Flushing on 1 April 1914, he addresses boys, Scoutmasters and sportsmen alike, and later recounts building his own log house at Big Tink Pond &mdash; mistakes included."
      ]
    }
  ],
  "facts": [
    ["Series", "Amber line &middot; Pillar V"],
    ["First edition", "New York, 1914"],
    ["Text", "The author’s own English, first edition"],
    ["Print edition", "270 pages &middot; 63 plates"],
    ["Formats", "Paperback &middot; Kindle"]
  ],
  "worksKicker": "The AETERNUS edition",
  "worksTitle": "The book of the shelter",
  "worksIntro": "The edition gives the complete English text of the 1914 first edition, with Beard’s spelling and wording kept as he wrote them. All 63 plates of his own drawings are reproduced with their original figure numbers and in the groupings of the original pages, because the comparison within a group is part of his teaching. A publisher’s note, an account of the author, an afterword and a glossary of thirty period building terms accompany the work; an editorial note identifies the witness used to supply two pages missing from the principal copy.",
  "gridClass": "single-item",
  "books": [
    {
      "cover": { "img": "cover-shelters-shacks-shanties" },
      "meta": "Outdoor classic &middot; New York &middot; 1914",
      "title": "Shelters, Shacks, and Shanties (Illustrated)",
      "subtitle": "The 1914 Classic of Building in the Woods, with the Author’s Own Drawings",
      "modal": {
        "metadata": "AETERNUS · Amber Series · 270 print pages · 63 plates",
        "summary": "A bed of balsam boughs, a shelter beneath a fallen tree, a cabin with a wooden latch: Beard begins with what lies close at hand and works towards the construction of a log house. His drawings open roofs to reveal their frames, separate the parts of a fastening, and show how a few tools can be put to work — bark coverings, framed shanties, sod walls, raised camps and log buildings across forty-nine chapters.",
        "sample": "The text follows the English first edition of 1914, published in New York by Charles Scribner’s Sons; the two printed pages missing from the principal copy are supplied from the 1916 printing, and that substitution is confined to the gap. Beard’s spelling and vocabulary are retained, his foreword stays distinct from the publisher’s material, and the plates keep his original figure numbers. Paperback ISBN 978-3-67605-072-2; e-book ISBN 978-3-67605-071-5.",
        "status": "Paperback and Kindle in preparation · ordering links to follow"
      }
    }
  ]
});

// H. Rider Haggard (HRH_001-EN, King Solomon's Mines). The copy follows the approved
// English paratext package of the Amber series (PARATEXTE_LIEFERUNG_V2: about the author,
// back-cover copy, editorial note) as printed in the released edition. The German page
// /autoren/henry-rider-haggard/ stays the house version; /qr/haggard/ forks by browser
// language because both editions print that short path. Preview until the English
// edition is live on Amazon; the ordering links are activated with publication.
module.exports.push({
  "slug": "henry-rider-haggard",
  "name": "H. Rider Haggard",
  "brand": "AETERNUS",
  "monogram": "HRH",
  "dates": "1856&ndash;1925",
  "seriesClass": "",
  "preview": true,
  "previewStatus": "Paperback, hardcover and Kindle in preparation &middot; ordering links to follow",
  "sampleLabel": "About this edition",
  "portrait": {
    "file": "portrait-haggard",
    "alt": "Historical portrait of Henry Rider Haggard",
    "modern": true
  },
  "schema": {
    "birthDate": "1856-06-22",
    "deathDate": "1925-05-14",
    "description": "English novelist, colonial official and agricultural writer; author of King Solomon’s Mines (1885) and She (1887)."
  },
  "eyebrow": "Amber &middot; Youth, adventure, character",
  "tagline": "Most alive as a writer when a line across a map opened into country not yet crossed.",
  "intro": "Colonial official in Natal and the Transvaal, barrister, farmer and romancer: in 1885 Haggard answered the challenge of <i>Treasure Island</i> with an African adventure &mdash; and gave the lost-world story its lasting form.",
  "metaDescription": "H. Rider Haggard at AETERNUS: King Solomon’s Mines (1885) in the Amber series, following Cassell’s 1887 printing read against the page images, with nine source-bound notes and Walter Paget’s nine plates.",
  "bioKicker": "Author &amp; context",
  "bioTitle": "From the veld<br>to the Norfolk fields",
  "bioLede": "Those African years gave him something more valuable to the future writer than a catalogue of scenery: a memory of distances, camps, political ceremony and frontier talk.",
  "blocks": [
    {
      "h": "Natal and the Transvaal",
      "p": [
        "Henry Rider Haggard was born at Bradenham Hall in Norfolk on 22 June 1856, the eighth child of a large country family. At nineteen he was sent to Natal on the staff of Sir Henry Bulwer, and in 1877 he accompanied Sir Theophilus Shepstone’s mission into the Transvaal at the time of the British annexation. He later served as Master and Registrar of the High Court there.",
        "He returned to England, entered Lincoln’s Inn and was called to the Bar in January 1885. The law never became his true country."
      ]
    },
    {
      "h": "The wager with Stevenson",
      "p": [
        "Haggard later recalled that a notice of Robert Louis Stevenson’s <i>Treasure Island</i> prompted him to attempt an adventure of his own; a later memoir supplied the famous wager with his brother. What can be said securely is that Stevenson supplied the challenge, and that Haggard wrote under the pressure of emulation rather than the shelter of an established reputation.",
        "He remembered the writing as taking “about six weeks”, done in the evenings while his days belonged to the Temple; his notebooks place the drafting over roughly sixteen weeks, from January to 21 April 1885. <i>She</i> and <i>Allan Quatermain</i> followed within two years."
      ]
    },
    {
      "h": "Land and legacy",
      "p": [
        "At Ditchingham in Norfolk Haggard became a practical farmer. <i>A Farmer’s Year</i> and the two volumes of <i>Rural England</i> grew from that life, and led him into public service on land settlement and on the Royal Commission on Coast Erosion and Afforestation. He was knighted in 1912.",
        "He died in London on 14 May 1925; his ashes were buried at St Mary’s, Ditchingham. By then Allan Quatermain had long escaped his maker and entered the common stock of adventure."
      ]
    }
  ],
  "facts": [
    ["Series", "Amber line &middot; Pillar V"],
    ["First edition", "London, Cassell, 1885"],
    ["Text", "The author’s own English &middot; Cassell 1887"],
    ["Print edition", "306 pages &middot; nine plates by Walter Paget"],
    ["Formats", "Paperback &middot; Hardcover &middot; Kindle"]
  ],
  "worksKicker": "The AETERNUS edition",
  "worksTitle": "The first crossing of the map",
  "worksIntro": "The edition follows Cassell’s 1887 “fifty-third thousand” printing, read against the original page images, and keeps the rougher, less regularised voice in which the first readers met Allan Quatermain. A publisher’s introduction, nine source-bound notes, an afterword and an editorial note on the copy text accompany the novel, together with Walter Paget’s nine plates. Further volumes of the English Haggard series &mdash; <i>Allan Quatermain</i>, <i>She</i>, <i>Ayesha</i> and <i>Nada the Lily</i> &mdash; are in preparation.",
  "gridClass": "single-item",
  "books": [
    {
      "cover": { "img": "cover-king-solomons-mines" },
      "meta": "African romance &middot; London &middot; 1885",
      "title": "King Solomon’s Mines (Annotated)",
      "subtitle": "An African Romance",
      "modal": {
        "metadata": "AETERNUS · Amber series · Volume 1 · 306 print pages · nine plates",
        "summary": "A faded map, copied from the hand of a dying traveller, marks a road northward across country from which no man is known to have returned. When Sir Henry Curtis asks Allan Quatermain to guide an expedition in search of a lost brother, the old hunter agrees; with Captain Good and the enigmatic Umbopa they go north &mdash; through thirst, battle, kingship, witchcraft and the fatal seduction of buried wealth.",
        "sample": "The text follows Cassell’s 1887 printing of the 1885 novel, read against the page images, with a named editorial apparatus: publisher’s introduction, nine notes, afterword and editorial note, and the nine plates by Walter Paget. Paperback ISBN 978-3-67605-068-5; hardcover ISBN 978-3-67605-069-2; e-book ISBN 978-3-67605-067-8.",
        "status": "Paperback, hardcover and Kindle in preparation · ordering links to follow"
      }
    }
  ]
});

// Richard Jefferies (21.09.2026): Bevis is live on Amazon since September; the printed QR
// /qr/jefferies/ answered 404 until this page existed. English only - there is no German edition.
module.exports.push({
  "slug": "richard-jefferies",
  "name": "Richard Jefferies",
  "brand": "AETERNUS",
  "monogram": "RJ",
  "dates": "1848&ndash;1887",
  "seriesClass": "",
  "preview": false,
  "sampleLabel": "About this edition",
  "portrait": {
    "file": "portrait-jefferies",
    "alt": "Richard Jefferies, frontispiece portrait from Walter Besant, The Eulogy of Richard Jefferies (1888)",
    "modern": true
  },
  "schema": {
    "birthDate": "1848-11-06",
    "deathDate": "1887-08-14",
    "description": "English nature writer and novelist; author of Bevis."
  },
  "eyebrow": "Amber &middot; Youth, adventure, character",
  "tagline": "The wind went seawards, and the stars are always over the ocean.",
  "intro": "Born on a Wiltshire farm in 1848, Jefferies wrote about the English countryside with an attention to weather, water, and work that few writers have matched. <i>Bevis</i> turns that attention to a boyhood.",
  "metaDescription": "Richard Jefferies at AETERNUS: Bevis (1882), the complete text of the first edition, annotated, as paperback and Kindle.",
  "ogDescription": "Bevis: The Story of a Boy &mdash; the complete 1882 text in the Amber series.",
  "bioKicker": "Author &amp; context",
  "bioTitle": "A field, a brook,<br>a boyhood",
  "bioLede": "Jefferies grew up at Coate near Swindon; the farm, the reservoir, and the downs of his childhood became the ground of his best books.",
  "blocks": [
    {
      "h": "Life &amp; period",
      "p": [
        "Jefferies began as a local reporter in Wiltshire and made his name with essays on country life for London papers. His books on the farmer, the gamekeeper, and the poacher record a rural England in the middle of change.",
        "He died at Goring-by-Sea in 1887, aged thirty-eight, after years of illness."
      ]
    },
    {
      "h": "Bevis",
      "p": [
        "<i>Bevis: The Story of a Boy</i> appeared in three volumes in 1882. Bevis and his friend Mark rename the fields and waters around them, build a raft and a boat, and sail for islands that grow more remote with every plan.",
        "The adventure is imagined; the place is not. Wind, weed, and the working countryside set the limits of every day's ambition."
      ]
    },
    {
      "h": "The edition",
      "p": [
        "AETERNUS gives the complete text of the 1882 first edition, checked against the printed page, with all three original volumes in one book and their divisions and chapters retained. A new publisher’s note, an author profile, an afterword and a glossary of country, boating and period words complete the edition."
      ]
    }
  ],
  "facts": [
    [
      "Series",
      "Amber line &middot; Pillar V"
    ],
    [
      "First edition",
      "London, 1882"
    ],
    [
      "Text",
      "The author’s own English, first edition"
    ],
    [
      "Print edition",
      "710 pages"
    ],
    [
      "Formats",
      "Paperback &middot; Kindle"
    ]
  ],
  "worksKicker": "The AETERNUS edition",
  "worksTitle": "Bevis",
  "worksIntro": "All three volumes of 1882 in one book. Choose a format and your Amazon store below.",
  "gridClass": "single-item",
  "books": [
    {
      "id": "edition-bevis",
      "cover": {
        "img": "cover-bevis-en"
      },
      "meta": "Novel &middot; Wiltshire &middot; 1882",
      "title": "Bevis (Annotated)",
      "subtitle": "The Story of a Boy",
      "status": "Available now",
      "modal": {
        "metadata": "AETERNUS · English · Annotated · 710 print pages · Kindle & paperback",
        "summary": "A packing-case becomes the beginning of a project. A brook becomes the Mississippi. Bevis and Mark give the countryside new names, build and equip their craft, and set out for islands whose remoteness grows with every plan.",
        "sample": "Complete text of the 1882 first edition, checked against the printed page. All three original volumes in one book, divisions and chapters retained. New publisher’s note, author profile, and afterword; glossary of country, boating, and period words.",
        "amazon": "#edition-bevis"
      },
      "formats": [
        {
          "name": "Kindle",
          "isbn": "978-3-912883-97-8",
          "price": "US list price $10.99",
          "links": [
            {
              "label": "United States",
              "url": "https://www.amazon.com/dp/B0HJ6M56RG"
            },
            {
              "label": "United Kingdom",
              "url": "https://www.amazon.co.uk/dp/B0HJ6M56RG"
            },
            {
              "label": "Australia",
              "url": "https://www.amazon.com.au/dp/B0HJ6M56RG"
            },
            {
              "label": "Canada",
              "url": "https://www.amazon.ca/dp/B0HJ6M56RG"
            }
          ]
        },
        {
          "name": "Paperback",
          "isbn": "978-3-912883-95-4",
          "price": "",
          "links": [
            {
              "label": "United States",
              "url": "https://www.amazon.com/dp/3912883955"
            },
            {
              "label": "United Kingdom",
              "url": "https://www.amazon.co.uk/dp/3912883955"
            },
            {
              "label": "Australia",
              "url": "https://www.amazon.com.au/dp/3912883955"
            },
            {
              "label": "Canada",
              "url": "https://www.amazon.ca/dp/3912883955"
            }
          ]
        }
      ]
    }
  ],
  "editionSection": true,
  "editionsTitle": "Choose your edition",
  "modalActionLabel": "Formats & availability",
  "editionsNote": "Prices and delivery depend on your Amazon store; the applicable local taxes are handled by Amazon. Availability checked 7 November 2026.",
  "sisterUrl": "/en/",
  "sisterLabel": "More AETERNUS editions in English"
});

// Charles Brockden Brown (CBB_001-EN, Edgar Huntly). The biography below is
// assembled exclusively from complete paragraphs of ABOUT THE AUTHOR in the
// publisher-approved paratext V4. Retail copy likewise follows V4 verbatim.
// The title is a complete KDP draft; buying links remain disabled until the
// editions are publicly visible.
module.exports.push({
  "slug": "charles-brockden-brown",
  "name": "Charles Brockden Brown",
  "brand": "AETERNUS",
  "monogram": "CBB",
  "dates": "1771&ndash;1810",
  "seriesClass": "series-anthracite",
  "preview": true,
  "previewStatus": "Complete edition in preparation &middot; ordering links to follow",
  "sampleLabel": "About this edition",
  "portrait": {
    "file": "portrait-charles-brockden-brown",
    "alt": "Charles Brockden Brown, pastel by James Sharples, about 1798",
    "modern": true
  },
  "schema": {
    "birthDate": "1771-01-17",
    "deathDate": "1810-02-22",
    "description": "American novelist and author of Edgar Huntly; or, Memoirs of a Sleep-Walker (1799)."
  },
  "eyebrow": "Anthracite Series &middot; American Gothic",
  "tagline": "“Brown is great as ever human writer was in showing the self-sustaining force of which a lonely mind is capable.” — Margaret Fuller, 1846",
  "intro": "Charles Brockden Brown was born in Philadelphia in 1771, at a moment when the political existence of the future United States was itself still unsettled. He came of age with the new republic. For his generation, the creation of an American literature was therefore not an inherited fact, nor even an inevitable development. It was an open question.",
  "metaDescription": "Published in 1799, Charles Brockden Brown’s Edgar Huntly; or, Memoirs of a Sleep-Walker is one of the formative works of American Gothic fiction.",
  "bioKicker": "Author &amp; context",
  "bioTitle": "At the beginning<br>of American fiction",
  "bioLede": "Europe already possessed its established literary landscapes. It had ancient houses, ruined abbeys, ancestral crimes, castles, dynasties, monasteries, graveyards and the accumulated memory of centuries. American writers inherited the English language and the literary forms of the Old World, but they inhabited a country whose imaginative geography had scarcely begun to be defined.",
  "blocks": [
    {
      "h": "A first American generation",
      "p": [
        "Brown belonged to the first generation forced to confront that disparity.",
        "Between 1798 and 1801 he produced the extraordinary sequence of novels upon which his reputation chiefly rests: <i>Wieland</i>, <i>Ormond</i>, <i>Arthur Mervyn</i> and <i>Edgar Huntly</i>. Their variety is considerable, but certain pressures recur throughout them with remarkable persistence: disturbed perception, moral uncertainty, psychological compulsion, isolation, concealed motives, fractured memory and the failure of reason when placed under extreme strain.",
        "These were not merely subjects of plot. They formed part of Brown’s deeper understanding of human consciousness."
      ]
    },
    {
      "h": "The unsettled mind",
      "p": [
        "His characters frequently discover that the mind cannot be regarded as a perfectly governed territory. Knowledge may be incomplete. Memory may fail. Motives may remain obscure even to the person who acts upon them. Conviction may coexist with error. The rational self, which the eighteenth century had so often imagined as capable of examining and ordering the world, repeatedly encounters forces it cannot entirely command.",
        "In <i>Edgar Huntly</i>, that instability is joined to something equally consequential: the American landscape itself."
      ]
    },
    {
      "h": "Before the frontier became myth",
      "p": [
        "Brown wrote before many of the forms later associated with American Gothic fiction had hardened into convention. He wrote before Poe and Hawthorne. He wrote before the frontier had acquired the immense symbolic apparatus that the nineteenth century would eventually place upon it. The wilderness in his fiction therefore retains an unusual rawness. It has not yet become picturesque scenery, national mythology or romantic memory. It remains dangerous because it is still difficult to read.",
        "Forest, cave, ravine, isolated dwelling and uncertain path become more than physical settings. They become conditions of consciousness."
      ]
    },
    {
      "h": "Priority and legacy",
      "p": [
        "Brown died in 1810 at the age of thirty-nine.",
        "He therefore did not live to witness the great flowering of American literature that followed. He did not see the wilderness novel mature, the frontier become legend, or the darker traditions of American fiction achieve their canonical forms. Yet many of the tensions that later writers would explore were already present in his work in elemental form.",
        "Charles Brockden Brown wrote when American literature was still deciding what it might become. He understood, earlier than most, that the young republic possessed more than new political institutions and new geographical spaces. It possessed new imaginative possibilities."
      ]
    },
    {
      "h": "Portrait",
      "p": [
        "James Sharples, <i>Charles Brockden Brown</i>, about 1798. Pastel and charcoal over graphite on blue wove paper. Worcester Art Museum, Museum Purchase, 1916.71."
      ]
    }
  ],
  "facts": [
    ["Series", "Anthracite"],
    ["Text", "English &middot; checked against the Philadelphia first edition, 1799"],
    ["Print editions", "316 pages &middot; frontispiece and nine new plates"],
    ["Formats", "Kindle &middot; paperback &middot; hardcover"],
    ["Status", "Complete KDP drafts &middot; not yet published"]
  ],
  "worksKicker": "The AETERNUS edition",
  "worksTitle": "Edgar Huntly",
  "worksIntro": "Published in 1799, Charles Brockden Brown’s <i>Edgar Huntly; or, Memoirs of a Sleep-Walker</i> is one of the formative works of American Gothic fiction.<br><br>Brown replaced the castles and ruins of European Gothic with the forests, caves and unsettled borderlands of the young United States. What begins as an investigation into murder and mysterious sleepwalking becomes a journey through wilderness, violence, fractured memory and psychological disorientation.<br><br>Written decades before Poe and Hawthorne, and before the frontier had become a fully developed literary mythology, <i>Edgar Huntly</i> stands near the beginning of a dark American tradition later explored in works such as <i>The Harpe’s Head</i> and <i>Nick of the Woods</i>.<br><br>A remarkable novel from the uncertain dawn of American literature.<br><br><i>Wieland</i> and a German edition of <i>Edgar Huntly</i> will follow.",
  "gridClass": "single-item",
  "books": [
    {
      "cover": { "img": "cover-edgar-huntly" },
      "meta": "American Gothic &middot; Philadelphia &middot; 1799",
      "title": "Edgar Huntly (Illustrated)",
      "subtitle": "or, Memoirs of a Sleep-Walker",
      "modal": {
        "metadata": "AETERNUS &middot; Anthracite Series &middot; 316 print pages",
        "summary": "Published in 1799, Charles Brockden Brown’s Edgar Huntly; or, Memoirs of a Sleep-Walker is one of the formative works of American Gothic fiction.",
        "sample": "Brown sends Edgar Huntly sleepwalking into the wilderness of Pennsylvania, in a plot built around uncertain knowledge: explanations arrive through witnesses who may themselves misunderstand what they report. This edition gives the complete novel in carefully modernized English, checked against the first edition (Philadelphia, 1799), with a frontispiece and nine new plates, a publisher’s preface, an editorial note, an author profile, and an afterword. Brown’s preface “To the Public” keeps its original wording.",
        "status": "Complete KDP drafts &middot; not yet published"
      }
    }
  ]
});

// James B. Gillett (JBG_001-EN, Six Years with the Texas Rangers, 1875 to 1881). The printed QR code
// of the English edition points to /authors/james-b-gillett/; the page did not exist until 2026-09-29.
// Kindle edition live since 2026-09-15 (ASIN B0HJXX6366); no English print edition yet.
module.exports.push({
  "slug": "james-b-gillett",
  "name": "James B. Gillett",
  "brand": "AETERNUS",
  "monogram": "JBG",
  "dates": "1856–1937",
  "seriesClass": "series-green",
  "preview": false,
  "sampleLabel": "About this edition",
  "portrait": {
    "file": "portrait-gillett",
    "alt": "James B. Gillett as a Texas Ranger, historical author portrait",
    "modern": true
  },
  "schema": {
    "birthDate": "1856-11-04",
    "deathDate": "1937-06-11",
    "description": "Texas Ranger, City Marshal of El Paso, cattleman, and chronicler of the Texas frontier."
  },
  "eyebrow": "Green · Frontier & law",
  "tagline": "Six years in the saddle, written down forty years later.",
  "intro": "At eighteen Gillett enlisted in the Frontier Battalion of the Texas Rangers. His account of 1921 is not a history but the memory of a participant: direct, concrete, and without invented adventure.",
  "metaDescription": "James B. Gillett at AETERNUS: Six Years with the Texas Rangers, 1875 to 1881, the recollections of a Frontier Battalion ranger in the text of the 1921 first edition.",
  "bioKicker": "Author & context",
  "bioTitle": "Six years<br>in the Frontier<br>Battalion",
  "bioLede": "A witness from inside the service, without embellishment and without dime-novel varnish.",
  "blocks": [
    {
      "h": "Origins and enlistment",
      "p": [
        "James Buchanan Gillett was born in Austin, Texas, on November 4, 1856. His boyhood began not on the open frontier but in the state capital; only when the family moved to Lampasas in 1872 did the world that would shape him enter his life: rangeland, cattle drives, long rides, and settlements beyond which the reach of the state quickly thinned.",
        "After his father's death Gillett went to Menardville. On June 1, 1875, aged eighteen, he enlisted in Captain Daniel W. Roberts's Company D of the Frontier Battalion."
      ]
    },
    {
      "h": "Six years of ranger service",
      "p": [
        "For six years he served in several companies of the Texas Rangers, riding patrols through Central and West Texas, pursuing cattle thieves and wanted men, and taking part in operations against Kiowa, Comanche, and Lipan Apache. The service carried him from the San Saba to the Rio Grande and into the country west of the Pecos.",
        "In July 1878 Gillett rode with the detachment that made a forced march to Round Rock to stop the bank robbery planned by the Sam Bass gang. The fight was over when his unit came in; the next morning the rangers found the mortally wounded Sam Bass under an oak tree."
      ]
    },
    {
      "h": "El Paso, ranch, and book",
      "p": [
        "Gillett left the service at his own request on December 26, 1881, with the rank of first sergeant. After a short spell with the Santa Fe Railroad he became assistant city marshal of El Paso and, in 1882, city marshal of a fast-growing railroad town.",
        "In 1885 he returned to cattle and built a second career as a West Texas rancher, retiring to Marfa in 1923. The title of captain, by which he was later known, was honorary. In 1921 he published <i>Six Years with the Texas Rangers, 1875 to 1881</i>. Gillett died at Temple, Texas, on June 11, 1937."
      ]
    }
  ],
  "facts": [
    ["Series", "Green"],
    ["Text", "English · first edition, 1921"],
    ["Edition", "Frontispiece and the eight original plates"],
    ["Available", "Kindle"]
  ],
  "worksKicker": "The AETERNUS edition",
  "worksTitle": "Six Years with the Texas Rangers",
  "worksIntro": "The text of the 1921 first edition with the author's preface and all eight original plates. The Kindle edition is available now; a German translation is published by AETERNUS Verlag.",
  "gridClass": "single-item",
  "books": [
    {
      "cover": { "img": "cover-texas-rangers-gillett-en-20260929", "title": "Six Years with<br>the Texas Rangers" },
      "meta": "Frontier memoir · Texas · 1921",
      "title": "Six Years with the Texas Rangers (Illustrated)",
      "subtitle": "1875 to 1881",
      "status": "Available now",
      "formats": [
        {"name": "Kindle", "isbn": null, "price": null, "links": [
          {"label": "United States", "url": "https://www.amazon.com/dp/B0HJXX6366"},
          {"label": "United Kingdom", "url": "https://www.amazon.co.uk/dp/B0HJXX6366"},
          {"label": "Canada", "url": "https://www.amazon.ca/dp/B0HJXX6366"},
          {"label": "Australia", "url": "https://www.amazon.com.au/dp/B0HJXX6366"}
        ]}
      ],
      "modal": {
        "metadata": "AETERNUS · Green Series · Kindle",
        "summary": "On June 1, 1875, eighteen-year-old James Gillett enlists in Company D of the Frontier Battalion. Ahead lie days in the saddle, the pursuit of cattle thieves and murderers, fights with Kiowa, Comanche, and Apache, and later the office of city marshal of El Paso.",
        "sample": "Gillett writes from experience. He recounts the Mason County feud, the forced ride to Round Rock in the hunt for the Sam Bass gang, patrols west of the Pecos, and his later years as city marshal of El Paso. His world is no stage set: it is made of horses, weapons, water holes, and distance, and of decisions taken before help could arrive. Forty years afterward he wrote these recollections down, in plain and concrete language that needs no dime-novel varnish. This edition follows the first edition, published in Austin in 1921, with its eight plates, and adds a historical introduction, a chronology, a map, a glossary, and an index.",
        "amazon": "https://www.amazon.com/dp/B0HJXX6366",
        "status": "Available now · Kindle"
      }
    }
  ]
});

// James J. Hill (JJH_001-EN, Highways of Progress, 1910). The printed QR code of the English
// edition points to /authors/james-j-hill/. Copy follows the English publisher's apparatus
// (04_PARATEXT/JJH001_EN_PARATEXT_V1.txt: About the Author, Milestones, back-cover text).
// Print and Kindle editions are not yet at Amazon: ISBNs and list prices only, no retailer links.
module.exports.push({
  "slug": "james-j-hill",
  "name": "James J. Hill",
  "brand": "AETERNUS",
  "monogram": "JJH",
  "dates": "1838–1916",
  "seriesClass": "series-blue",
  "preview": true,
  "previewStatus": "Paperback, hardcover and Kindle forthcoming &middot; ordering links to follow",
  "sampleLabel": "About this edition",
  "portrait": {
    "file": "portrait-hill",
    "alt": "James J. Hill, photographic portrait from Famous Living Americans, 1914",
    "modern": true
  },
  "schema": {
    "birthDate": "1838-09-16",
    "deathDate": "1916-05-29",
    "description": "Canadian-born American railroad builder of the Great Northern Railway, known as the Empire Builder, and author of Highways of Progress."
  },
  "eyebrow": "Blue &middot; Economy, industry, and the titans of progress",
  "tagline": "His rails crossed a continent.",
  "intro": "From Saint Paul he drove the Great Northern across the northern plains, through the Rocky Mountains and onward to Puget Sound. <i>Highways of Progress</i> (1910) is the mature statement of the man remembered as the Empire Builder.",
  "metaDescription": "James J. Hill at AETERNUS: Highways of Progress (1910), the Empire Builder on agriculture, commerce, waterways, conservation and the productive future of a continental nation.",
  "bioKicker": "Author &amp; context",
  "bioTitle": "From the levee<br>to the Pacific",
  "bioLede": "Before Hill became a railroad man, he learned transportation from the cargo outward.",
  "blocks": [
    {
      "h": "Saint Paul and the river trade",
      "p": [
        "James Jerome Hill was born on September 16, 1838, in southern Ontario, into a farming family of modest means. His father’s death while Hill was still young ended plans for further formal education and sent him into employment. In July 1856, at seventeen, he arrived in Saint Paul and began work as a shipping clerk on the Mississippi levee.",
        "During the 1860s he moved through steamboat agencies, fuel and warehousing; in 1872 he joined Norman W. Kittson in establishing the Red River Transportation Company, and a regular through transportation service linked Saint Paul with Winnipeg. In 1867 Hill married Mary Theresa Mehegan; their son Louis would eventually succeed him at the head of the Great Northern."
      ]
    },
    {
      "h": "The Great Northern",
      "p": [
        "In 1878 Hill and his associates acquired the insolvent St. Paul &amp; Pacific Railroad. From this distressed property arose the St. Paul, Minneapolis &amp; Manitoba, and ultimately the Great Northern. Marias Pass furnished the crucial crossing of the Rockies; on January 6, 1893, the last rail of the transcontinental connection was laid at Scenic, Washington.",
        "The western extension was undertaken without the federal land-grant support upon which several competing transcontinental railroads had relied. The achievement earned Hill the enduring sobriquet “Empire Builder.”"
      ]
    },
    {
      "h": "Highways of Progress",
      "p": [
        "In 1901 the Great Northern and Northern Pacific jointly acquired almost all of the Chicago, Burlington &amp; Quincy; the Northern Securities Company that followed was ordered broken apart by the United States Supreme Court in 1904. In 1907 Hill relinquished the presidency of the Great Northern but remained chairman until 1912.",
        "In 1910 he published <i>Highways of Progress</i>, the mature reflections of a man whose horizon had expanded from the operation of trains to agriculture, soil, conservation, commerce, ports and capital. Hill died at Saint Paul on May 29, 1916, aged seventy-seven."
      ]
    }
  ],
  "facts": [
    ["Series", "Blue"],
    ["Text", "English · first edition, 1910"],
    ["Print edition", "309 pages · frontispiece and eleven plates"],
    ["Formats", "Paperback · Hardcover · Kindle (forthcoming)"]
  ],
  "worksKicker": "The AETERNUS edition",
  "worksTitle": "Highways of Progress",
  "worksIntro": "The complete text of the first edition of 1910, checked against the page, with eleven plates made for this edition and a restored frontispiece; publisher’s preface, author biography and timeline, afterword, note on the text and glossary. Paperback, hardcover and Kindle editions are forthcoming; ordering links will follow when available.",
  "gridClass": "single-item",
  "books": [
    {
      "cover": { "img": "cover-highways-of-progress-hill-en-20260929", "title": "Highways<br>of Progress" },
      "meta": "Economics · Railroads · 1910",
      "title": "Highways of Progress (Illustrated)",
      "subtitle": "",
      "status": "Forthcoming",
      "formats": [
        {"name": "Paperback", "isbn": "978-3-67605-100-2", "price": "US list price $19.99", "links": []},
        {"name": "Hardcover", "isbn": "978-3-67605-101-9", "price": "US list price $27.99", "links": []},
        {"name": "Kindle", "isbn": "978-3-67605-102-6", "price": "US list price $9.99", "links": []}
      ],
      "modal": {
        "metadata": "AETERNUS · Blue Series · 309 print pages",
        "summary": "Published in 1910, Highways of Progress is the mature statement of the man remembered as the Empire Builder: a reflection on agriculture, commerce, irrigation, waterways, conservation, natural resources, and the productive future of a continental nation.",
        "sample": "“Land without population is a wilderness, and population without land is a mob.” Hill thought in immense spaces and exact measurements. He understood that railways, farms, towns, markets and ports formed one living economic system, and that progress required more than ambition: it required calculation, discipline, capital and the will to build before the future was certain.",
        "status": "Forthcoming · ordering links to follow"
      }
    }
  ]
});

// Sir Francis Younghusband (FEY_001-EN, The Epic of Mount Everest, 1926). The printed QR code of the
// English edition points to /authors/francis-younghusband/. Copy follows the edition's apparatus
// (PARATEXT_EN/FEY001_PARATEXT_EN_V2: About the Author, Publisher's Note, Afterword) and the back cover.
// Print and Kindle editions are submitted but not yet live: ISBNs and list prices only, no retailer links.
// Source of ISBNs, prices and page count: package UPLOADPAKET_V16_EN_RELAUNCH_20261118 (272-page interior; Ingram file 274 incl. two blank pages).
module.exports.push({
  "slug": "francis-younghusband",
  "name": "Sir Francis Younghusband",
  "brand": "AETERNUS",
  "monogram": "FEY",
  "dates": "1863–1942",
  "seriesClass": "series-green",
  "preview": true,
  "previewStatus": "Paperback, hardcover and Kindle forthcoming &middot; ordering links to follow",
  "sampleLabel": "About this edition",
  "portrait": {
    "file": "portrait-younghusband",
    "alt": "Sir Francis Younghusband, historical photographic portrait",
    "modern": true
  },
  "schema": {
    "birthDate": "1863-05-31",
    "deathDate": "1942-07-31",
    "description": "British army officer and explorer of Central Asia, leader of the 1903–1904 mission to Tibet, President of the Royal Geographical Society and author of The Epic of Mount Everest."
  },
  "eyebrow": "Green &middot; Military, expeditions and frontiers",
  "tagline": "Before conquest came the attempt.",
  "intro": "Soldier, traveler in Central Asia and leader of the mission to Lhasa, Younghusband presided over the first British attempts upon Everest. <i>The Epic of Mount Everest</i> (1926) gathers the expeditions of 1921, 1922, and 1924 into one continuous narrative.",
  "metaDescription": "Sir Francis Younghusband at AETERNUS: The Epic of Mount Everest (1926), the British Everest expeditions of 1921, 1922 and 1924 in the text of the first edition, with sixteen photographic plates and two maps.",
  "bioKicker": "Author &amp; context",
  "bioTitle": "From Murree<br>to the Himalaya",
  "bioLede": "Long before the Everest expeditions, Younghusband had crossed the mountain systems of Asia himself.",
  "blocks": [
    {
      "h": "The road into Asia",
      "p": [
        "Francis Edward Younghusband was born in 1863 at Murree, in the Punjab of British India. Educated at Clifton College and the Royal Military College, Sandhurst, he was commissioned into the 1st King’s Dragoon Guards and returned to India as a young officer.",
        "From the middle of the 1880s he turned to exploration. After travelling through Manchuria he crossed the Gobi Desert, continued westward through Chinese Turkestan and forced a passage towards India over the Muztagh Pass of the Karakoram. Further journeys through the Pamirs, where British India, Russia, Afghanistan and China approached one another, established him among the leading Asian travellers of his generation."
      ]
    },
    {
      "h": "Frontier service and Lhasa",
      "p": [
        "The Royal Geographical Society made him a Fellow while he was still in his twenties and awarded him its Founder’s Medal. He served as a political officer on the north-western approaches to India, in Hunza and Chitral, and rose within the Indian Political Department.",
        "In 1903–1904 he led the British mission to Tibet, which reached Lhasa. He afterwards served as British Resident in Kashmir before withdrawing from imperial administration."
      ]
    },
    {
      "h": "The Mount Everest Committee",
      "p": [
        "As President of the Royal Geographical Society from 1919 to 1922, and as chairman of the Mount Everest Committee formed jointly by the Society and the Alpine Club, Younghusband stood at the centre of the first British attempts upon the mountain. He did not climb it himself: he helped make the enterprise possible and interpreted it to the world.",
        "The reconnaissance of 1921 found the approach by the North Col; in 1922 men climbed higher than ever before, and an avalanche killed seven Himalayan porters; in 1924 Edward Norton reached about 28,000 feet without supplementary oxygen, and George Mallory and Andrew Irvine were last seen high on the mountain on 8 June. In 1926 Younghusband gathered the three expeditions into <i>The Epic of Mount Everest</i>. His later writings turned to religion and philosophy. He died in 1942 at Lytchett Minster, Dorset."
      ]
    }
  ],
  "facts": [
    ["Series", "Green"],
    ["Text", "English · first edition, 1926"],
    ["Print edition", "272 pages · sixteen photographic plates · two maps"],
    ["Formats", "Paperback · Hardcover · Kindle (forthcoming)"]
  ],
  "worksKicker": "The AETERNUS edition",
  "worksTitle": "The Epic of Mount Everest",
  "worksIntro": "The complete text of the first edition of 1926, read against two copies; the sixteen photographic plates of 1926, reconstructed for legibility; the two maps of the first edition, enlarged for this edition; author profile with portrait, publisher’s note and afterword. Paperback, hardcover and Kindle editions are forthcoming; ordering links will follow when available.",
  "gridClass": "single-item",
  "books": [
    {
      "cover": { "img": "cover-epic-of-mount-everest-younghusband-en-v13-20261008", "title": "The Epic<br>of Mount Everest" },
      "meta": "Exploration · Mountaineering · 1926",
      "title": "The Epic of Mount Everest (Illustrated)",
      "subtitle": "",
      "status": "Forthcoming",
      "formats": [
        {"name": "Paperback", "isbn": "978-3-67605-115-6", "price": "US list price $17.99", "links": []},
        {"name": "Hardcover", "isbn": "978-3-67605-116-3", "price": "US list price $27.99", "links": []},
        {"name": "Kindle", "isbn": "978-3-67605-117-0", "price": "US list price $8.99", "links": []}
      ],
      "modal": {
        "metadata": "AETERNUS · Green Series · 272 print pages",
        "summary": "In 1921, Mount Everest was still a fortress of unknown ridges, glaciers, and immense altitude. Britain sent an expedition not to conquer Everest, but to discover whether a way to its summit existed at all. The climbers returned in 1922 to make the first determined assault upon the mountain, and again in 1924 for the expedition that would become inseparable from the names of George Mallory and Andrew Irvine.",
        "sample": "“The mountain now stands there proud and erect and unconquered.” Drawing upon the records of all three expeditions, explorer and former Royal Geographical Society President Sir Francis Younghusband recounts the great opening campaign upon the highest mountain on Earth: reconnaissance, extreme altitude, oxygen, avalanche, endurance, and the final ascent into the clouds, from which Mallory and Irvine never returned. Published in 1926, <i>The Epic of Mount Everest</i> preserves the mountain at the moment when its summit still stood beyond certainty. Before conquest came the attempt.",
        "status": "Forthcoming · ordering links to follow"
      }
    }
  ]
});

// Robert Louis Stevenson (RLS_001-EN, Treasure Island, Cassell 1883). The printed QR code of the
// English edition points to /authors/robert-louis-stevenson/. Copy follows the edition's apparatus
// (PARATEXT_EN/ARBEIT_V1: About the Author, Back Cover). Portrait: photogravure frontispiece of
// The Letters of Robert Louis Stevenson, vol. I (Methuen, 1899). Formats not yet assigned: no ISBNs,
// no prices, no retailer links. "extras" offers the reader's downloads of the reconstructed historic imagery (01.10.2026).
module.exports.push({
  "slug": "robert-louis-stevenson",
  "name": "Robert Louis Stevenson",
  "brand": "AETERNUS",
  "monogram": "RLS",
  "dates": "1850–1894",
  "seriesClass": "",
  "preview": true,
  "previewStatus": "Annotated edition in preparation &middot; ordering links to follow",
  "sampleLabel": "About this edition",
  "portrait": {
    "file": "portrait-stevenson",
    "alt": "Robert Louis Stevenson at his writing desk, portrait reconstructed after the photogravure frontispiece of his Letters, 1899",
    "modern": true
  },
  "schema": {
    "birthDate": "1850-11-13",
    "deathDate": "1894-12-03",
    "description": "Scottish novelist, essayist, poet and traveller, author of Treasure Island, Kidnapped and Strange Case of Dr Jekyll and Mr Hyde."
  },
  "eyebrow": "Amber &middot; Youth, adventure and the shaping of character",
  "tagline": "He drew an island, and the story followed.",
  "intro": "In the summer of 1881 a painted map of an imaginary island set Stevenson writing. <i>Treasure Island</i> (1883) became one of the defining romances of the English language: the black spot, the sea cook, the stockade and the chart marked with a red cross.",
  "metaDescription": "Robert Louis Stevenson at AETERNUS: Treasure Island (Annotated), the complete Cassell text of 1883 with footnotes, glossary, gazetteer, new plates and a free portfolio of the historic illustrations.",
  "bioKicker": "Author &amp; context",
  "bioTitle": "From Edinburgh<br>to Vailima",
  "bioLede": "Born into a family of lighthouse engineers, Stevenson chose the sea of stories instead.",
  "blocks": [
    {
      "h": "Edinburgh and the family profession",
      "p": [
        "Robert Louis Stevenson was born in Edinburgh on 13 November 1850 into a distinguished Scottish family of lighthouse engineers. His father, Thomas Stevenson, expected him to enter the family profession, and he began by studying engineering at the University of Edinburgh.",
        "Literature had already claimed his deeper allegiance. In 1871 he abandoned engineering for law as a compromise with his family, qualified for the Scottish bar, and then devoted himself to writing: essays, travel books, stories, poems and novels, written on the move through Scotland, France, Switzerland and the United States."
      ]
    },
    {
      "h": "The island at Braemar",
      "p": [
        "In the summer of 1881, at Braemar, a map of an island painted with his stepson Lloyd Osbourne gave rise to a story first called <i>The Sea Cook</i>. It ran in the boys’ paper <i>Young Folks</i> under the name Captain George North before Cassell published it in book form as <i>Treasure Island</i> in 1883.",
        "The years that followed brought <i>A Child’s Garden of Verses</i>, <i>Strange Case of Dr Jekyll and Mr Hyde</i>, <i>Kidnapped</i> and <i>The Master of Ballantrae</i>."
      ]
    },
    {
      "h": "Tusitala",
      "p": [
        "In 1888 Stevenson sailed into the Pacific. In 1890 he settled at Vailima on Upolu, Samoa, where he became known as Tusitala, “the teller of tales”. He died there on 3 December 1894, aged forty-four."
      ]
    }
  ],
  "facts": [
    ["Series", "Amber"],
    ["Text", "English · Cassell first edition, 1883, unmodernised"],
    ["Apparatus", "Nearly 400 footnotes · glossary · gazetteer"],
    ["Illustrations", "Ten new plates · chart of the island"],
    ["Formats", "Paperback · Hardcover · Kindle (in preparation)"]
  ],
  "worksKicker": "The AETERNUS edition",
  "worksTitle": "Treasure Island",
  "worksIntro": "The complete text of the Cassell first edition of 1883, checked word by word against the printed page and left in Stevenson’s own spelling, dialect and punctuation; explanatory footnotes, a glossary of sea and ship terms, a gazetteer, ten new plates and a newly drawn chart of the island. Ordering links will follow when the edition is available.",
  "gridClass": "single-item",
  "extras": {
    "kicker": "For readers",
    "title": "The historic illustrations",
    "text": "The pictures that first went to sea with this story belong to its history. For readers who wish to keep them beside the book, we have reconstructed the historic imagery after period copies: free for your personal use, for framing, for cutting out, or simply for looking at. These are reconstructions, not facsimiles; faces and small details may differ from the printed originals. Every download includes a letter from the publisher.",
    "items": [
      ["The map of Treasure Island", "From the first edition of 1883, in color and in black and white, as an image and as a scalable vector file", "/assets/downloads/treasure-island/Treasure-Island_Map-1883.zip", "Download ZIP · 6 MB"],
      ["The Cassell wood engravings", "Twenty-five engravings from Cassell’s illustrated edition of 1885", "/assets/downloads/treasure-island/Treasure-Island_Cassell-Engravings-1885.zip", "Download ZIP · 22 MB"],
      ["N. C. Wyeth’s paintings", "The color plates of 1911, with cover, endpapers, and title page", "/assets/downloads/treasure-island/Treasure-Island_Wyeth-Paintings-1911.zip", "Download ZIP · 8 MB"],
      ["Printable portfolio · A4", "All forty pictures, each on its own page", "/assets/downloads/treasure-island/Treasure-Island_Historic-Pictures_Portfolio_A4.pdf", "Download PDF · 25 MB"],
      ["Printable portfolio · US Letter", "All forty pictures, each on its own page", "/assets/downloads/treasure-island/Treasure-Island_Historic-Pictures_Portfolio_US-Letter.pdf", "Download PDF · 25 MB"]
    ],
    "status": "In preparation"
  },
  "books": [
    {
      "cover": { "img": "cover-treasure-island-rls-en-20260930", "title": "Treasure<br>Island" },
      "meta": "Adventure · Sea fiction · 1883",
      "title": "Treasure Island (Annotated)",
      "subtitle": "The Complete 1883 Text with Notes, Glossary and Gazetteer",
      "status": "Forthcoming",
      "formats": [],
      "modal": {
        "metadata": "AETERNUS · Amber Series · Cassell text of 1883",
        "summary": "A sea-chest, a hidden map and the name of a dead pirate draw young Jim Hawkins from the quiet Admiral Benbow into one of literature’s great voyages. This annotated edition keeps the Cassell text of 1883 unchanged, with footnotes, glossary, gazetteer and ten new plates.",
        "sample": "At the centre stands Long John Silver: genial, dangerous, intelligent and impossible to forget, while the dead Captain Flint casts his shadow across the entire voyage. Beneath the legend lies an exact and tightly constructed novel of ships, tides, distances, divided loyalties and a boy learning to judge men under pressure.",
        "status": "Forthcoming · ordering links to follow"
      }
    }
  ]
});

// Joshua Duke (JDU_001-EN, Recollections of the Kabul Campaign, 1879 & 1880, London 1883). The printed QR code of
// the English edition points to /authors/joshua-duke/. Copy follows the edition's apparatus
// (04_PARATEXT/PARATEXT_V6: Joshua Duke - Surgeon of the Frontier, preface, back-cover text). No portrait of Duke
// is known to the publisher; the page carries none. Print and Kindle editions are not yet at Amazon: ISBNs and
// list prices only, no retailer links. A second edition in modern English follows.
module.exports.push({
  "slug": "joshua-duke",
  "name": "Joshua Duke",
  "brand": "AETERNUS",
  "monogram": "JDU",
  "dates": "1847–1920",
  "seriesClass": "series-green",
  "preview": true,
  "previewStatus": "Paperback, hardcover and Kindle",
  "sampleLabel": "About this edition",
  "portrait": {
    "file": "",
    "alt": "",
    "modern": false
  },
  "schema": {
    "description": "Medical officer of the Bengal Medical Service who accompanied the Kabul Field Force in the Second Anglo-Afghan War and wrote Recollections of the Kabul Campaign, 1879 & 1880."
  },
  "eyebrow": "Green &middot; Military, expeditions and frontiers",
  "tagline": "The Great Game seen from the road, the battlefield and the hospital tent.",
  "intro": "A medical officer of the Bengal service, Duke went into Afghanistan with the Kabul Field Force under Sir Frederick Roberts. <i>Recollections of the Kabul Campaign, 1879 &amp; 1880</i> (1883) follows the army through the occupation of Kabul, the defence of Sherpur and the march towards Kandahar.",
  "metaDescription": "Joshua Duke at AETERNUS: Recollections of the Kabul Campaign, 1879 & 1880 in the original text of 1883 and a complete Modern English Edition, with restored plates and map.",
  "bioKicker": "Author &amp; context",
  "bioTitle": "Surgeon<br>of the Frontier",
  "bioLede": "Duke did not command a brigade or determine imperial strategy. He saw what strategy required of the men who carried it out.",
  "blocks": [
    {
      "h": "A medical career in India",
      "p": [
        "Joshua Duke, 1847–1920, entered the Bengal Medical Service and spent much of his professional life within India and its frontier regions, later holding appointments in Central India and Kashmir. After retirement in 1902 he returned once more to medical service during the First World War, serving again between 1914 and 1917.",
        "His writings extended beyond military recollection into questions of diet, cholera, snakebite and other practical problems encountered during a long medical career in India, yet it was the Afghan campaign of 1879–1880 that furnished the experience from which his most enduring book arose."
      ]
    },
    {
      "h": "From Gilgit to London",
      "p": [
        "Duke began working from his notes in 1881 at Gilgit, close to the extreme northern marches of British India, and completed the manuscript after his return to Amritsar. A privately printed version appeared in 1882; Sir Frederick Roberts annotated a copy, and a number of those observations were incorporated into the London edition issued by W. H. Allen in 1883.",
        "The recollections were therefore written while the campaign was still close enough for its ground to remain more than geography and its dead more than names upon monuments."
      ]
    },
    {
      "h": "The surgeon’s testimony",
      "p": [
        "The surgeon occupies a singular place within an army: he belongs wholly to the force, moves with its columns, shares its risks and depends upon its military success, yet those who arrive before him wounded continually strip the language of campaigning back to physical fact.",
        "The volume stands beneath the memory of Lieutenant-Colonel Francis Brownlow, C.B., commanding the 72nd (Duke of Albany’s Own Highlanders) Regiment of Foot, killed at Kandahar, and Brevet-Major John Cook, V.C., of the 5th Goorkha Regiment, mortally wounded during the fighting before Kabul. Duke remembered both men as companions taken by the campaign."
      ]
    }
  ],
  "facts": [
    [
      "Series",
      "Green"
    ],
    [
      "Text",
      "Original English Edition · Modern English Edition"
    ],
    [
      "Print editions",
      "366 / 368 pages · frontispiece · seven restored plates · one map"
    ],
    [
      "Formats",
      "Paperback · Hardcover · Kindle"
    ]
  ],
  "worksKicker": "The AETERNUS editions",
  "worksTitle": "Recollections of the Kabul Campaign",
  "worksIntro": "Two complete English editions: the original wording of 1883 and a carefully modernized English edition. Both include a frontispiece, seven restored plates, a map and a publisher’s apparatus. Paperback, hardcover and Kindle; ordering links will follow when available.",
  "gridClass": "",
  "books": [
    {
      "cover": {
        "img": "cover-recollections-kabul-campaign-duke-en-20261006",
        "title": "Recollections<br>of the Kabul Campaign"
      },
      "meta": "Original English text · Military history · Afghanistan · 1883",
      "title": "Recollections of the Kabul Campaign, 1879 & 1880",
      "subtitle": "Original English Edition · complete text of 1883",
      "status": "Forthcoming",
      "formats": [
        {
          "name": "Paperback",
          "isbn": "978-3-67605-125-5",
          "price": "US list price $19.99",
          "links": []
        },
        {
          "name": "Hardcover",
          "isbn": "978-3-67605-126-2",
          "price": "US list price $29.99",
          "links": []
        },
        {
          "name": "Kindle",
          "isbn": "978-3-67605-127-9",
          "price": "US list price $9.99",
          "links": []
        }
      ],
      "modal": {
        "metadata": "AETERNUS · Green Series · Original English Edition · 366 print pages",
        "summary": "Beyond the North-West Frontier of British India lay Afghanistan: mountain kingdom, strategic barrier, and one of the great contested spaces of the nineteenth-century struggle later remembered as the Great Game. Into that country went the Kabul Field Force under Sir Frederick Roberts. Joshua Duke went with it.",
        "sample": "“The book is thoroughly readable throughout. The author seems a careful observer, and has the gift of describing what he sees.” (<i>The Spectator</i>, August 25, 1883.) A medical officer of the Bengal service, Duke witnessed a campaign fought across mountain passes, fortified heights, and hostile valleys, through the occupation of Kabul, the defense of Sherpur, and the final march southward toward Kandahar. Yet Duke was a surgeon before he was a chronicler. He knew that every advance left wounded men behind it, and that military glory acquires its meaning only when the cost is remembered beside the achievement.",
        "status": "Forthcoming · ordering links to follow"
      }
    },
    {
      "cover": {
        "img": "cover-recollections-kabul-campaign-duke-en-modern-20261007",
        "title": "Recollections<br>of the Kabul Campaign"
      },
      "meta": "Modern English Edition · Military history · Afghanistan · 1883",
      "title": "Recollections of the Kabul Campaign, 1879 & 1880 – Modern English Edition",
      "subtitle": "Complete and unabridged · carefully modernised English",
      "status": "Forthcoming",
      "formats": [
        {
          "name": "Paperback",
          "isbn": "978-3-67605-128-6",
          "price": "US list price $19.99",
          "links": []
        },
        {
          "name": "Hardcover",
          "isbn": "978-3-67605-129-3",
          "price": "US list price $29.99",
          "links": []
        },
        {
          "name": "Kindle",
          "isbn": "978-3-67605-130-9",
          "price": "US list price $9.99",
          "links": []
        }
      ],
      "modal": {
        "metadata": "AETERNUS · Green Series · Modern English Edition · 368 print pages",
        "summary": "Duke’s complete narrative in carefully modernized English, with seven restored plates, a map, and an editorial apparatus. His preface, documents, notes, and appendix retain their original wording.",
        "sample": "This edition gives Duke’s complete text in carefully modernized English; his preface and the documents he quotes appear in their original wording. Seven plates and the map of the first edition are restored for print. The editorial apparatus includes a preface, author profile, regimental register, and afterword.",
        "status": "Forthcoming · ordering links to follow"
      },
      "id": "recollections-of-the-kabul-campaign-1879-1880-modern-english-edition"
    }
  ]
});

// Sir Charles William Wilson (CWW_001-EN, From Korti to Khartum, Edinburgh and London 1885). The printed QR code of
// the English edition points to /authors/charles-william-wilson/. Copy follows the edition's apparatus
// (04_PARATEXT/CWW001_EN_PARATEXTE_V7: author profile "Soldier, Engineer, Surveyor and Servant of Empire",
// the back-cover text of 19 September 2026 and the afterword). Portrait: the Lafayette photograph from
// Sir Charles M. Watson, The Life of Major-General Sir Charles William Wilson, John Murray, London 1909 - the
// same plate the book carries. Print and Kindle editions are not yet at Amazon: ISBNs and list prices only,
// no retailer links.
module.exports.push({
  "slug": "charles-william-wilson",
  "name": "Sir Charles William Wilson",
  "brand": "AETERNUS",
  "monogram": "CWW",
  "dates": "1836–1905",
  "seriesClass": "series-green",
  "preview": true,
  "previewStatus": "Paperback, hardcover and Kindle",
  "sampleLabel": "About this edition",
  "portrait": {
    "file": "portrait-wilson",
    "alt": "Sir Charles William Wilson, photograph by Lafayette of Dublin, from Watson's Life of 1909",
    "modern": true
  },
  "schema": {
    "birthDate": "1836-03-14",
    "deathDate": "1905-10-25",
    "description": "Royal Engineer, surveyor and Chief of Intelligence of the Nile Expedition, who took command of the Desert Column after Sir Herbert Stewart was mortally wounded and made the final ascent towards Khartum."
  },
  "eyebrow": "Green · Military, expeditions and frontiers",
  "tagline": "He reached Khartum forty-eight hours too late.",
  "intro": "Royal Engineer, surveyor of Jerusalem and Chief of Intelligence of the Nile Expedition, Wilson crossed the Bayuda with the Desert Column, took command when Sir Herbert Stewart was mortally wounded, and boarded Gordon’s armed steamers for the last ascent. <i>From Korti to Khartum</i> (1885) is his own record of that march.",
  "metaDescription": "Sir Charles William Wilson at AETERNUS: From Korti to Khartum (1885), the journal of the Desert March and the last ascent towards Gordon's Khartum, in the text of the first edition with thirteen redrawn sketch plans.",
  "bioKicker": "Author &amp; context",
  "bioTitle": "The map is<br>earned before<br>it is drawn",
  "bioLede": "An officer in whom engineer, geographer, intelligence chief and field commander were one profession.",
  "blocks": [
    {
      "h": "Engineer and surveyor",
      "p": [
        "Born at Liverpool on 14 March 1836, Wilson entered the Royal Engineers at nineteen. In 1858 he became secretary to the British Boundary Commission surveying the forty-ninth parallel between the Rocky Mountains and the Pacific, where surveying itself became expeditionary work against distance.",
        "In 1864–1865 he commanded the Royal Engineers party responsible for the Ordnance Survey of Jerusalem, work that transformed the modern cartography of the city and placed British geographical investigation in Palestine on a scientific footing."
      ]
    },
    {
      "h": "Intelligence and diplomacy",
      "p": [
        "After returning to Britain he served in the Topographical Department of the War Office and later in the Intelligence Department as Assistant Quartermaster-General, organising the geographical and political knowledge on which British military planning increasingly depended.",
        "Special missions and boundary commissions in the Balkans and the Ottoman Empire followed; from 1879 to 1882 he was British Consul-General in Anatolia. When Britain intervened in Egypt in 1882 he accompanied Sir Garnet Wolseley’s expedition."
      ]
    },
    {
      "h": "The Desert Column",
      "p": [
        "Wilson joined the Nile Expedition of 1884–1885 as Chief of Intelligence and went with the Desert Column across the Bayuda. At Abu Klea on 17 January 1885 the British square was penetrated and closed again; two days later, near Abu Kru, Sir Herbert Stewart was mortally wounded and command passed without warning to Wilson, with some fourteen hundred exhausted men still short of the Nile.",
        "He brought the column to the river at Gubat, then went upstream himself aboard the steamers <i>Bordein</i> and <i>Talahawiyeh</i>, four days under rifle and artillery fire. On the afternoon of 28 January Khartum came into view. The Mahdist banners stood over the city; it had fallen in the early hours of 26 January, and Gordon was dead."
      ]
    }
  ],
  "facts": [
    ["Series", "Green"],
    ["Text", "English · first edition, Edinburgh and London 1885"],
    ["Print edition", "220 pages · frontispiece · thirteen redrawn sketch plans · two Admiralty plates"],
    ["Formats", "Paperback · Hardcover · Kindle (forthcoming)"]
  ],
  "worksKicker": "The AETERNUS edition",
  "worksTitle": "From Korti to Khartum",
  "worksIntro": "The complete text of the first edition of 1885, read word by word against the page images of two copies of that printing. All thirteen sketch plans of the first edition have been drawn afresh from it, line for line, with every departure named in the edition; two Admiralty plates of the Gardner gun, a frontispiece portrait of Sir Herbert Stewart and the author’s own portrait accompany them. Preface, author profile, a register of the regiments and corps of the Desert Column and a publisher’s afterword complete the volume. Paperback, hardcover and Kindle editions are forthcoming; ordering links will follow when available.",
  "gridClass": "single-item",
  "books": [
    {
      "cover": { "img": "cover-from-korti-to-khartum-wilson-en-20261006", "title": "From Korti<br>to Khartum" },
      "meta": "Military history · Sudan · 1885",
      "title": "From Korti to Khartum (Illustrated)",
      "subtitle": "The Diary of the Desert Column and the Last March to Khartum, 1884–1885",
      "status": "Forthcoming",
      "formats": [
        {"name": "Paperback", "isbn": "978-3-67605-134-7", "price": "US list price $17.99", "links": []},
        {"name": "Hardcover", "isbn": "978-3-67605-135-4", "price": "US list price $27.99", "links": []},
        {"name": "Kindle", "isbn": "978-3-67605-136-1", "price": "US list price $9.99", "links": []}
      ],
      "modal": {
        "metadata": "AETERNUS · Green Series · 220 print pages",
        "summary": "Sudan, 1885. Khartum is besieged and time is running out. Across the Bayuda Desert the British Desert Column drives towards the Nile in a desperate attempt to reach General Gordon. Among its officers is Sir Charles William Wilson, Royal Engineer, intelligence chief and, after the mortal wounding of Sir Herbert Stewart, commander in the field.",
        "sample": "“The record of one of the most remarkable enterprises in military history.” (<i>The Times</i>.) He crosses the desert with the Camel Corps, fights through Abu Klea and Abu Kru, reaches the Nile and boards Gordon’s armed steamers for the final ascent towards Khartum. He sees the city on 28 January 1885. It has fallen two days before. <i>From Korti to Khartum</i> is Wilson’s first-hand record of one of the Victorian Army’s hardest and most tragic expeditionary campaigns: a narrative of intelligence, desert warfare, logistics, command and the relentless contest between distance and time.",
        "status": "Forthcoming · ordering links to follow"
      }
    }
  ]
});

// Grey Owl (AB_001-EN, The Men of the Last Frontier, London, Country Life Limited, 1931). The printed QR code of
// the English edition points to /authors/grey-owl/. All copy is the publisher's wording from
// 06_PARATEXT_EN/06_EN_SATZFASSUNG_V2/PARATEXTE_EN_SATZFASSUNG_V2.md, shortened by whole paragraphs only:
// "About the Author" (biography, complete), "Short Author Portrait" (intro), "Back-Cover Copy"
// (tagline, summary, sample) and "Product Description" (meta description, works intro). Portrait: the photograph
// of the first edition, the same plate the book carries (manuscript.json author_portrait). The frontispiece made
// for the edition is not used here. Not yet published: ISBNs and list prices only, no retailer links. Publisher 08.10.2026: GBP and EUR only,
// no USD price until US sales begin on 1 January 2027; the e-book (USD price only) shows no price line.
module.exports.push({
  "slug": "grey-owl",
  "name": "Grey Owl",
  "brand": "AETERNUS",
  "monogram": "GO",
  "dates": "1888–1938",
  "seriesClass": "series-green",
  "preview": true,
  "previewStatus": "Paperback, hardcover and e-book forthcoming · ordering links to follow",
  "sampleLabel": "About this edition",
  "portrait": {
    "file": "portrait-grey-owl",
    "alt": "Grey Owl (Archibald Stansfeld Belaney), photograph from the first edition, 1931",
    "modern": true
  },
  "schema": {
    "birthDate": "1888-09-18",
    "deathDate": "1938-04-13",
    "description": "Grey Owl (1888–1938) was the literary name and public identity of Archibald Stansfeld Belaney, an English-born writer, trapper and conservationist who emigrated to Canada as a young man and spent much of his adult life in the northern wilderness."
  },
  "eyebrow": "Green · Military, expeditions and frontiers",
  "tagline": "The frontier was closing. The wilderness remained.",
  "intro": "Grey Owl (1888–1938) was the literary name and public identity of Archibald Stansfeld Belaney, an English-born writer, trapper and conservationist who emigrated to Canada as a young man and spent much of his adult life in the northern wilderness.",
  "metaDescription": "Grey Owl’s The Men of the Last Frontier is a classic portrait of the old Canadian bush at the moment when the age of trappers, wilderness guides and remote northern travel was beginning to disappear.",
  "bioKicker": "Author &amp; context",
  "bioTitle": "The Man,<br>the Mask, and<br>the Wilderness",
  "bioLede": "Grey Owl must therefore be read on two levels at once. The public identity demands scrutiny. The writing demands judgement of its own.",
  "blocks": [
    {
      "h": "About the Author",
      "p": [
        "Grey Owl became one of the most celebrated voices of Canadian wilderness literature during the years between the two world wars. Through books, public lectures and his highly visible work for the protection of the beaver, he came to embody for thousands of readers a disappearing northern world of forest, lake, animal life and old bushcraft.",
        "The public figure was compelling. Grey Owl appeared as a man formed by the wilderness itself: grave, weathered, eloquent, dressed in a manner associated with the Indian north and speaking with authority about animals, forests and the destruction advancing into both.",
        "Behind that figure stood Archibald Stansfeld Belaney. He had been born in England in 1888. The fact became widely known only after his death in 1938 and permanently altered the history of his reputation.",
        "Belaney had emigrated to Canada as a young man and deliberately entered the world he had imagined from afar. He did not remain a casual visitor. The northern country became his life. He learned trapping, canoe travel, guiding, hunting and the practical disciplines demanded by long residence beyond settled districts. He formed close relationships within Indian communities and gradually fashioned for himself the identity under which he would later become famous.",
        "That identity was false in an important respect. Grey Owl represented himself publicly as a man of Indian ancestry when he was not. The matter cannot be reduced to a theatrical pseudonym or harmless literary disguise. His claimed origin formed part of the authority with which he appeared before audiences and readers.",
        "Yet the disclosure did not make the wilderness experience contained in his books imaginary. This is what makes Grey Owl a more difficult figure than either worship or dismissal permits.",
        "Archibald Belaney was English by birth. Grey Owl was constructed. But the years in the Canadian bush were real. The winters were real. The trapping was real. The canoe routes were real. The animals were real. And the transformation of the man who had once killed beaver into one of their most famous defenders was real as well.",
        "The distinction matters because literature ultimately rests upon more than biography. An author may deceive about himself and still observe the outer world with extraordinary accuracy. Conversely, an impeccable biography does not guarantee a sentence worth preserving.",
        "Grey Owl must therefore be read on two levels at once. The public identity demands scrutiny. The writing demands judgement of its own.",
        "His early life in Canada was shaped by the trapper’s existence, a form of life combining independence with severe economic dependence. The trapper seemed free because he moved alone across vast country, yet his livelihood ultimately depended upon distant markets whose demands reached even the remotest cabin. Fur prices, game populations and the success or failure of a season could determine whether months of labour had produced prosperity or hardship.",
        "Such a life encouraged extraordinary practical knowledge. A competent trapper needed to understand water, weather, tracks, animal behaviour, routes, timber, fire, equipment and his own physical limits. Romantic literature sometimes turned the wilderness man into a creature of instinct; in reality, survival depended upon accumulated technique. Grey Owl possessed much of that technique.",
        "Yet familiarity with the trap line gradually produced a conclusion that would alter his life. He became increasingly troubled by the destruction of the beaver and by the wider assumption that wildlife existed principally to be converted into revenue. This transition was neither immediate nor abstract. It arose from proximity. The more intimately he came to know individual animals, the less satisfactory it became to regard them merely as pelts awaiting harvest. His association with Anahareo played an important part in this change, and the beavers which entered their lives eventually became central to Grey Owl’s public mission.",
        "The former trapper began to write as a defender. From this transformation grew the Grey Owl known to the wider world: author, lecturer and conservationist, a man whose appeal lay partly in the paradox that he knew the destructive machinery of the trap line from within.",
        "His message found an audience because it arrived at the right historical moment. North America had already begun to reckon with the consequences of uncontrolled exploitation. The great nineteenth-century assumption of inexhaustibility had been shaken by vanished passenger pigeons, diminished bison herds, devastated forests and depleted wildlife populations. Conservation was becoming not merely the concern of naturalists but a question of national inheritance.",
        "Grey Owl brought another voice to that argument. He was not Theodore Roosevelt. He was not Ernest Thompson Seton. He was not John Muir. His country was different, his temperament different and his literary manner his own. Yet he belonged unmistakably to the broad North American movement by which wilderness ceased to be seen solely as an obstacle awaiting conquest and began also to be regarded as an inheritance capable of destruction.",
        "The significance of this change can scarcely be overstated. For centuries the frontier had moved under one commanding assumption: more land lay ahead. Once the frontier began to close, another question arose. What should remain?",
        "Grey Owl answered through animals and landscape rather than policy. He wanted the beaver alive in its pond, the forest functioning as forest and the young reader capable of imagining wild country as something more than unused acreage.",
        "His method possessed considerable theatrical power, and therein lay both his effectiveness and the central problem of his reputation. Grey Owl understood the symbolic force of his own persona. He became, in effect, one of the characters in his conservation story.",
        "After his death, when the English origins of Archibald Belaney became widely known, that persona could no longer be accepted at face value. The revelation was severe because the public identity had been integral to the message.",
        "Some readers therefore rejected Grey Owl altogether. Others attempted to excuse what could not reasonably be excused. Neither response is necessary. The harder judgement is also the more useful one.",
        "Grey Owl’s assumed ancestry was false. His conservation work was consequential. His northern experience was substantial. His literary voice was distinctive. His books remain documents of a remarkable life, but they must be read with knowledge of the distance between the man and the legend he created around himself.",
        "That distance need not destroy the work. In a strange sense, it makes the story still more characteristic of the frontier. The frontier has always attracted men seeking another life. Some changed occupation, some name, some nationality, some allegiance; others attempted something more radical and remade themselves entirely.",
        "Archibald Belaney crossed the Atlantic and went farther than most. He did not merely enter the wilderness. He attempted to become the man he believed belonged there.",
        "The result was compromised by deception, yet from that compromised life came writing which helped persuade thousands that the wilderness was worth preserving. History rarely offers cleaner ironies."
      ]
    }
  ],
  "facts": [
    [
      "Series",
      "Green"
    ],
    [
      "Text",
      "English · first edition, London, Country Life Limited, 1931"
    ],
    [
      "Print edition",
      "316 pages · 6 × 9 in"
    ],
    [
      "Formats",
      "Paperback · Hardcover · E-Book (forthcoming)"
    ]
  ],
  "worksKicker": "The AETERNUS edition",
  "worksTitle": "The Men of the Last Frontier",
  "worksIntro": "Drawing upon years spent in the Canadian wilderness, Grey Owl presents a world of canoe routes, trap lines, snow, forest, animal life and men whose survival depended upon skill rather than comfort. At the same time, the book reveals the beginnings of the conservation philosophy that would later make its author internationally famous.",
  "gridClass": "single-item",
  "books": [
    {
      "cover": {
        "img": "cover-men-of-the-last-frontier-grey-owl-en-20261008",
        "title": "The Men of the<br>Last Frontier"
      },
      "meta": "Wilderness · Canada · 1931",
      "title": "The Men of the Last Frontier",
      "subtitle": "",
      "status": "Forthcoming",
      "formats": [
        {
          "name": "Paperback",
          "isbn": "978-3-67605-141-5",
          "price": "List price £13.99 · €15.99",
          "links": []
        },
        {
          "name": "Hardcover",
          "isbn": "978-3-67605-142-2",
          "price": "List price £21.99 · €25.99",
          "links": []
        },
        {
          "name": "E-Book",
          "isbn": "978-3-67605-143-9",
          "links": []
        }
      ],
      "modal": {
        "metadata": "AETERNUS · Amber Series · 316 print pages",
        "summary": "Beyond the last road lay another Canada. It was a country of forest and muskeg, rivers and cold lakes, trap lines, winter camps, and long distances traveled by canoe, snowshoe, and dog team. Men who lived there depended less upon possessions than upon judgment: the ability to read weather, follow a trail, repair what had broken, and endure what could not be avoided.",
        "sample": "Grey Owl knew that world from within. In <i>The Men of the Last Frontier</i> he records the trappers, guides, woodsmen, and Indian figures of the northern bush at the very moment when their old world was beginning to recede before roads, markets, and modern settlement. Yet beneath the portraits lies another story: the awakening conviction that the wilderness itself was not inexhaustible. The former trapper who would become one of Canada’s most famous voices for wildlife conservation here stands between two ages—the old frontier of taking and the emerging ethic of preservation. A rugged, elegiac portrait of men, animals, and a northern country approaching the end of an era. The frontier was closing. The wilderness remained.",
        "status": "Forthcoming · ordering links to follow"
      }
    }
  ]
});
