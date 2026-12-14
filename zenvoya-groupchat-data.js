/* Zenvoya group-chat prototype — data.
   Single source of truth for people, cities, places, flights and cart seed.
   Loaded before zenvoya-groupchat.js. */

/* ───────── People ───────── */
const ME = { id: 'me', name: 'George', initial: 'G', color: '#000000' };
const FRIENDS = [
  { id: 'maya',  name: 'Maya Chen',      initial: 'M', color: '#00b8ff', loc: 'San Francisco, CA', status: 'Planning Japan together',      shared: '2 shared trips  ·  3 shared chats', since: 'September 2026', activity: 'Maya added Kyoto food tour to Japan in spring' },
  { id: 'alex',  name: 'Alex Rivera',    initial: 'A', color: '#6ea90f', loc: 'Austin, TX',        status: 'Ready for the next adventure', shared: '1 shared trip  ·  2 shared chats',  since: 'August 2026',    activity: 'Alex saved Park Güell to Onsite 2026' },
  { id: 'priya', name: 'Priya Shah',     initial: 'P', color: '#ff3b30', loc: 'New York, NY',      status: 'Always finding the best food', shared: '2 shared trips  ·  2 shared chats', since: 'June 2026',      activity: 'Priya reviewed Tsukiji Outer Market' },
  { id: 'james', name: 'James Wilson',   initial: 'J', color: '#007aff', loc: 'London, UK',        status: 'Weekend escape enthusiast',    shared: '1 shared trip  ·  1 shared chat',   since: 'May 2026',       activity: 'James booked a weekend in Lisbon' },
  { id: 'sofia', name: 'Sofia Martinez', initial: 'S', color: '#944c32', loc: 'Barcelona, Spain',  status: 'Collecting little moments',    shared: '1 shared trip  ·  2 shared chats',  since: 'March 2026',     activity: 'Sofia shared El Born Tapas with you' },
  { id: 'noah',  name: 'Noah Kim',       initial: 'N', color: '#34c759', loc: 'Seattle, WA',       status: 'Mountains over meetings',      shared: '1 shared trip  ·  1 shared chat',   since: 'January 2026',   activity: 'Noah added Gullfoss Waterfall to Iceland' },
];
FRIENDS.forEach(f => { f.photo = `images/figma/friend-${f.id}.jpg`; });
/* Trips each friend shares with you (shown in Friend detail). Counts match their "shared trips" line. */
Object.entries({ maya: ['tokyo', 'kyoto'], alex: ['barcelona'], priya: ['tokyo', 'lisbon'], james: ['lisbon'], sofia: ['barcelona'], noah: ['reykjavik'] })
  .forEach(([id, trips]) => { FRIENDS.find(f => f.id === id).trips = trips; });
/* Pending friend requests (Friends page → Requests). Approving one moves the person into FRIENDS. */
const REQUESTS = [
  { id: 'kenji', name: 'Kenji Tanaka', initial: 'K', color: '#5856d6', loc: 'Tokyo, Japan', mutual: '3 mutual friends', when: '5 hours ago' },
  { id: 'emma', name: 'Emma Davis', initial: 'E', color: '#ff9500', loc: 'Chicago, IL', mutual: 'Maya Chen is a mutual friend', when: '2 days ago' },
  { id: 'lena', name: 'Lena Fischer', initial: 'L', color: '#af52de', loc: 'Berlin, Germany', mutual: 'Alex Rivera is a mutual friend', when: '1 week ago' },
];
const personById = id => (id === 'me' ? ME : FRIENDS.find(f => f.id === id));

/* ───────── Places ─────────
   [id, name, area, emoji, photo file (images/locations/) or null, lng, lat, category, meta, hours, time to spend, description, good to know] */
const P = (id, name, area, emoji, img, lng, lat, cat, meta, hours, time, desc, good, extra) =>
  ({ id, name, area, emoji, img: img ? 'images/locations/' + img : null, ll: [lng, lat], cat, meta, hours, time, desc, good, extra: !!extra });

const CITIES = {
  tokyo: {
    id: 'tokyo', name: 'Tokyo', country: 'Japan', flag: '🇯🇵', days: 7, code: 'NRT', airport: 'Narita International Airport (NRT)',
    img: 'images/figma/trip-tokyo.jpg', airportImg: 'images/locations/narita-airport.jpg', currency: '¥',
    photos: [
      { img: 'images/figma/trip-tokyo.jpg', name: 'Tokyo Tower', desc: 'The red-and-white tower rising above the trees of Shiba Park.' },
      { img: 'images/figma/tokyo-gallery-2.jpg', name: 'Tokyo Skytree in spring', desc: 'Pink blossoms frame the Skytree on a clear morning in Sumida.' },
      { img: 'images/figma/tokyo-gallery-3.jpg', name: 'The city at blue hour', desc: 'Office towers and taillights along a wide avenue just after sunset.' },
      { img: 'images/figma/tokyo-gallery-4.jpg', name: 'Ameyoko market', desc: 'The gateway to Ameya-Yokochō, Ueno’s open-air market street.' },
      { img: 'images/figma/tokyo-gallery-5.jpg', name: 'Ginza at night', desc: 'Lit shopfronts and evening traffic on Ginza’s main street.' },
    ],
    blurb: 'Explore Tokyo’s ancient temples, neon-lit streets, and unforgettable food.',
    places: [
      P('sensoji', 'Sensō-ji Temple', 'Asakusa', '⛩️', 'senso-ji-temple.jpg', 139.7967, 35.7148, 'spot', 'Buddhist temple · Free entry', 'Daily, 6:00–17:00', '60–90 minutes', 'Tokyo’s oldest temple, reached through the lantern-hung Kaminarimon gate and a street of snack stalls.', 'Go early · Free entry · Busy on weekends'),
      P('meiji', 'Meiji Shrine', 'Harajuku', '🌳', 'meiji-shrine.jpg', 139.6993, 35.6764, 'spot', 'Shinto shrine · Free entry', 'Daily, sunrise–sunset', '45–60 minutes', 'A quiet forest shrine a few minutes from Harajuku station, with wide gravel paths under tall cedars.', 'Free entry · Shaded walk · Near Omotesandō'),
      P('shibuya', 'Shibuya Crossing', 'Shibuya', '🚦', 'shibuya-crossing.jpg', 139.7005, 35.6595, 'spot', 'Landmark · Free', 'Open 24 hours', '30 minutes', 'The famous scramble crossing, best watched from above at dusk when the screens light up.', 'Best at dusk · Free · Great for photos'),
      P('teamlab', 'teamLab Planets', 'Toyosu', '🎨', 'teamlab-planets.jpg', 139.7898, 35.6491, 'spot', 'Digital art museum · ¥3,800 per person', 'Daily, 9:00–22:00', '90 minutes', 'Walk barefoot through rooms of water, light and mirrors in this immersive art museum.', 'Book ahead · Wear shorts · Barefoot inside'),
      P('akihabara', 'Akihabara', 'Chiyoda', '🎮', 'akihabara.jpg', 139.7745, 35.7023, 'spot', 'Electronics district · Free', 'Shops, 10:00–20:00', '1–2 hours', 'Multi-storey arcades, anime shops and electronics stores packed into a few bright blocks.', 'Arcades · Retro games · Open late'),
      P('omotesando', 'Omotesandō', 'Shibuya', '🛍️', 'omotesando.jpg', 139.7123, 35.6652, 'spot', 'Shopping avenue · Free', 'Shops, 11:00–20:00', '1–2 hours', 'A tree-lined avenue of flagship stores and cafés, with small backstreets worth wandering.', 'Architecture · Cafés · Near Meiji Shrine'),
      P('tsukiji', 'Tsukiji Outer Market', 'Tsukiji', '🍣', 'tsukiji-outer-market.jpg', 139.7707, 35.6655, 'food', 'Japanese · Seafood · ¥2,000–4,000 per person', 'Daily, 5:00–14:00', '60–90 minutes', 'Rows of stalls selling fresh sushi, tamagoyaki and grilled seafood. Come hungry and come early.', 'Cash helps · Closed some Wednesdays · Best before 10:00'),
      P('goldengai', 'Shinjuku Golden Gai', 'Shinjuku', '🍺', 'shinjuku-golden-gai.jpg', 139.7046, 35.6940, 'food', 'Bars · Izakaya · ¥2,000–3,000 per person', 'Daily, 19:00–late', '1–2 hours', 'Six narrow alleys of tiny bars, each seating a handful of people. Good for a late drink and a snack.', 'Cover charges common · Tiny bars · Evenings only'),
      P('ramenx', 'Ramen X', 'Ginza', '🍜', null, 139.7650, 35.6717, 'food', 'Japanese · Ramen · ¥1,000–2,000 per person', 'Daily, 11:00–22:00', '45–60 minutes', 'A cozy ramen stop in Tokyo, with rich broth, springy noodles and comforting bowls topped with chashu and a soft-boiled egg.', 'Dine-in · Counter seating · Great for a quick lunch', true),
      /* Shopping spots Zoya suggests in the Japan trip chat; not saved to the trip until the user saves them */
      P('ginza', 'Ginza', 'Chūō', '🛍️', null, 139.7690, 35.6745, 'spot', 'Shopping district · Free', 'Shops, 11:00–20:00', '2–3 hours', 'Department stores, flagship boutiques and Japanese craft shops along wide avenues. The main street closes to cars on weekend afternoons.', 'Car-free on weekends · Tax-free shopping · Food halls in the basements', true),
      P('ameyoko', 'Ameyoko Market', 'Ueno', '🏮', null, 139.7745, 35.7105, 'spot', 'Street market · Free', 'Daily, 10:00–20:00', '1–2 hours', 'A busy market street under the train tracks between Ueno and Okachimachi, selling snacks, sneakers, cosmetics and dried goods.', 'Cash helps · Busy on weekends · Great street snacks', true),
      P('takeshita', 'Takeshita Street', 'Harajuku', '🍭', null, 139.7036, 35.6716, 'spot', 'Shopping street · Free', 'Shops, 10:00–20:00', '1 hour', 'A narrow pedestrian street of youth fashion, crêpe stands and kawaii accessory shops, right across from Harajuku station.', 'Crowded on weekends · Try a crêpe · Near Meiji Shrine', true),
    ],
    recs: {
      spots: [['Tsukiji food walk', 'Tsukiji · 3 hours', 'Est. ¥9,000 / person', 'tsukiji', 'images/figma/rec-tsukiji-food-walk.jpg'], ['Tokyo skyline at sunset', 'Shibuya · 1–2 hours', 'Est. ¥3,000 / person', 'shibuya', 'images/figma/rec-tokyo-skyline-at-sunset.jpg']],
      social: [['Sushi-making class', 'Shinjuku · 2 hours', 'Est. ¥12,000 / person', 'goldengai', 'images/figma/rec-sushi-making-class.jpg'], ['Asakusa culture walk', 'Asakusa · 2 hours', 'Est. ¥6,000 / person', 'sensoji', 'images/figma/rec-asakusa-culture-walk.jpg'], ['Shinjuku evening food tour', 'Shinjuku · 3 hours', 'Est. ¥13,000 / person', 'akihabara', 'images/figma/rec-shinjuku-evening-food-tour.jpg'], ['Traditional tea ceremony', 'Ueno · 1 hour', 'Est. ¥5,000 / person', 'meiji', 'images/figma/rec-traditional-tea-ceremony.jpg']],
    },
  },
  kyoto: {
    id: 'kyoto', heroName: 'Kiyomizu-dera pagoda', heroDesc: 'The vermilion three-storey pagoda at Kiyomizu-dera, above the trees of Higashiyama.', name: 'Kyoto', country: 'Japan', flag: '🇯🇵', days: 7, code: 'KIX', airport: 'Kansai International Airport (KIX)',
    img: 'images/figma/trip-kyoto.jpg', airportImg: 'images/locations/kansai-airport.jpg', currency: '¥',
    blurb: 'Wander Kyoto’s golden temples, bamboo groves, and lantern-lit teahouse lanes.',
    places: [
      P('kinkakuji', 'Kinkaku-ji', 'Kita', '🏯', 'kinkaku-ji.jpg', 135.7292, 35.0394, 'spot', 'Zen temple · ¥500 per person', 'Daily, 9:00–17:00', '45–60 minutes', 'The Golden Pavilion, a gold-leaf temple reflected in a still pond and ringed by a strolling garden.', 'Go at opening · Cash only · No interior access'),
      P('fushimi', 'Fushimi Inari Shrine', 'Fushimi', '⛩️', 'fushimi-inari-shrine.jpg', 135.7727, 34.9671, 'spot', 'Shinto shrine · Free entry', 'Open 24 hours', '2–3 hours', 'Thousands of vermilion torii gates climbing a wooded hillside. The crowds thin out the higher you go.', 'Free entry · Lots of stairs · Quiet after dark'),
      P('arashiyama', 'Arashiyama Bamboo Grove', 'Arashiyama', '🎋', 'arashiyama-bamboo-grove.jpg', 135.6713, 35.0170, 'spot', 'Nature walk · Free', 'Open 24 hours', '60 minutes', 'A path through towering bamboo on Kyoto’s western edge, close to river views and temple gardens.', 'Best before 8:00 · Free · Pair with Tenryū-ji'),
      P('gion', 'Gion District', 'Higashiyama', '🏮', 'gion-district.jpg', 135.7751, 35.0037, 'food', 'Japanese · Kaiseki & teahouses · ¥4,000–8,000 per person', 'Evenings, 17:00–22:00', '2 hours', 'Wooden teahouses and lantern-lit lanes, with small restaurants serving seasonal Kyoto dishes.', 'Reserve dinner · No photos on private lanes · Evenings'),
    ],
  },
  paris: {
    id: 'paris', name: 'Paris', country: 'France', flag: '🇫🇷', days: 5, code: 'CDG', airport: 'Paris Charles de Gaulle Airport (CDG)',
    img: 'images/trips/paris.jpg', airportImg: 'images/locations/charles-de-gaulle-airport.jpg', currency: '€',
    blurb: 'See Paris through its museums, riverside walks, and corner cafés.',
    places: [
      P('eiffel', 'Eiffel Tower', '7th arr.', '🗼', 'eiffel-tower.jpg', 2.2945, 48.8584, 'spot', 'Landmark · €29 to the summit', 'Daily, 9:30–23:00', '2 hours', 'The iron tower over the Champ de Mars, with city views from three levels and lights on the hour after dark.', 'Book a time slot · Stairs are cheaper · Sparkles hourly'),
      P('louvre', 'Louvre Museum', '1st arr.', '🖼️', 'louvre-museum.jpg', 2.3376, 48.8606, 'spot', 'Art museum · €22 per person', 'Wed–Mon, 9:00–18:00', '3 hours', 'The world’s largest art museum, home to the Mona Lisa and miles of galleries in a former palace.', 'Closed Tuesdays · Book ahead · Enter via Carrousel'),
      P('montmartre', 'Montmartre', '18th arr.', '🎨', 'montmartre.jpg', 2.3431, 48.8867, 'spot', 'Neighborhood · Free', 'Open all day', '2 hours', 'A hilltop village of steep lanes, artists’ squares and the white domes of Sacré-Cœur.', 'Hilly · Great at sunset · Watch your pockets'),
      P('champs', 'Champs-Élysées', '8th arr.', '🛍️', 'champs-elysees.jpg', 2.3078, 48.8698, 'spot', 'Avenue · Free', 'Shops, 10:00–20:00', '1–2 hours', 'The broad avenue running from Place de la Concorde up to the Arc de Triomphe.', 'Flagship stores · Arc rooftop view · Busy evenings'),
      P('seine', 'Seine River Cruise', 'Port de la Bourdonnais', '🚢', 'seine-river-cruise.jpg', 2.2970, 48.8600, 'spot', 'Boat tour · €17 per person', 'Daily, 10:00–22:30', '60 minutes', 'An hour on the water past Notre-Dame, the Louvre and the bridges of central Paris.', 'Go at dusk · Sit on top deck · No booking needed'),
      P('marais', 'Le Marais', '4th arr.', '🥐', 'le-marais.jpg', 2.3622, 48.8579, 'food', 'French · Bakeries & bistros · €15–30 per person', 'Daily, 8:00–22:00', '2 hours', 'Medieval lanes filled with bakeries, falafel counters and small bistros around Place des Vosges.', 'Open Sundays · Falafel on Rue des Rosiers · Walkable'),
      P('stgermain', 'Saint-Germain', '6th arr.', '☕', 'saint-germain.jpg', 2.3338, 48.8539, 'food', 'French · Cafés · €10–25 per person', 'Daily, 7:30–23:00', '90 minutes', 'Left Bank café terraces, bookshops and chocolate makers a short walk from the river.', 'Terrace seating · Pricey coffee · Good people-watching'),
    ],
  },
  rome: {
    id: 'rome', name: 'Rome', country: 'Italy', flag: '🇮🇹', days: 4, code: 'FCO', airport: 'Leonardo da Vinci–Fiumicino Airport (FCO)',
    img: 'images/trips/rome.jpg', airportImg: 'images/locations/fiumicino-airport.jpg', currency: '€',
    blurb: 'Trace Rome’s ancient ruins, baroque fountains, and trattoria-lined lanes.',
    places: [
      P('colosseum', 'Colosseum', 'Celio', '🏛️', 'colosseum.jpg', 12.4922, 41.8902, 'spot', 'Ancient site · €18 per person', 'Daily, 8:30–19:00', '2 hours', 'The vast Roman amphitheatre, with the Forum and Palatine Hill on the same ticket.', 'Book ahead · Bring water · Combined ticket'),
      P('trevi', 'Trevi Fountain', 'Trevi', '⛲', 'trevi-fountain.jpg', 12.4833, 41.9009, 'spot', 'Landmark · Free', 'Open 24 hours', '30 minutes', 'Rome’s grandest fountain, carved into the back of a palace. Toss a coin to come back.', 'Go early or late · Free · Very crowded midday'),
      P('vatican', 'Vatican Museums', 'Vatican City', '🖼️', 'vatican-museums.jpg', 12.4536, 41.9065, 'spot', 'Art museum · €20 per person', 'Mon–Sat, 8:00–19:00', '3 hours', 'Centuries of papal collections ending in the Sistine Chapel.', 'Closed Sundays · Cover shoulders · Book ahead'),
      P('trastevere', 'Trastevere', 'Trastevere', '🍝', 'trastevere.jpg', 12.4700, 41.8897, 'food', 'Italian · Trattorias · €20–35 per person', 'Daily, 12:00–23:00', '2 hours', 'Ivy-covered lanes across the river, full of trattorias serving carbonara and cacio e pepe.', 'Dinner after 20:00 · Cobblestones · Lively at night'),
    ],
  },
  barcelona: {
    id: 'barcelona', name: 'Barcelona', country: 'Spain', flag: '🇪🇸', days: 5, code: 'BCN', airport: 'Barcelona–El Prat Airport (BCN)',
    img: 'images/trips/barcelona.jpg', airportImg: 'images/locations/barcelona-el-prat-airport.jpg', currency: '€',
    blurb: 'Mix Gaudí landmarks, beach afternoons, and late tapas in Barcelona.',
    places: [
      P('sagrada', 'Sagrada Família', 'Eixample', '⛪', 'sagrada-familia.jpg', 2.1744, 41.4036, 'spot', 'Basilica · €26 per person', 'Daily, 9:00–20:00', '90 minutes', 'Gaudí’s unfinished basilica, with a forest of stone columns and stained glass that floods the nave with color.', 'Book ahead · Go in the afternoon light · Towers extra'),
      P('guell', 'Park Güell', 'Gràcia', '🦎', 'park-guell.jpg', 2.1527, 41.4145, 'spot', 'Park · €10 per person', 'Daily, 9:30–19:30', '90 minutes', 'A hillside park of mosaic benches, gingerbread gatehouses and wide views over the city.', 'Timed entry · Uphill walk · Best in the morning'),
      P('barceloneta', 'Barceloneta Beach', 'Barceloneta', '🏖️', 'barceloneta-beach.jpg', 2.1925, 41.3784, 'spot', 'Beach · Free', 'Open all day', '2 hours', 'The city’s main beach, lined with a promenade, chiringuitos and seafood restaurants.', 'Free · Busy in summer · Watch your bag'),
      P('elborn', 'El Born Tapas', 'El Born', '🍤', 'el-born-tapas.jpg', 2.1823, 41.3851, 'food', 'Spanish · Tapas · €20–35 per person', 'Daily, 13:00–24:00', '2 hours', 'Standing-room tapas bars in medieval lanes, pouring vermouth and passing plates over the counter.', 'Eat late · Order at the bar · Cash handy'),
    ],
  },
  lisbon: {
    id: 'lisbon', name: 'Lisbon', country: 'Portugal', flag: '🇵🇹', days: 4, code: 'LIS', airport: 'Humberto Delgado Airport (LIS)',
    img: 'images/trips/lisbon.jpg', airportImg: 'images/locations/lisbon-airport.jpg', currency: '€',
    blurb: 'Climb Lisbon’s hills for castle views, fado nights, and a day in Sintra.',
    places: [
      P('alfama', 'Alfama & São Jorge Castle', 'Alfama', '🏰', 'alfama-castle.jpg', -9.1335, 38.7139, 'spot', 'Castle · €15 per person', 'Daily, 9:00–21:00', '2 hours', 'Lisbon’s oldest quarter, climbing in tiled alleys up to castle ramparts above the river.', 'Steep streets · Tram 28 stops nearby · Sunset views'),
      P('pena', 'Pena Palace, Sintra', 'Sintra', '🏯', 'pena-palace-sintra.jpg', -9.3906, 38.7876, 'spot', 'Palace · €20 per person', 'Daily, 9:30–18:30', 'Half day', 'A yellow-and-red hilltop palace in the forests of Sintra, 40 minutes from Lisbon by train.', 'Book a time slot · Bus 434 from station · Cooler than Lisbon'),
      P('fado', 'Fado in Alfama', 'Alfama', '🎶', 'fado-in-alfama.jpg', -9.1300, 38.7114, 'food', 'Portuguese · Dinner & live fado · €35–50 per person', 'Daily, 19:30–24:00', '2–3 hours', 'Candlelit taverns where dinner pauses for singers and the Portuguese guitar.', 'Reserve ahead · Quiet during songs · Late start'),
    ],
  },
  santorini: {
    id: 'santorini', name: 'Santorini', country: 'Greece', flag: '🇬🇷', days: 5, code: 'JTR', airport: 'Santorini International Airport (JTR)',
    img: 'images/trips/santorini.jpg', airportImg: 'images/locations/santorini-airport.jpg', currency: '€',
    blurb: 'Chase caldera sunsets, volcanic beaches, and hillside vineyards in Santorini.',
    places: [
      P('oia', 'Oia Village', 'Oia', '🌅', 'oia-village.jpg', 25.3753, 36.4618, 'spot', 'Village · Free', 'Open all day', '2–3 hours', 'Whitewashed houses and blue domes on the island’s northern tip, famous for its sunset.', 'Arrive early for sunset · Many steps · Free'),
      P('redbeach', 'Red Beach', 'Akrotiri', '🏖️', 'red-beach.jpg', 25.3945, 36.3487, 'spot', 'Beach · Free', 'Open all day', '2 hours', 'A small cove under rust-red volcanic cliffs near the Akrotiri ruins.', 'Rocky path · Bring water shoes · Go before noon'),
      P('caldera', 'Caldera Viewpoint', 'Fira', '🌋', 'caldera-viewpoint.jpg', 25.4315, 36.4166, 'spot', 'Viewpoint · Free', 'Open 24 hours', '45 minutes', 'A cliff-edge path from Fira with a clear view across the flooded volcano crater.', 'Free · Walk to Imerovigli · Windy'),
      P('vineyard', 'Santo Vineyard', 'Pyrgos', '🍷', 'vineyard.jpg', 25.4500, 36.3900, 'food', 'Greek · Wine tasting · €25–40 per person', 'Daily, 10:00–21:00', '90 minutes', 'Taste crisp Assyrtiko on a terrace above the caldera, with small plates of local cheese and tomato.', 'Book sunset tables · Tasting flights · Taxi back'),
    ],
  },
  reykjavik: {
    id: 'reykjavik', name: 'Reykjavik', country: 'Iceland', flag: '🇮🇸', days: 5, code: 'KEF', airport: 'Keflavík International Airport (KEF)',
    img: 'images/trips/reykjavik.jpg', airportImg: 'images/locations/keflavik-airport.jpg', currency: 'ISK ',
    blurb: 'Soak in geothermal lagoons, see waterfalls, and watch for the northern lights.',
    places: [
      P('bluelagoon', 'Blue Lagoon', 'Grindavík', '♨️', 'blue-lagoon.jpg', -22.4495, 63.8804, 'spot', 'Geothermal spa · From ISK 9,990', 'Daily, 8:00–22:00', '3 hours', 'Milky-blue geothermal water in a lava field, 20 minutes from the airport.', 'Book ahead · Condition your hair · Towel included'),
      P('gullfoss', 'Gullfoss Waterfall', 'Golden Circle', '💦', 'gullfoss-waterfall.jpg', -20.1199, 64.3271, 'spot', 'Waterfall · Free', 'Open 24 hours', '60 minutes', 'A two-tier waterfall dropping into a narrow canyon on the Golden Circle route.', 'Free · Waterproof jacket · Icy paths in winter'),
      P('aurora', 'Northern Lights Spot', 'Grótta', '🌌', 'northern-lights-spot.jpg', -21.9920, 64.1640, 'spot', 'Viewpoint · Free', 'After dark, Sep–Apr', '1–2 hours', 'A dark stretch of shore by the Grótta lighthouse, the easiest aurora viewpoint from town.', 'Check the forecast · Dress warm · Clear skies only'),
    ],
  },
};
Object.values(CITIES).forEach(c => c.places.forEach(p => { p.city = c.id; }));
/* Trip properties shown under the drawer title: [match, popularity, themes]. Tokyo's are from Figma. */
Object.entries({
  tokyo: [4.5, 3.8, 'Culture · Shopping · Food'],
  kyoto: [4.6, 4.2, 'Temples · Gardens · Food'],
  paris: [4.3, 4.8, 'Art · Food · Architecture'],
  rome: [4.4, 4.6, 'History · Food · Architecture'],
  barcelona: [4.2, 4.4, 'Architecture · Beach · Food'],
  lisbon: [4.1, 4.0, 'Views · Food · Culture'],
  santorini: [4.0, 4.3, 'Views · Beach · Food'],
  reykjavik: [4.4, 3.6, 'Nature · Hot springs · Northern lights'],
}).forEach(([id, [match, pop, tags]]) => Object.assign(CITIES[id], { match, pop, tags }));
const placeById = id => { for (const c of Object.values(CITIES)) { const p = c.places.find(x => x.id === id); if (p) return p; } return null; };
/* Ramen X uses the Figma gallery */
(rx => {
  rx.photos = [
    ['Chashu ramen', 'Rich broth with sliced chashu, greens and a soft-boiled egg.'],
    ['Noodle pull', 'Springy noodles lifted from a bowl of green-onion ramen.'],
    ['At the counter', 'A patterned bowl served at one of the wooden counters.'],
    ['House ramen', 'The signature bowl with pork, cucumber and two halves of egg.'],
    ['Late-night bowl', 'A wide bowl under the neon signs of the dining room.'],
  ].map(([name, desc], i) => ({ img: `images/figma/ramenx-${i + 1}.jpg`, name, desc }));
  rx.img = rx.photos[0].img;
})(placeById('ramenx'));

/* Shopping spot photos: Ginza and Ameyoko are Tokyo gallery photos from Figma, Takeshita Street uses the Harajuku activity photo */
Object.entries({ ginza: 'images/figma/tokyo-gallery-5.jpg', ameyoko: 'images/figma/tokyo-gallery-4.jpg', takeshita: 'images/figma/act-harajuku-snack-trail.jpg' })
  .forEach(([id, img]) => { placeById(id).img = img; });

/* Gallery photos: every photo carries a name and a description */
const placePhotos = p => p.photos || (p.img ? [{ img: p.img, name: p.name, desc: p.desc }] : []);
const cityPhotos = c => {
  const own = c.photos || [{ img: c.img, name: c.heroName || c.name, desc: c.heroDesc || c.blurb }];
  const seen = new Set(own.map(p => p.img));
  return [...own, ...c.places.filter(p => p.img && !seen.has(p.img) && seen.add(p.img)).map(p => ({ img: p.img, name: p.name, desc: p.desc }))];
};

/* Search keywords → cities to suggest */
const DESTINATIONS = [
  [/japan|tokyo|kyoto/i, ['tokyo', 'kyoto'], 'Japan'],
  [/france|paris/i, ['paris'], 'Paris'],
  [/ital|rome/i, ['rome'], 'Rome'],
  [/spain|barcelona/i, ['barcelona'], 'Barcelona'],
  [/portugal|lisbon/i, ['lisbon'], 'Lisbon'],
  [/gree|santorini/i, ['santorini'], 'Santorini'],
  [/iceland|reykjav/i, ['reykjavik'], 'Iceland'],
  [/europe/i, ['paris', 'rome', 'barcelona'], 'Europe'],
  [/beach|island|sun/i, ['santorini', 'barcelona'], 'Beach'],
];

/* ───────── Itinerary ─────────
   Day 1, the last day and the Tokyo days are the Figma itinerary (text + photos).
   Other cities get their middle days generated from their places. */
const WEEKDAYS = ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'];
let _actId = 0;
const act = (time, title, where, emoji, o = {}) => ({ id: 'a' + (++_actId), time, title, where, emoji, img: o.img || null, placeId: o.placeId || null, opt: o.opt || null });
const placeAct = (time, p, opt) => act(time, p.name, p.area, p.emoji, { img: p.img, placeId: p.id, opt });
const actSlug = t => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* [slot, time, title, option, linked place id] */
const FIGMA_DAYS = {
  first: [['Morning', '08:00–09:00', 'Bagels in the East Village'], ['Afternoon', '12:00–13:30', 'Chelsea Market lunch', 'Option A'], ['Afternoon', '12:00–13:30', 'West Village pizza', 'Option B'], ['Evening', '18:00–21:00', 'Airport dinner & departure']],
  last: [['Morning', '09:00–10:30', 'Arrival & breakfast'], ['Afternoon', '13:00–14:30', 'Neighborhood deli lunch', 'Option A'], ['Afternoon', '13:00–14:30', 'Chinatown dumplings', 'Option B'], ['Evening', '18:00–19:00', 'Welcome-home dinner']],
  tokyo: [
    [['Morning', '09:00–10:00', 'Arrival & coffee'], ['Afternoon', '13:00–14:30', 'Shinjuku ramen', 'Option A'], ['Afternoon', '13:00–14:30', 'Udon in Shinjuku', 'Option B'], ['Evening', '18:00–19:30', 'Omoide Yokocho dinner']],
    [['Morning', '09:00–10:30', 'Asakusa street-food walk', null, 'sensoji'], ['Afternoon', '12:30–14:00', 'Asakusa tempura', 'Option A'], ['Afternoon', '12:30–14:00', 'Ueno market bites', 'Option B'], ['Evening', '18:30–20:00', 'Okonomiyaki dinner']],
    [['Morning', '08:30–10:00', 'Tsukiji breakfast walk', null, 'tsukiji'], ['Afternoon', '13:00–15:00', 'Sushi-making class', 'Option A'], ['Afternoon', '13:00–15:00', 'Ginza tea & sweets', 'Option B'], ['Evening', '18:00–19:30', 'Ginza sushi dinner']],
    [['Morning', '09:30–10:30', 'Omotesando café breakfast', null, 'omotesando'], ['Afternoon', '13:00–14:30', 'Harajuku snack trail', 'Option A'], ['Afternoon', '13:00–14:30', 'Shibuya depachika lunch', 'Option B'], ['Evening', '19:00–20:30', 'Shibuya izakaya dinner']],
    [['Morning', '09:00–10:00', 'Kissaten breakfast'], ['Afternoon', '12:30–14:00', 'Shimokitazawa curry', 'Option A'], ['Afternoon', '12:30–14:00', 'Soba & souvenir snacks', 'Option B'], ['Evening', '18:30–20:00', 'Farewell shabu-shabu']],
  ],
};
/* Places on the map that sit near each Tokyo day's plan (used by the map's day filter) */
const FIGMA_NEAR = { tokyo: [['goldengai'], ['sensoji', 'akihabara'], ['tsukiji', 'ramenx', 'teamlab'], ['omotesando', 'meiji', 'shibuya'], ['shibuya', 'akihabara']] };
function figmaDay(rows, label, where, near) {
  const slots = ['Morning', 'Afternoon', 'Evening'].map(name => ({ name, acts: [] }));
  rows.forEach(([slot, time, title, opt, placeId]) => slots.find(s => s.name === slot).acts.push(act(time, title, where, '🍽️', { img: `images/figma/act-${actSlug(title)}.jpg`, opt, placeId })));
  return { label, city: where, slots, near: near || [] };
}

/* Price of a place, read from its meta ("¥3,800 per person", "From ISK 9,990"); free places are 0.
   Only compared within one city, so the currency doesn't matter. */
const costOf = p => { const m = p.meta.match(/\d[\d,]*/); return m ? +m[0].replace(/,/g, '') : 0; };

/* On a tight budget the Tokyo plan swaps its priciest Figma activities for cheaper places. */
const BUDGET_SWAPS = {
  tokyo: { 'Sushi-making class': 'akihabara', 'Ginza sushi dinner': 'ramenx', 'Farewell shabu-shabu': 'goldengai' },
};

/* tier: 'save' | 'standard' | 'splurge'. 'splurge' extras are added in zenvoya-groupchat.js (planItinerary). */
function buildItinerary(city, nDays, tier = 'standard') {
  const n = nDays || city.days;
  const spots = city.places.filter(p => p.cat === 'spot' && !p.extra);
  const food = city.places.filter(p => p.cat === 'food' && !p.extra);
  const all = city.places.filter(p => !p.extra);
  /* Tight budget on a generated day: swap each paid place for the cheapest cheaper one not already that day */
  const saveDay = day => {
    const used = new Set(day.slots.flatMap(s => s.acts.map(a => a.placeId)));
    day.slots.forEach(s => { s.acts = s.acts.map(a => {
      const p = placeById(a.placeId);
      const q = (p.cat === 'food' ? food : spots).filter(x => costOf(x) < costOf(p) && !used.has(x.id)).sort((x, y) => costOf(x) - costOf(y))[0];
      if (!q) return a;
      used.add(q.id);
      return placeAct(a.time, q, a.opt);
    }); });
    return day;
  };
  const fixed = FIGMA_DAYS[city.id];
  let si = 0, fi = 0;
  const spot = () => spots[si++ % spots.length];
  const eat = () => (food.length ? food[fi++ % food.length] : all[(si + fi++) % all.length]);
  const days = [];
  for (let d = 0; d < n; d++) {
    const label = `${WEEKDAYS[d % 7]}, Oct ${3 + d}`;
    if (d === 0) days.push(figmaDay(FIGMA_DAYS.first, label, 'New York City'));
    else if (d === n - 1) days.push(figmaDay(FIGMA_DAYS.last, label, 'New York City'));
    else if (fixed) {
      const k = (d - 1) % fixed.length, day = figmaDay(fixed[k], label, city.name, (FIGMA_NEAR[city.id] || [])[k]);
      const swaps = tier === 'save' && BUDGET_SWAPS[city.id];
      if (swaps) day.slots.forEach(s => { s.acts = s.acts.map(a => (swaps[a.title] ? placeAct(a.time, placeById(swaps[a.title]), a.opt) : a)); });
      days.push(day);
    }
    else {
      const a = spot(), b = spots.length > 2 ? spot() : eat();
      const day = { label, city: city.name, slots: [
        { name: 'Morning', acts: [placeAct('09:00–10:30', spot())] },
        { name: 'Afternoon', acts: [placeAct('13:00–14:30', a, 'Option A'), placeAct('13:00–14:30', b, 'Option B')] },
        { name: 'Evening', acts: [placeAct('18:00–19:30', eat())] },
      ] };
      days.push(tier === 'save' ? saveDay(day) : day);
    }
  }
  return days;
}

/* ───────── Place detail (location drawer) ───────── */
function placeDetail(p) {
  const city = CITIES[p.city];
  const seed = [...p.id].reduce((a, c) => a + c.charCodeAt(0), 0);
  const rating = p.id === 'ramenx' ? 4.8 : (4.4 + (seed % 5) / 10);
  const count = p.id === 'ramenx' ? 128 : 180 + (seed * 7) % 2400;
  const food = p.cat === 'food';
  const reviews = p.id === 'ramenx'
    ? [
        { score: '4.8', title: 'Rich broth, perfectly cooked noodles', up: 'The chashu was tender and the egg was just right. A lovely stop for lunch.', down: 'A short queue at lunchtime, but service was quick.', by: 'Maya', date: 'Oct 12, 2026' },
        { score: '4.6', title: 'A cozy spot for a comforting bowl', up: 'Flavorful ramen and friendly service. The counter seats are great for solo dining.', down: 'Seating is limited, so arrive a little early.', by: 'Daniel', date: 'Sep 28, 2026' },
      ]
    : [
        { score: rating.toFixed(1), title: food ? 'Worth planning a meal around' : 'A highlight of the trip', up: food ? `Everything we tried at ${p.name} was fresh and full of flavor.` : `${p.name} was even better in person. Easy to reach and well signposted.`, down: food ? 'It fills up fast, so go a little early.' : 'It gets busy by late morning.', by: 'Maya', date: 'Oct 12, 2026' },
        { score: (rating - 0.2).toFixed(1), title: food ? 'Friendly, quick and good value' : 'Give yourself enough time', up: food ? 'Great for a relaxed stop between sights.' : `We spent ${p.time} here and didn’t feel rushed.`, down: food ? 'Seating is limited at peak hours.' : 'Not much shade or shelter while you wait.', by: 'Daniel', date: 'Sep 28, 2026' },
      ];
  const [kind, ...rest] = p.meta.split(' · ');
  return {
    rating: rating.toFixed(1), count,
    visit: [['Opening hours', p.hours], ['Location', `${p.area}, ${city.name}`], ['Time to spend', p.time]],
    reviews,
    aboutText: p.id === 'ramenx'
      ? 'A casual Japanese ramen spot in Tokyo for a relaxed meal between exploring the city. Expect warming bowls, classic toppings and a cozy, no-fuss atmosphere.'
      : `${p.desc} It sits in ${p.area}, ${city.name}, and fits easily into a day of exploring nearby.`,
    hoursRows: p.id === 'ramenx' ? [['Monday–Friday', '11:00–22:00'], ['Saturday–Sunday', '11:00–22:00']] : [['Hours', p.hours], ['Best time', food ? 'Just before the rush' : 'Early morning']],
    hoursNote: p.id === 'ramenx' ? 'Last orders 30 minutes before closing.' : 'Hours can change on public holidays.',
    detailsTitle: food ? 'Dining details' : 'Visit details',
    details: p.id === 'ramenx'
      ? [['Cuisine', 'Japanese · Ramen'], ['Price range', '¥1,000–2,000 per person'], ['Service', 'Dine-in · Walk-ins welcome'], ['Atmosphere', 'Casual · Solo-friendly']]
      : [[food ? 'Cuisine' : 'Type', kind], [food ? 'Price range' : 'Entry', rest.join(' · ') || 'Free'], ['Area', p.area], ['Good for', p.good.split(' · ')[0]]],
  };
}

/* ───────── Flights ───────── */
const FLIGHTS = [
  { labels: ['Cheapest', 'Best'], price: '$1,200', out: { dep: '2:30pm', arr: '2:30pm', stops: 2, dur: '14h 30m', via: '53m in LGA' }, back: { dep: '2:30pm', arr: '2:30pm', stops: 0, dur: '14h 30m' } },
  { labels: [], price: '$1,280', out: { dep: '9:15am', arr: '11:40am', stops: 1, dur: '13h 25m', via: '1h 10m in MAD' }, back: { dep: '1:05pm', arr: '6:20pm', stops: 0, dur: '11h 15m' } },
  { labels: [], price: '$1,345', out: { dep: '6:40pm', arr: '10:55am', stops: 0, dur: '10h 15m' }, back: { dep: '11:30am', arr: '3:10pm', stops: 0, dur: '10h 40m' } },
  { labels: [], price: '$1,410', out: { dep: '10:20pm', arr: '4:45pm', stops: 2, dur: '15h 25m', via: '48m in LHR' }, back: { dep: '8:00am', arr: '2:15pm', stops: 1, dur: '12h 15m', via: '55m in MAD' } },
];
const HOTELS = [
  { name: 'The Frederick Hotel', labels: ['Cheapest', 'Best'], score: '8.7', word: 'Excellent', reviews: '1004 Reviews', price: '$400', img: 'images/figma/hotel-1.jpg' },
  { name: 'The Frederick Hotel', labels: [], score: '8.7', word: 'Excellent', reviews: '1004 Reviews', price: '$400', img: 'images/figma/hotel-2.jpg' },
  { name: 'The Frederick Hotel', labels: [], score: '8.7', word: 'Excellent', reviews: '1004 Reviews', price: '$400', img: 'images/figma/hotel-3.jpg' },
  { name: 'The Frederick Hotel', labels: [], score: '8.7', word: 'Excellent', reviews: '1004 Reviews', price: '$400', img: 'images/figma/hotel-1.jpg' },
];

/* ───────── Cart seed ───────── */
let _cartId = 0;
const cartFlight = (group, img, sub, price, offer, tone) => ({ id: 'c' + (++_cartId), group, groupImg: img, kind: 'flight', title: 'American Airlines', sub, price, priceSub: 'round trip', offer, tone, expired: false, checked: true });
const cartHotel = (group, img, thumb, offer, tone, expired) => ({ id: 'c' + (++_cartId), group, groupImg: img, kind: 'hotel', thumb, title: 'The Frederick Hotel', sub: '3 stars · Refundable', price: '$400', priceSub: 'per night<br>per room', offer, tone, expired: !!expired, checked: !expired });
const CART_SEED = [
  cartFlight('Tokyo 7 day', 'images/figma/trip-tokyo.jpg', 'JFK – NRT · Round trip', '$1,200', '02:22:45', 'red'),
  cartHotel('Tokyo 7 day', 'images/figma/trip-tokyo.jpg', 'images/figma/hotel-1.jpg', '07:22:45', 'yellow'),
  cartHotel('Tokyo 7 day', 'images/figma/trip-tokyo.jpg', 'images/figma/hotel-1.jpg', null, 'gray', true),
  cartFlight('Iceland', 'images/trips/reykjavik.jpg', 'JFK – KEF · Round trip', '$1,200', '02:22:45', 'red'),
];

/* ───────── Travel dates ─────────
   When a request names a place but no dates, Zoya answers with a date picker: a month of estimated prices,
   a season switch, and a few things worth doing in that season. Prices are round-trip fares from New York
   for trips and flights ('fares'), and nightly rates for stays ('stays'). All of it is made up but stable:
   the same day always shows the same price. The prototype's "today" is Oct 12, 2026, so the calendar runs
   from next month through the following fall. */
const DP_FIRST = 2026 * 12 + 10, DP_LAST = 2027 * 12 + 10;   /* year * 12 + month: Nov 2026 to Nov 2027 */
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SEASONS = [
  { id: 'spring', name: 'Spring', months: [2, 3, 4] },
  { id: 'summer', name: 'Summer', months: [5, 6, 7] },
  { id: 'fall', name: 'Fall', months: [8, 9, 10] },
  { id: 'winter', name: 'Winter', months: [11, 0, 1] },
];
const seasonById = id => SEASONS.find(s => s.id === id);
const seasonOf = mi => SEASONS.find(s => s.months.includes(mi % 12));
/* The first month of the next full run of a season */
const seasonStart = id => { let mi = DP_FIRST; while (mi % 12 !== seasonById(id).months[0]) mi++; return mi; };

const DP_BASE = {
  fares: { tokyo: 1180, kyoto: 1220, paris: 720, rome: 780, barcelona: 690, lisbon: 640, santorini: 980, reykjavik: 520 },
  stays: { tokyo: 210, kyoto: 240, paris: 260, rome: 190, barcelona: 180, lisbon: 150, santorini: 320, reykjavik: 230 },
};
const DP_MONTH = [0.84, 0.82, 0.93, 1, 1.02, 1.16, 1.28, 1.25, 1, 0.95, 0.86, 1.06];   /* Jan to Dec */
const DP_PEAK = { tokyo: { 2: 1.18, 3: 1.1 }, kyoto: { 3: 1.12, 10: 1.18 }, santorini: { 0: 0.8, 1: 0.8, 11: 0.82 }, reykjavik: { 1: 1.08, 11: 1.06 } };
const DP_DOW = { fares: [1.07, 0.97, 0.92, 0.93, 0.99, 1.09, 1.03], stays: [0.96, 0.94, 0.94, 0.95, 0.98, 1.14, 1.16] };   /* Sun to Sat */

const dayNum = (y, m, d) => Math.round(Date.UTC(y, m, d) / 864e5);
const dayDate = n => new Date(n * 864e5);
const dpNoise = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return ((h >>> 0) % 1000) / 1000; };
function dpPrice(cityId, mode, n) {
  const dt = dayDate(n), m = dt.getUTCMonth(), d = dt.getUTCDate();
  const holiday = (m === 11 && d >= 18) || (m === 0 && d <= 3) ? 1.22 : 1;
  const v = DP_BASE[mode][cityId] * DP_MONTH[m] * ((DP_PEAK[cityId] || {})[m] || 1) * holiday * DP_DOW[mode][dt.getUTCDay()] * (0.94 + dpNoise(cityId + mode + n) * 0.12);
  return mode === 'fares' ? Math.round(v / 5) * 5 : Math.round(v);
}
/* One month of prices. The cheapest third or so of the month is flagged low. `lead` is the number of
   blank cells before the 1st in a Monday-first grid. */
const _dpMonths = {};
function dpMonth(cityId, mode, mi) {
  const key = cityId + mode + mi;
  if (_dpMonths[key]) return _dpMonths[key];
  const y = Math.floor(mi / 12), m = mi % 12, first = dayNum(y, m, 1), len = dayNum(y, m + 1, 1) - first;
  const days = Array.from({ length: len }, (_, i) => ({ n: first + i, d: i + 1, price: dpPrice(cityId, mode, first + i) }));
  const sorted = days.map(x => x.price).sort((a, b) => a - b), cut = sorted[Math.floor(len * 0.3)];
  days.forEach(x => { x.low = x.price <= cut; });
  return (_dpMonths[key] = { mi, y, m, days, lead: (dayDate(first).getUTCDay() + 6) % 7 });
}
const dpDay = (cityId, mode, n) => { const dt = dayDate(n); return dpMonth(cityId, mode, dt.getUTCFullYear() * 12 + dt.getUTCMonth()).days[dt.getUTCDate() - 1]; };
const dpNights = (start, end) => Array.from({ length: end - start }, (_, i) => start + i);
/* Fares: one round trip, priced from the day out and the day back. Stays: the nights added up. */
function dpCost(cityId, mode, start, end) {
  if (mode === 'fares') return Math.round((dpDay(cityId, mode, start).price + dpDay(cityId, mode, end).price) / 10) * 5;
  return dpNights(start, end).reduce((sum, n) => sum + dpDay(cityId, mode, n).price, 0);
}
/* A night's stay is shown as a range, in tens: the estimate up to about a quarter more */
const dpStayRange = p => [Math.floor(p / 10) * 10, Math.ceil(p * 1.25 / 10) * 10];
/* What the dates cost one person: the round-trip fare plus the stay, low to high, in tens */
function dpEstimate(cityId, start, end) {
  const fare = dpCost(cityId, 'fares', start, end);
  const [lo, hi] = dpNights(start, end).reduce(([a, b], n) => { const [l, h] = dpStayRange(dpDay(cityId, 'stays', n).price); return [a + l, b + h]; }, [0, 0]);
  return { fare, stay: [lo, hi], total: [Math.round((fare + lo) / 10) * 10, Math.round((fare + hi) / 10) * 10] };
}
/* Zoya's suggestion: the run of `nights` with the lowest total (flights plus stay) that sits inside one
   month of the season. Given a range [lo, hi], the length with the lowest total per night wins. */
const _dpBest = {};
function dpBest(cityId, seasonId, nights) {
  if (Array.isArray(nights)) {
    const each = Array.from({ length: nights[1] - nights[0] + 1 }, (_, i) => dpBest(cityId, seasonId, nights[0] + i));
    return each.reduce((a, b) => (b.cost / b.nights < a.cost / a.nights ? b : a));
  }
  const key = cityId + seasonId + nights;
  if (_dpBest[key]) return _dpBest[key];
  let best = null;
  for (let k = 0; k < 3; k++) {
    const mo = dpMonth(cityId, 'fares', seasonStart(seasonId) + k);
    mo.days.forEach(x => {
      if (x.d + nights > mo.days.length) return;
      const cost = dpEstimate(cityId, x.n, x.n + nights).total[0];
      if (!best || cost < best.cost) best = { mi: mo.mi, start: x.n, end: x.n + nights, nights, cost };
    });
  }
  return (_dpBest[key] = best);
}
/* Zoya's options: the k runs of `nights` with the lowest total that start in the season, cheapest first,
   none overlapping another (so each is a different week). A run may cross into the next month.
   Given a range [lo, hi], each start day takes the length with the lowest total per night. */
const _dpTop = {};
function dpTop(cityId, seasonId, nights, k = 3) {
  const key = cityId + seasonId + nights + ':' + k;
  if (_dpTop[key]) return _dpTop[key];
  const lens = Array.isArray(nights) ? Array.from({ length: nights[1] - nights[0] + 1 }, (_, i) => nights[0] + i) : [nights];
  const last = dpMonth(cityId, 'fares', DP_LAST).days.at(-1).n, first = seasonStart(seasonId), runs = [];
  for (let m = 0; m < 3; m++) dpMonth(cityId, 'fares', first + m).days.forEach(x => {
    let best = null;
    lens.forEach(n => {
      if (x.n + n > last) return;
      const cost = dpEstimate(cityId, x.n, x.n + n).total[0];
      if (!best || cost / n < best.per) best = { start: x.n, end: x.n + n, nights: n, cost, per: cost / n, mi: first + m };
    });
    if (best) runs.push(best);
  });
  runs.sort((a, b) => a.per - b.per || a.start - b.start);
  const out = [];
  for (const r of runs) {
    if (out.every(o => r.end <= o.start || r.start >= o.end)) out.push(r);
    if (out.length === k) break;
  }
  return (_dpTop[key] = out);
}
/* A month of totals: what a trip of `nights` costs one person if it starts on each day. The cheapest third
   or so is flagged low, as the fares and rates are. */
const _dpTotals = {};
function dpTotals(cityId, mi, nights) {
  const key = cityId + mi + ':' + nights;
  if (_dpTotals[key]) return _dpTotals[key];
  const days = dpMonth(cityId, 'fares', mi).days.map(x => ({ total: dpEstimate(cityId, x.n, x.n + nights).total[0] }));
  const cut = days.map(x => x.total).sort((a, b) => a - b)[Math.floor(days.length * 0.3)];
  days.forEach(x => { x.low = x.total <= cut; });
  return (_dpTotals[key] = days);
}
/* "May 12 – 19, 2027" for the picker, "May 12 – 19" where space is tight, "May 12 - May 19" beside the older date lines */
const dpMon = dt => MONTHS[dt.getUTCMonth()].slice(0, 3);
function dpRange(a, b) {
  const s = dayDate(a), e = dayDate(b), sy = s.getUTCFullYear(), ey = e.getUTCFullYear();
  if (sy !== ey) return `${dpMon(s)} ${s.getUTCDate()}, ${sy} – ${dpMon(e)} ${e.getUTCDate()}, ${ey}`;
  return `${dpMon(s)} ${s.getUTCDate()} – ${s.getUTCMonth() === e.getUTCMonth() ? '' : dpMon(e) + ' '}${e.getUTCDate()}, ${ey}`;
}
const dpShort = (a, b) => dpRange(a, b).replace(/, \d{4}/g, '');
const dpOne = n => { const d = dayDate(n); return `${dpMon(d)} ${d.getUTCDate()}`; };
const dpSpan = (a, b) => `${dpOne(a)} - ${dpOne(b)}`;

/* Per city: the season Zoya suggests first, then a line about each season and three things to do in it */
const SEASON_GUIDE = {
  tokyo: { best: 'spring',
    spring: ['Cherry blossoms peak from late March to early April. Mild days, busy weekends.', ['meiji', 'sensoji', 'omotesando']],
    summer: ['Hot and humid, with fireworks and street festivals most weekends.', ['teamlab', 'akihabara', 'goldengai']],
    fall: ['Clear, crisp days, and the maples turn from mid November.', ['meiji', 'ginza', 'tsukiji']],
    winter: ['Cold, dry and quiet, with city illuminations and the best ramen weather.', ['ramenx', 'shibuya', 'ameyoko']] },
  kyoto: { best: 'fall',
    spring: ['Blossoms along the canals in early April, and the busiest weeks of the year.', ['arashiyama', 'gion', 'kinkakuji']],
    summer: ['Hot and sticky, but July is Gion Matsuri, the city’s biggest festival.', ['gion', 'fushimi', 'arashiyama']],
    fall: ['Temple gardens turn red in mid to late November. Book early.', ['kinkakuji', 'arashiyama', 'fushimi']],
    winter: ['Quiet temples, lower rates, and now and then snow on the Golden Pavilion.', ['kinkakuji', 'fushimi', 'gion']] },
  paris: { best: 'spring',
    spring: ['Chestnut trees in bloom and café terraces open again. Pack a light jacket.', ['seine', 'montmartre', 'eiffel']],
    summer: ['Long evenings and picnics by the river. Many small shops close in August.', ['seine', 'champs', 'marais']],
    fall: ['Golden parks, new exhibitions, and thinner crowds after September.', ['louvre', 'stgermain', 'montmartre']],
    winter: ['Christmas lights, short museum queues, and the lowest prices of the year.', ['louvre', 'champs', 'marais']] },
  rome: { best: 'fall',
    spring: ['Warm days and wisteria in bloom. Easter week is crowded.', ['trevi', 'colosseum', 'trastevere']],
    summer: ['Very hot by midday. Start early and save the evenings for the piazzas.', ['trastevere', 'trevi', 'vatican']],
    fall: ['Still warm, softer light, and far shorter lines at the big sights.', ['colosseum', 'vatican', 'trastevere']],
    winter: ['Mild and calm. The Vatican Museums are at their quietest.', ['vatican', 'colosseum', 'trevi']] },
  barcelona: { best: 'summer',
    spring: ['Warm enough for the terraces, and Sant Jordi fills the streets with books and roses in April.', ['guell', 'sagrada', 'elborn']],
    summer: ['Beach weather and late nights. The Gràcia street festival is in August.', ['barceloneta', 'elborn', 'guell']],
    fall: ['The sea stays warm through October, and La Mercè takes over the city in late September.', ['barceloneta', 'sagrada', 'elborn']],
    winter: ['Bright, mild days and no queues for Gaudí.', ['sagrada', 'guell', 'elborn']] },
  lisbon: { best: 'spring',
    spring: ['Jacaranda trees turn the streets purple in May. Warm and breezy.', ['alfama', 'pena', 'fado']],
    summer: ['Hot and dry, with sardine festivals in June.', ['alfama', 'fado', 'pena']],
    fall: ['Warm through October and noticeably quieter.', ['pena', 'alfama', 'fado']],
    winter: ['Mild and sometimes rainy. Good for fado houses and long lunches.', ['fado', 'alfama', 'pena']] },
  santorini: { best: 'summer',
    spring: ['Wildflowers and open trails before the summer crowds arrive.', ['caldera', 'oia', 'vineyard']],
    summer: ['Hot, dry and lively. Sunset in Oia needs a table booked ahead.', ['oia', 'redbeach', 'caldera']],
    fall: ['The sea is at its warmest and the grape harvest is under way.', ['vineyard', 'redbeach', 'oia']],
    winter: ['Very quiet. Many hotels and restaurants close, and prices drop sharply.', ['caldera', 'oia', 'vineyard']] },
  reykjavik: { best: 'winter',
    spring: ['Longer days, the last of the northern lights, and roads opening up.', ['gullfoss', 'bluelagoon', 'aurora']],
    summer: ['Nearly 24 hours of daylight. The best time for road trips, not for auroras.', ['gullfoss', 'bluelagoon', 'aurora']],
    fall: ['The northern lights are back from September, with fewer visitors.', ['aurora', 'gullfoss', 'bluelagoon']],
    winter: ['The darkest months are peak aurora season. Bring warm layers.', ['aurora', 'bluelagoon', 'gullfoss']] },
};
/* Places for the season's carousel, drawn in turn from each city in the request: the season's own picks
   first, then the rest of what the city has, up to ten */
function seasonSpots(cities, seasonId) {
  const lists = cities.map(c => { const picks = SEASON_GUIDE[c][seasonId][1].map(placeById); return [...picks, ...CITIES[c].places.filter(p => !picks.includes(p))]; });
  const out = [];
  for (let i = 0; out.length < 10 && lists.some(l => l[i]); i++) lists.forEach(l => { if (out.length < 10 && l[i] && !out.includes(l[i])) out.push(l[i]); });
  return out;
}

/* What's on: yearly events and seasonal sights per city, as [name, from 'MM-DD', to 'MM-DD', place id]. The
   place gives the photo and the details; a window may run over New Year. Dates are typical, not exact. */
const DP_EVENTS = {
  tokyo: [['Sumida Park cherry blossoms', '03-25', '04-08', 'sensoji'], ['Sanja Matsuri', '05-14', '05-16', 'sensoji'], ['Iris garden in bloom', '06-01', '06-25', 'meiji'],
    ['Sumida River fireworks', '07-31', '07-31', 'sensoji'], ['Halloween on the crossing', '10-30', '10-31', 'shibuya'], ['Ginkgo avenue turns gold', '11-15', '12-05', 'omotesando'],
    ['Winter illuminations', '12-01', '12-25', 'omotesando'], ['Year-end market rush', '12-26', '12-31', 'ameyoko'], ['First shrine visit of the year', '01-01', '01-03', 'meiji']],
  kyoto: [['Cherry blossoms by the river', '03-28', '04-10', 'arashiyama'], ['Gion Matsuri floats', '07-14', '07-24', 'gion'], ['Okuribi bonfires', '08-16', '08-16', 'gion'],
    ['Autumn colors', '11-15', '12-05', 'kinkakuji'], ['Hanatōro lantern walk', '12-10', '12-19', 'arashiyama'], ['First shrine visit of the year', '01-01', '01-03', 'fushimi']],
  paris: [['Fashion Week buzz', '03-01', '03-09', 'champs'], ['Printemps des Poètes readings', '03-13', '03-29', 'stgermain'], ['Cherry blossoms on the Champ de Mars', '03-28', '04-12', 'eiffel'],
    ['Chestnut trees in bloom', '04-10', '05-05', 'champs'], ['Fête de la Musique', '06-21', '06-21', 'marais'], ['Paris Plages by the river', '07-08', '08-22', 'seine'],
    ['Bastille Day fireworks', '07-14', '07-14', 'eiffel'], ['Heritage Days, free entry', '09-18', '09-19', 'louvre'], ['Montmartre grape harvest festival', '10-06', '10-10', 'montmartre'],
    ['Christmas lights on the avenue', '11-21', '01-06', 'champs'], ['Saint-Germain Christmas market', '11-26', '12-31', 'stgermain']],
  rome: [['Holy Week at the Vatican', '03-25', '03-28', 'vatican'], ['Rome’s birthday parade', '04-21', '04-21', 'colosseum'], ['Colosseum by night', '05-01', '10-31', 'colosseum'],
    ['Festa de’ Noantri', '07-17', '07-26', 'trastevere'], ['Christmas around the fountain', '12-01', '01-06', 'trevi']],
  barcelona: [['Sant Jordi, books and roses', '04-23', '04-23', 'elborn'], ['Sant Joan beach bonfires', '06-23', '06-23', 'barceloneta'], ['Festa Major de Gràcia', '08-15', '08-21', 'guell'],
    ['La Mercè festival', '09-22', '09-25', 'elborn']],
  lisbon: [['Jacarandas in bloom', '05-10', '06-10', 'alfama'], ['Festas de Lisboa', '06-01', '06-30', 'alfama']],
  santorini: [['Orthodox Easter in Oia', '04-30', '05-02', 'oia'], ['Grape harvest', '08-01', '09-15', 'vineyard']],
  reykjavik: [['Midnight sun', '06-10', '07-05', 'bluelagoon'], ['Northern lights season', '09-01', '04-15', 'aurora']],
};
/* Things to do on the given dates: what's on then first, then the season's places, the order turning with
   the start day so other dates lead with other places. Each: { pl, name, when } ('when' only for events). */
function dpActivities(cities, start, end) {
  const s = dayDate(start), season = seasonOf(s.getUTCFullYear() * 12 + s.getUTCMonth());
  const fmt = (a, b) => (a === b ? dpOne(a) : dpMon(dayDate(a)) === dpMon(dayDate(b)) ? `${dpOne(a)} – ${dayDate(b).getUTCDate()}` : `${dpOne(a)} – ${dpOne(b)}`);
  const events = [];
  cities.forEach(c => (DP_EVENTS[c] || []).forEach(([name, from, to, place]) => {
    for (let y = s.getUTCFullYear() - 1; y <= dayDate(end).getUTCFullYear(); y++) {
      const [fm, fd] = from.split('-').map(Number), [tm, td] = to.split('-').map(Number);
      const a = dayNum(y, fm - 1, fd), b = dayNum(to < from ? y + 1 : y, tm - 1, td);
      if (a <= end && b >= start) { events.push({ pl: placeById(place), name, when: fmt(a, b) }); break; }
    }
  }));
  const used = new Set(events.map(e => e.pl.id)), spots = seasonSpots(cities, season.id).filter(pl => !used.has(pl.id));
  const turn = spots.length ? start % spots.length : 0;
  return [...events, ...[...spots.slice(turn), ...spots.slice(0, turn)].map(pl => ({ pl, name: pl.name }))].slice(0, 10);
}

/* A request with no dates goes in two steps. First Zoya asks how long (askMsg), unless the request already
   says. Then she sends the date picker (datesMsg) opened on the lowest-price dates for that length.
   mode: 'fares' | 'stays', the wording. then: what she shows once the dates are set ('trips' | 'flights' |
   'hotels'). season: one the request named, if any. nights: a number, or a range [lo, hi]. */
function askMsg({ cities, mode, then, season, place }) {
  const name = CITIES[cities[0]].name;
  const text = then === 'hotels' ? `Sure, stays in ${name}. How many nights do you need? A rough range works too.`
    : then === 'flights' ? `Sure, flights to ${name}. How long is the trip? A rough range works too.`
    : `${place || 'That'} sounds great. How long do you want to go for? A rough range works too.`;
  return { from: 'zoya', text, choices: mode === 'stays' ? ['2 nights', '4 nights', 'A week', '10 nights'] : ['A weekend', '4 days', 'A week', '10 days', '2 weeks'], ask: { cities, mode, then, season } };
}
function datesMsg({ cities, mode, then, nights = 7, season, unsure }) {
  const s = seasonById(season || SEASON_GUIDE[cities[0]].best), pick = dpTop(cities[0], s.id, nights)[0];
  const span = pick.nights === 7 ? 'a week' : pick.nights === 14 ? 'two weeks' : `${pick.nights} night${pick.nights === 1 ? '' : 's'}`;
  const lead = unsure ? 'No problem, let’s start with a week.' : season ? `Here’s how ${s.name.toLowerCase()} looks.` : `${s.name} is a great time to go.`;
  return {
    from: 'zoya',
    text: `${lead} Here are the three lowest-price options for ${span}, flights and stay together.`,
    dates: { cities, mode, then, season: s.id, len: nights, mi: Math.min(DP_LAST - 1, pick.mi), start: pick.start, end: pick.end, nights: pick.nights, open: false, show: { total: true, flights: false, stays: false } },
  };
}

/* ───────── Booking (the Shop page) ─────────
   Stays to book, per city. All made up, each placed near one of the city's sights.
   [name, street, stars, rate (times the city's nightly price), review score, reviews, free cancellation, breakfast] */
const SHOP_HOTELS = {
  tokyo: [['Hotel Kumo Ginza', '3-4-2 Ginza, Chūō', 4, 1.35, 9.2, 2184, 1, 1], ['Sakura Terrace Asakusa', '2-7-11 Asakusa, Taitō', 3, 0.85, 8.6, 1532, 1, 0], ['Shibuya Stream House', '3-21-3 Shibuya', 4, 1.2, 8.9, 987, 0, 1],
    ['Aoyama Garden Hotel', '5-1-4 Minami-Aoyama, Minato', 5, 2.1, 9.5, 640, 1, 1], ['Hanare Ueno', '6-13-1 Ueno, Taitō', 3, 0.72, 7.8, 1210, 1, 0], ['Kabukichō Capsule Stay', '1-19-1 Kabukichō, Shinjuku', 2, 0.42, 4.5, 388, 0, 0]],
  kyoto: [['Kamogawa Riverside Hotel', '123 Kiyamachi-dōri, Nakagyō', 4, 1.3, 9.1, 1420, 1, 1], ['Gion Machiya Stay', '570 Gionmachi Minamigawa, Higashiyama', 4, 1.6, 9.4, 512, 1, 0], ['Hotel Hikari Kyoto Station', '8-3 Higashi-Shiokōji, Shimogyō', 3, 0.8, 8.2, 2630, 1, 1],
    ['Arashiyama Bamboo Ryokan', '20 Saga-Tenryūji, Ukyō', 5, 2.3, 9.6, 301, 0, 1], ['Nishiki Market Inn', '440 Nishikikōji-dōri, Nakagyō', 3, 0.75, 7.9, 860, 1, 0], ['Shimogyō Budget Hostel', '355 Sujiya-chō, Shimogyō', 2, 0.4, 5.2, 412, 0, 0]],
  paris: [['Hôtel Lumière Marais', '12 Rue de Turenne, 4th arr.', 4, 1.3, 9.0, 1876, 1, 1], ['Le Petit Saint-Germain', '41 Rue du Four, 6th arr.', 3, 1.0, 8.7, 1104, 1, 0], ['Maison Montmartre', '8 Rue Lepic, 18th arr.', 3, 0.85, 8.4, 2311, 0, 1],
    ['Hôtel des Champs', '27 Rue Washington, 8th arr.', 5, 2.4, 9.3, 698, 1, 1], ['Rive Gauche Studios', '15 Rue Cler, 7th arr.', 4, 1.15, 8.1, 932, 1, 0], ['Gare du Nord Budget Rooms', '3 Rue de Dunkerque, 10th arr.', 2, 0.5, 4.5, 1590, 0, 0]],
  rome: [['Albergo Trevi', 'Via del Lavatore 34', 3, 1.0, 8.8, 1630, 1, 1], ['Palazzo Trastevere', 'Via della Lungaretta 92', 4, 1.25, 9.2, 870, 1, 0], ['Hotel Colosseo Vista', 'Via Labicana 125', 4, 1.4, 8.6, 2040, 0, 1],
    ['Residenza Borgo Pio', 'Borgo Pio 141', 3, 0.85, 8.3, 744, 1, 0], ['Villa Spagna Suites', 'Via Sistina 69', 5, 2.2, 9.5, 412, 1, 1], ['Termini Easy Rooms', 'Via Marsala 22', 2, 0.45, 5.6, 1120, 0, 0]],
  barcelona: [['Hotel Mar Barceloneta', 'Passeig de Joan de Borbó 54', 4, 1.3, 8.9, 1980, 1, 1], ['Casa Born', 'Carrer de la Princesa 21', 3, 0.95, 8.5, 1210, 1, 0], ['Eixample Modernista Hotel', 'Carrer de Mallorca 401', 4, 1.15, 9.1, 860, 0, 1],
    ['Gràcia Garden Rooms', 'Carrer de Verdi 18', 3, 0.8, 8.0, 540, 1, 0], ['Gran Hotel Diagonal', 'Avinguda Diagonal 468', 5, 2.0, 9.4, 1320, 1, 1], ['Raval Pocket Inn', 'Carrer de l’Hospital 75', 2, 0.45, 4.8, 960, 0, 0]],
  lisbon: [['Alfama Azulejo Hotel', 'Rua de São Miguel 41', 4, 1.2, 9.2, 1340, 1, 1], ['Casa do Fado', 'Rua dos Remédios 98', 3, 0.85, 8.6, 760, 1, 0], ['Chiado Terrace Hotel', 'Rua Garrett 74', 4, 1.35, 8.9, 1890, 0, 1],
    ['Belém Riverside Inn', 'Rua de Belém 52', 3, 0.9, 8.1, 520, 1, 1], ['Palácio Avenida', 'Avenida da Liberdade 185', 5, 2.1, 9.5, 980, 1, 1], ['Baixa Pocket Rooms', 'Rua da Prata 210', 2, 0.45, 5.4, 670, 0, 0]],
  santorini: [['Caldera Cave Suites', 'Firostefani, Thira', 5, 2.3, 9.6, 610, 1, 1], ['Oia Sunset Villas', 'Main street, Oia', 4, 1.9, 9.3, 880, 0, 1], ['Fira Blue Hotel', '25th Martiou, Fira', 3, 1.0, 8.4, 1420, 1, 0],
    ['Kamari Beach Hotel', 'Kamari beachfront', 3, 0.85, 8.2, 970, 1, 1], ['Imerovigli Cliff House', 'Imerovigli, Thira', 4, 1.6, 9.0, 450, 1, 0], ['Perissa Budget Studios', 'Perissa village', 2, 0.5, 5.9, 380, 0, 0]],
  reykjavik: [['Hótel Harpa View', 'Austurbakki 2', 4, 1.3, 8.8, 1520, 1, 1], ['Laugavegur Loft Hotel', 'Laugavegur 34', 3, 0.95, 8.5, 1180, 1, 0], ['Northern Lights Lodge', 'Skólavörðustígur 12', 3, 0.85, 8.9, 640, 0, 1],
    ['Hallgrím Square Hotel', 'Njarðargata 61', 4, 1.15, 9.1, 720, 1, 1], ['Blue Fjord Suites', 'Mýrargata 2', 5, 2.0, 9.4, 330, 1, 1], ['Hlemmur Budget Rooms', 'Laugavegur 105', 2, 0.5, 4.5, 910, 0, 0]],
};
const HOTEL_PHOTOS = ['images/figma/hotel-1.jpg', 'images/figma/hotel-2.jpg', 'images/figma/hotel-3.jpg'];
const cityCenter = id => { const ps = CITIES[id].places; return [0, 1].map(k => ps.reduce((s, p) => s + p.ll[k], 0) / ps.length); };
const miles = (a, b) => { const r = Math.PI / 180; return Math.hypot((b[0] - a[0]) * r * Math.cos((a[1] + b[1]) / 2 * r), (b[1] - a[1]) * r) * 3959; };
const _shopHotels = {};
function shopHotels(cityId) {
  if (_shopHotels[cityId]) return _shopHotels[cityId];
  const city = CITIES[cityId], c = cityCenter(cityId);
  return (_shopHotels[cityId] = SHOP_HOTELS[cityId].map(([name, street, stars, rate, score, reviews, refund, breakfast], i) => {
    const pl = city.places[(i * 2) % city.places.length], ll = [pl.ll[0] + (dpNoise(name + 'x') - 0.5) * 0.012, pl.ll[1] + (dpNoise(name + 'y') - 0.5) * 0.008];
    return { id: `${cityId}-h${i}`, city: cityId, name, street, stars, rate, score, reviews, refund: !!refund, breakfast: !!breakfast, ll, dist: miles(c, ll), photos: [...[0, 1, 2].map(k => HOTEL_PHOTOS[(i + k) % 3]), city.img] };
  }));
}
const hotelById = id => shopHotels(id.split('-h')[0]).find(h => h.id === id);
const scoreWord = s => (s >= 9 ? 'Wonderful' : s >= 8.5 ? 'Fabulous' : s >= 8 ? 'Very good' : s >= 7 ? 'Good' : s >= 6 ? 'Pleasant' : 'Poor');
/* A stay's price for one room: each night at the hotel's rate */
const hotelTotal = (h, start, end) => dpNights(start, end).reduce((s, n) => s + Math.round(dpDay(h.city, 'stays', n).price * h.rate), 0);

/* Flights to book: the four sample itineraries and two more, priced from the dates' fare. [template, price factor] */
const SHOP_FLIGHTS = [
  [FLIGHTS[0], 1], [FLIGHTS[1], 1.06], [FLIGHTS[2], 1.14], [FLIGHTS[3], 1.2],
  [{ out: { dep: '7:05am', arr: '9:20pm', stops: 1, dur: '12h 15m', via: '1h 40m in LHR' }, back: { dep: '4:50pm', arr: '8:05pm', stops: 1, dur: '11h 15m', via: '1h 5m in LHR' } }, 1.09],
  [{ out: { dep: '11:55pm', arr: '1:30pm', stops: 0, dur: '9h 35m' }, back: { dep: '6:15pm', arr: '9:40pm', stops: 0, dur: '9h 25m' } }, 1.26],
];
const CABINS = [['Economy', 1], ['Premium economy', 1.65], ['Business', 3.4], ['First', 5.2]];
const durMin = d => { const [, h, m] = d.match(/(\d+)h (\d+)m/) || [0, 0, 0]; return +h * 60 + +m; };
/* Activities to book: a made-up price per person, free where the place is */
const actPrice = pl => (/free/i.test(pl.meta) ? 0 : 20 + Math.round(dpNoise(pl.id + 'act') * 16) * 5);

/* Zoya's pitch for a place, at the top of her date suggestions: a one-liner, and for the "Why you'll love it"
   modal a headline and a short editorial. */
const CITY_PITCH = {
  tokyo: { line: 'Neon nights, quiet shrines and the best food city on earth, all a train ride apart.', head: 'A city that never runs out of surprises',
    body: ['Tokyo rewards curiosity. One minute you’re crossing the busiest intersection in the world, the next you’re in a cedar forest around a hundred-year-old shrine. Every neighborhood feels like its own small town, with its own food, shops and late-night bars.',
      'Days here run on trains and snacks: a sushi breakfast at the outer market, temples in Asakusa, vintage shopping in Harajuku, then yakitori under the tracks. It’s spotless, safe and easy to get around, even with no Japanese at all.'] },
  kyoto: { line: 'Temple gardens, lantern-lit lanes and the slowest, loveliest pace in Japan.', head: 'Old Japan, still very much alive',
    body: ['Kyoto was the imperial capital for a thousand years, and it shows: well over a thousand temples, wooden teahouses in Gion, and vermilion gates climbing the mountain at Fushimi Inari.',
      'Start early to have the famous sights almost to yourself, then give the afternoons to what Kyoto does best: tea, long dinners, bamboo groves and slow walks along the river.'] },
  paris: { line: 'Long lunches, late museum nights and riverside walks in between.', head: 'The city that taught the world to linger',
    body: ['Paris is best taken slowly. Mornings on a café terrace, afternoons lost in the Louvre or the lanes of Le Marais, and evenings by the Seine as the Eiffel Tower sparkles on the hour.',
      'Every arrondissement has its own character, from the artists’ hill of Montmartre to the bookshops of Saint-Germain, and nearly all of it is walkable. Come hungry: the bakeries, bistros and wine bars are the real itinerary.'] },
  rome: { line: 'Two thousand years of history, with gelato and carbonara on every corner.', head: 'An open-air museum you can eat your way through',
    body: ['In Rome you turn a corner and find a ruin older than most countries. The Colosseum and the Vatican are unmissable, but the magic is in the piazzas and fountains in between.',
      'Evenings belong to Trastevere: ivy-covered lanes, long dinners outside and a slow stroll to finish. Toss a coin in the Trevi and you’re promised a return trip.'] },
  barcelona: { line: 'Gaudí in the morning, the beach by afternoon, and dinner at ten.', head: 'Beach city, design city, night-owl city',
    body: ['Few cities mix it like Barcelona: Gaudí’s fantastical buildings in the morning, a swim at Barceloneta in the afternoon, and tapas through El Born late into the night.',
      'The old quarter’s lanes hide tiny bars and squares, Park Güell looks out over the whole city, and the Sagrada Família is worth the trip on its own.'] },
  lisbon: { line: 'Sunlit hills, tiled streets, fado at night and custard tarts all day.', head: 'Europe’s sunniest capital, at an easy pace',
    body: ['Lisbon climbs seven hills, and every one ends in a viewpoint. Ride the old yellow trams through Alfama, follow the sound of fado down the alleys, and stop for pastéis de nata warm from the oven.',
      'Day trips are easy too: the fairy-tale palaces of Sintra are forty minutes away, and the beaches of the coast are even closer.'] },
  santorini: { line: 'Whitewashed cliffs, caldera sunsets and some of Greece’s best wine.', head: 'The sunset everyone talks about is real',
    body: ['Santorini sits on the rim of a sunken volcano, its white villages spilling down cliffs above a deep blue caldera. Sunset in Oia is the famous one, but nearly every terrace on the island has a view.',
      'Spend the days on red and black sand beaches, sailing around the caldera, and tasting crisp white wine at the volcanic vineyards.'] },
  reykjavik: { line: 'Northern lights, hot lagoons and waterfalls an hour from town.', head: 'Fire, ice and a very cozy capital',
    body: ['Reykjavik is small, colorful and the perfect base for some of the wildest landscapes in Europe. The Golden Circle, with its geysers and the thundering Gullfoss falls, is an easy day out.',
      'Come back to geothermal pools, Nordic food and, in the dark months, a real chance of the northern lights over the city.'] },
};

/* What a day there costs one person beyond flights and the stay: food, getting around, tickets. Rough. */
const DAILY_SPEND = { tokyo: 85, kyoto: 80, paris: 95, rome: 85, barcelona: 80, lisbon: 65, santorini: 105, reykjavik: 125 };
/* Each season's flights-and-stay total for a trip of `nights`, over its months in the picker's window: the
   average start date, and the lowest */
function seasonCosts(cityId, nights) {
  return SEASONS.map(s => {
    const totals = [];
    for (let mi = DP_FIRST; mi <= DP_LAST; mi++) if (s.months.includes(mi % 12)) totals.push(...dpTotals(cityId, mi, nights).map(x => x.total));
    return { s, avg: Math.round(totals.reduce((a, b) => a + b, 0) / totals.length / 10) * 10, low: Math.min(...totals) };
  });
}
