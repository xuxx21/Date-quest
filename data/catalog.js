import { HOLIDAY_CORES, HOLIDAY_ADDONS } from './holiday';
import { REAL_CORES, REAL_ADDONS } from './venues';

// Static content for the demo. Teammates can edit this file without touching any app code.
// Map coordinates (x, y) are in the stylized map's space (358 × 206, see components/MapCanvas).
// Live venues are real places: see data/venues.js (year-round) and data/holiday.js (holiday season).

export const INTEREST_GROUPS = [
  { id: 'food', label: 'Food', tile: '#FFD9E3', items: [
    { id: 'hole-in-the-wall', label: 'Hole-in-the-wall eats' },
    { id: 'dessert', label: 'Dessert runs' },
    { id: 'food-markets', label: 'Food markets' },
    { id: 'ramen', label: 'Ramen & noodles' },
    { id: 'brunch', label: 'Long brunches' },
    { id: 'cooking-class', label: 'Cooking classes' },
  ]},
  { id: 'music', label: 'Music', tile: '#D3EBFF', items: [
    { id: 'live-gigs', label: 'Live gigs' },
    { id: 'jazz', label: 'Jazz bars' },
    { id: 'karaoke', label: 'Karaoke' },
    { id: 'records', label: 'Record digging' },
    { id: 'dj-sets', label: 'DJ sets' },
    { id: 'open-mic', label: 'Open mics' },
  ]},
  { id: 'art', label: 'Art', tile: '#D3F0C6', items: [
    { id: 'galleries', label: 'Galleries' },
    { id: 'indie-films', label: 'Indie films' },
    { id: 'street-art', label: 'Street-art walks' },
    { id: 'museums', label: 'Museums' },
    { id: 'photo-walks', label: 'Photo walks' },
    { id: 'bookstores', label: 'Bookstores' },
  ]},
  { id: 'drinks', label: 'Drinks', tile: '#FFEB99', items: [
    { id: 'hidden-bars', label: 'Hidden bars' },
    { id: 'natural-wine', label: 'Natural wine' },
    { id: 'coffee', label: 'Coffee crawls' },
    { id: 'rooftops', label: 'Rooftop bars' },
    { id: 'craft-beer', label: 'Craft beer' },
    { id: 'tea', label: 'Tea houses' },
  ]},
  { id: 'games', label: 'Games', tile: '#D3EBFF', items: [
    { id: 'board-games', label: 'Board-game cafés' },
    { id: 'arcades', label: 'Arcades' },
    { id: 'pottery', label: 'Pottery & crafts' },
    { id: 'trivia', label: 'Trivia nights' },
    { id: 'escape-rooms', label: 'Escape rooms' },
    { id: 'bowling', label: 'Bowling' },
  ]},
  { id: 'shows', label: 'Shows', tile: '#FFD9E3', items: [
    { id: 'comedy', label: 'Stand-up comedy' },
    { id: 'improv', label: 'Improv' },
    { id: 'theater', label: 'Small theater' },
    { id: 'drag', label: 'Drag shows' },
  ]},
  { id: 'active', label: 'Active', tile: '#D3F0C6', items: [
    { id: 'climbing', label: 'Climbing' },
    { id: 'park-walks', label: 'Park walks' },
    { id: 'bike-rides', label: 'Bike rides' },
    { id: 'yoga', label: 'Yoga' },
    { id: 'kayaking', label: 'Kayaking' },
    { id: 'skating', label: 'Skating' },
  ]},
  { id: 'wander', label: 'Wander', tile: '#FFEB99', items: [
    { id: 'thrift', label: 'Thrift & vintage' },
    { id: 'flea-markets', label: 'Flea markets' },
    { id: 'picnics', label: 'Picnics' },
    { id: 'sunsets', label: 'Waterfront sunsets' },
    { id: 'plant-shops', label: 'Plant shops' },
  ]},
];

export const ITEM_TO_GROUP = Object.fromEntries(
  INTEREST_GROUPS.flatMap(g => g.items.map(i => [i.id, g.id]))
);
export const GROUP_LABEL = Object.fromEntries(INTEREST_GROUPS.map(g => [g.id, g.label]));

export const DAYS = [
  { id: 'fri', label: 'Fri', long: 'Friday' },
  { id: 'sat', label: 'Sat', long: 'Saturday' },
  { id: 'sun', label: 'Sun', long: 'Sunday' },
];

// RETIRED: the original fictional placeholder venues. Never recommended any more; kept only so plans
// people already made with them still open. Core = the 60–90 min experience. Price is for two.
const RETIRED_CORES = [
  { id: 'side-b', name: 'Secret listening-bar session', venue: 'Side B Listening Room', short: 'a secret listening bar',
    tags: ['live-gigs', 'jazz', 'hidden-bars', 'records', 'dj-sets'], x: 150, y: 96, open: 17, close: 23, mins: 90, price: 24,
    perks: ['$3 back', 'Free welcome drink'], blurb: 'Vinyl-only room behind a record shop. Each of you picks one record.' },
  { id: 'low-fire', name: 'Pottery wheel for two', venue: 'Low Fire Studio', short: 'a pottery night',
    tags: ['pottery', 'galleries', 'cooking-class', 'plant-shops'], x: 196, y: 176, open: 12, close: 21, mins: 90, price: 48,
    perks: ['Free glaze upgrade'], blurb: 'A shared wheel and a 20-minute intro. You keep what you make.' },
  { id: 'cue-cards', name: 'Board-game table + snacks', venue: 'Cue & Cards', short: 'board games',
    tags: ['board-games', 'arcades', 'hole-in-the-wall', 'trivia', 'craft-beer'], x: 232, y: 120, open: 12, close: 24, mins: 90, price: 16,
    perks: ['First snack round free'], blurb: 'A game sommelier picks three games that suit two strangers.' },
  { id: 'cellar-jazz', name: 'Basement jazz set', venue: 'Cellar Nine', short: 'a basement jazz set',
    tags: ['jazz', 'live-gigs', 'natural-wine', 'open-mic'], x: 168, y: 206, open: 19, close: 24, mins: 75, price: 30,
    perks: ['Front-row seats'], blurb: 'One 60-minute set, small tables, no phones.' },
  { id: 'flatbed', name: 'Rooftop indie-film night', venue: 'Flatbed Film Club', short: 'a rooftop film',
    tags: ['indie-films', 'galleries', 'rooftops', 'sunsets'], x: 120, y: 160, open: 18, close: 23, mins: 90, price: 28,
    perks: ['Free popcorn'], blurb: 'Shorts by local filmmakers, blankets provided.' },
  { id: 'ink-alley', name: 'Guided street-art walk', venue: 'Ink Alley Tours', short: 'a street-art walk',
    tags: ['street-art', 'park-walks', 'galleries', 'photo-walks'], x: 254, y: 196, open: 11, close: 19, mins: 75, price: 20,
    perks: ['Free coffee to go'], blurb: 'A local artist walks you past six murals and one secret one.' },
  { id: 'bodega-crawl', name: 'Hole-in-the-wall food crawl', venue: 'Crawl Club', short: 'a food crawl',
    tags: ['hole-in-the-wall', 'food-markets', 'dessert', 'ramen'], x: 206, y: 70, open: 12, close: 22, mins: 90, price: 26,
    perks: ['Fourth stop on the house'], blurb: 'Three tiny spots, one dish each, a stamp card for two.' },
  { id: 'booth-karaoke', name: 'Private karaoke booth', venue: 'Booth 7', short: 'karaoke',
    tags: ['karaoke', 'hidden-bars', 'drag', 'dj-sets'], x: 248, y: 152, open: 18, close: 26, mins: 60, price: 36,
    perks: ['Second hour half off'], blurb: 'A two-person booth. The playlist starts with each of your picks.' },
  { id: 'boulder-intro', name: 'Bouldering intro for two', venue: 'Overhang Gym', short: 'bouldering',
    tags: ['climbing', 'bike-rides', 'yoga', 'skating'], x: 108, y: 120, open: 10, close: 21, mins: 75, price: 40,
    perks: ['Shoe rental included'], blurb: 'A coach sets three problems you solve together.' },
  { id: 'back-room-comedy', name: 'Back-room comedy night', venue: 'The Laugh Closet', short: 'a back-room comedy night',
    tags: ['comedy', 'improv', 'theater', 'craft-beer'], x: 222, y: 104, open: 19, close: 24, mins: 75, price: 22,
    perks: ['Reserved couch'], blurb: 'Six comics, forty seats, nobody gets picked on. Probably.' },
  { id: 'thrift-quest', name: 'Vintage thrift quest', venue: 'Second Spin Vintage', short: 'a vintage thrift quest',
    tags: ['thrift', 'flea-markets', 'photo-walks', 'records', 'bookstores'], x: 178, y: 128, open: 11, close: 20, mins: 75, price: 18,
    perks: ['$10 store credit each'], blurb: 'Each of you gets $20 and 20 minutes to dress the other. Then a photo.' },
  { id: 'river-paddle', name: 'Sunset paddle on the river', venue: 'Pier Paddle Club', short: 'a sunset paddle',
    tags: ['kayaking', 'sunsets', 'picnics', 'park-walks'], x: 92, y: 140, open: 10, close: 20, mins: 75, price: 30,
    perks: ['Free lemonade after'], blurb: 'Tandem kayak along the waterfront, guide included.' },
];

// Sidequests = paid add-on activities near the core. Buying a ticket (price is for two) unlocks a pack of
// quest cards for that place (data/quests.js); finishing all of them unlocks the venue's reward.
// Venue names are fictional placeholders; rewards are concept perks, not real partnerships.
// open/close: hours in 24h (25 = 1 am). mins: suggested length. days: only on these days (else any day).
// Hours are estimates for the prototype; edit them freely.
const RETIRED_ADDONS = [
  { id: 'dumplings', name: 'Dumpling tasting for two', label: 'PARTNER DEAL', tags: ['hole-in-the-wall', 'ramen'], x: 170, y: 110, ticket: 18, until: 'til 1 am', open: 12, close: 25, mins: 45, tile: '#FFD9E3',
    reward: 'An extra plate of dumplings', perk: '$2 back' },
  { id: 'rooftop-vinyl', name: 'Rooftop vinyl session', label: 'HOST DJ', tags: ['records', 'live-gigs', 'rooftops', 'dj-sets'], x: 160, y: 180, ticket: 24, until: 'starts 8:00', open: 20, close: 24, mins: 60, tile: '#D3EBFF',
    reward: 'The DJ plays your song', perk: '$3 back' },
  { id: 'pier-photo', name: 'Pier photo hunt', label: 'OUTDOORS', tags: ['park-walks', 'photo-walks', 'sunsets'], x: 84, y: 100, ticket: 12, until: 'until sunset', open: 10, close: 16.5, mins: 45, tile: '#FFEB99',
    reward: 'A printed photo strip of you two', perk: 'Prints included' },
  { id: 'dessert-bar', name: 'Tiny dessert bar flight', label: 'SWEET', tags: ['dessert', 'coffee', 'tea'], x: 188, y: 150, ticket: 16, until: 'til 11 pm', open: 12, close: 23, mins: 40, tile: '#D3F0C6',
    reward: 'A free dessert to share', perk: '10% back' },
  { id: 'wine-counter', name: 'Natural-wine blind tasting', label: 'GUESS THE GLASS', tags: ['natural-wine', 'hidden-bars'], x: 214, y: 200, ticket: 28, until: 'til midnight', open: 17, close: 24, mins: 60, tile: '#D3EBFF',
    reward: 'A free glass each', perk: '$3 back' },
  { id: 'pinball', name: 'Pinball duel', label: 'HANDS-ON', tags: ['arcades', 'board-games', 'craft-beer'], x: 238, y: 92, ticket: 14, until: 'til 2 am', open: 14, close: 26, mins: 45, tile: '#D3EBFF',
    reward: '10 free plays next time', perk: '$1 back' },
  { id: 'bookshop', name: 'Late bookshop swap', label: 'QUIET', tags: ['bookstores', 'coffee'], x: 128, y: 104, ticket: 14, until: 'til 10 pm', open: 10, close: 22, mins: 40, tile: '#D3F0C6',
    reward: '20% off a book for each other', perk: 'Tote bag' },
  { id: 'night-market', name: 'Night-market stamp crawl', label: 'FOOD', tags: ['food-markets', 'hole-in-the-wall', 'flea-markets'], x: 100, y: 196, ticket: 20, until: 'Sat–Sun', open: 16, close: 23, mins: 60, days: ['sat', 'sun'], tile: '#FFD9E3',
    reward: 'A free dish at the last stall', perk: '$2 back' },
];

// Pre-made people to match with. Real signed-in users are added to this pool automatically.
// `opener` is their first chat message once a plan exists.
const op = (...lines) => (core) => lines[core.id.length % lines.length].replace('{x}', core.short);
// Gender picked at sign-up, and who each person wants to be matched with (any of these ids).
export const GENDERS = [
  { id: 'woman', label: 'Woman' },
  { id: 'man', label: 'Man' },
  { id: 'nonbinary', label: 'Non-binary' },
];
export const SEEKING_OPTIONS = [
  { id: 'women', label: 'Women', value: ['woman'] },
  { id: 'men', label: 'Men', value: ['man'] },
  { id: 'everyone', label: 'Everyone', value: ['woman', 'man', 'nonbinary'] },
];

export const SEED_PROFILES = [
  { id: 'seed:maya', name: 'Maya', age: 26, home: 'Greenpoint', x: 160, y: 84, avatar: 'maya', gender: 'woman', seeking: ['man'],
    interests: ['live-gigs', 'hidden-bars', 'hole-in-the-wall', 'jazz', 'records', 'ramen', 'bookstores', 'thrift'], days: ['sat', 'sun'], start: 16, end: 22, pay: 'split',
    bio: 'Will judge you by your bodega order. Looking for someone to get lost in a record store with.',
    opener: op("{x}?? I'm so in", "ok {x} is exactly my thing") },
  { id: 'seed:jordan', name: 'Jordan', age: 28, home: 'Williamsburg', x: 200, y: 190, avatar: 'jordan', gender: 'nonbinary', seeking: ['woman', 'man', 'nonbinary'],
    interests: ['pottery', 'galleries', 'natural-wine', 'museums', 'plant-shops', 'brunch', 'tea'], days: ['fri', 'sat'], start: 15, end: 21, pay: 'either',
    bio: 'Ceramics hobbyist, ex-museum guard. I know where the good benches are.',
    opener: op('ok {x} is a genius first date', '{x}! I have been wanting to try this') },
  { id: 'seed:priya', name: 'Priya', age: 27, home: 'Williamsburg', x: 230, y: 170, avatar: 'priya', gender: 'woman', seeking: ['woman', 'man', 'nonbinary'],
    interests: ['karaoke', 'arcades', 'dessert', 'drag', 'dj-sets', 'bowling', 'rooftops'], days: ['fri', 'sat', 'sun'], start: 18, end: 24, pay: 'treat',
    bio: 'I will absolutely duet with you. Warning: I pick the ballads.',
    opener: op('{x}!! I already know my first song', '{x}?? you had me at hello') },
  { id: 'seed:theo', name: 'Theo', age: 29, home: 'Greenpoint', x: 130, y: 80, avatar: 'theo', gender: 'man', seeking: ['woman'],
    interests: ['climbing', 'bike-rides', 'park-walks', 'coffee', 'kayaking', 'skating', 'brunch'], days: ['sat', 'sun'], start: 10, end: 18, pay: 'split',
    bio: 'Morning person in a night-person city. Will bring snacks.',
    opener: op("{x}, love that. I'm in", "{x} before dinner? perfect") },
  { id: 'seed:sofia', name: 'Sofia', age: 25, home: 'Williamsburg', x: 150, y: 200, avatar: 'sofia', gender: 'woman', seeking: ['man'],
    interests: ['indie-films', 'street-art', 'galleries', 'coffee', 'photo-walks', 'bookstores', 'skating', 'flea-markets'], days: ['fri', 'sun'], start: 14, end: 22, pay: 'either',
    bio: 'Letterboxd is my love language. Will photograph your food.',
    opener: op('{x} sounds perfect honestly', 'wait {x} is such a good pick') },
  { id: 'seed:ben', name: 'Ben', age: 30, home: 'Greenpoint', x: 210, y: 64, avatar: 'ben', gender: 'man', seeking: ['woman'],
    interests: ['board-games', 'hole-in-the-wall', 'food-markets', 'trivia', 'craft-beer', 'ramen', 'escape-rooms'], days: ['fri', 'sat'], start: 17, end: 23, pay: 'treat',
    bio: 'Undefeated at Codenames. Defeated by spicy food.',
    opener: op('{x}? say less', '{x}! fair warning, I am competitive') },
  { id: 'seed:luna', name: 'Luna', age: 24, home: 'Bushwick', x: 318, y: 60, avatar: 'luna', gender: 'woman', seeking: ['woman'],
    interests: ['live-gigs', 'karaoke', 'natural-wine', 'dj-sets', 'open-mic', 'thrift', 'drag'], days: ['sat'], start: 19, end: 24, pay: 'split',
    bio: 'Drummer in a band you have not heard of yet.',
    opener: op('{x} is so my thing', 'ok {x} I am already dressed') },
  { id: 'seed:sam', name: 'Sam', age: 27, home: 'Williamsburg', x: 186, y: 140, avatar: 'sam', gender: 'man', seeking: ['man'],
    interests: ['jazz', 'natural-wine', 'dessert', 'galleries', 'records', 'theater', 'tea'], days: ['fri', 'sat', 'sun'], start: 17, end: 23, pay: 'either',
    bio: 'Plays piano badly and listens to it well.',
    opener: op('{x}, yes please', '{x} sounds lovely') },
  { id: 'seed:nina', name: 'Nina', age: 28, home: 'Greenpoint', x: 118, y: 96, avatar: 'nina', gender: 'woman', seeking: ['man'],
    interests: ['comedy', 'improv', 'craft-beer', 'trivia', 'hole-in-the-wall', 'bowling'], days: ['fri', 'sat'], start: 18, end: 24, pay: 'split',
    bio: 'Improv student. I promise I will not "yes, and" you all night.',
    opener: op('{x}!! I love that you picked this', '{x}? ok you get me') },
  { id: 'seed:kai', name: 'Kai', age: 26, home: 'Williamsburg', x: 168, y: 214, avatar: 'kai', gender: 'man', seeking: ['woman', 'man', 'nonbinary'],
    interests: ['kayaking', 'sunsets', 'picnics', 'bike-rides', 'photo-walks', 'food-markets', 'coffee'], days: ['sat', 'sun'], start: 12, end: 20, pay: 'either',
    bio: 'Will find the best spot to watch the sun go down.',
    opener: op('{x} sounds like the best kind of afternoon', "{x}? I'm in, I'll bring snacks") },
  { id: 'seed:rosa', name: 'Rosa', age: 29, home: 'Williamsburg', x: 240, y: 186, avatar: 'rosa',
    interests: ['cooking-class', 'food-markets', 'natural-wine', 'flea-markets', 'plant-shops', 'pottery', 'brunch'], days: ['sun'], start: 11, end: 19, pay: 'treat',
    bio: 'Sunday farmers-market regular. My plants have names.',
    opener: op('{x} on a Sunday? perfect', 'aw {x}, I love this') },
  { id: 'seed:eli', name: 'Eli', age: 31, home: 'Greenpoint', x: 196, y: 108, avatar: 'eli',
    interests: ['escape-rooms', 'board-games', 'arcades', 'museums', 'ramen', 'skating'], days: ['fri', 'sat', 'sun'], start: 16, end: 22, pay: 'split',
    bio: 'Escape-room record: 41 minutes. Looking for a teammate.',
    opener: op('{x}, great call', '{x}? challenge accepted') },
  { id: 'seed:june', name: 'June', age: 25, home: 'Greenpoint', x: 144, y: 72, avatar: 'june',
    interests: ['bookstores', 'tea', 'coffee', 'indie-films', 'museums', 'picnics', 'park-walks'], days: ['sat', 'sun'], start: 13, end: 20, pay: 'either',
    bio: 'Currently reading three books and finishing none.',
    opener: op('{x} sounds so cozy', 'ok {x} is a very good idea') },
  { id: 'seed:marco', name: 'Marco', age: 30, home: 'Williamsburg', x: 214, y: 156, avatar: 'marco',
    interests: ['dj-sets', 'rooftops', 'live-gigs', 'craft-beer', 'street-art', 'hidden-bars', 'records'], days: ['fri', 'sat'], start: 19, end: 26, pay: 'treat',
    bio: 'Vinyl DJ on weekends, spreadsheet guy on weekdays.',
    opener: op('{x}, love it', '{x}? you have good taste') },
];

// What gets recommended. ALL_* also includes retired placeholders, for looking up old plans by id.
export const CORES = [...REAL_CORES, ...HOLIDAY_CORES];
export const ADDONS = [...REAL_ADDONS, ...HOLIDAY_ADDONS];
export const ALL_CORES = [...CORES, ...RETIRED_CORES.map(c => ({ region: 'brooklyn', retired: true, ...c }))];
export const ALL_ADDONS = [...ADDONS, ...RETIRED_ADDONS.map(a => ({ region: 'brooklyn', retired: true, ...a }))];

// "All NYC" includes every place: the North Brooklyn and Midtown maps are drawn inside the citywide map
// (Greenpoint/Williamsburg next to the Queens border, Midtown in the middle of the Manhattan strip).
const IN_CITY = {
  brooklyn: { from: [0, 28, 358, 206], to: [160, 150, 40, 26] },
  midtown: { from: [64, 34, 238, 200], to: [145, 96, 20, 28] },
};
export const inRegion = (item, region) => region === 'citywide' || (item.region || 'brooklyn') === region;
// Position of a place (or a person's home, which is stored on the Brooklyn map) on the given region's map.
export function posIn(item, region, from = item.region || 'brooklyn') {
  if (region !== 'citywide' || from === 'citywide' || !IN_CITY[from]) return { x: item.x, y: item.y };
  const { from: [fx, fy, fw, fh], to: [tx, ty, tw, th] } = IN_CITY[from];
  return { x: Math.round(tx + ((item.x - fx) / fw) * tw), y: Math.round(ty + ((item.y - fy) / fh) * th) };
}

// Where a date can happen. Each region has its own stylized map in components/MapCanvas.
// metersPerUnit converts map distance to minutes; citywide trips are by subway.
export const REGIONS = {
  brooklyn: { id: 'brooklyn', label: 'North Brooklyn', short: 'Greenpoint + Williamsburg', metersPerUnit: 15 },
  midtown: { id: 'midtown', label: 'Midtown', short: 'Midtown holiday route', holiday: true, metersPerUnit: 7,
    area: [[64, 34], [302, 34], [302, 234], [64, 234]] },
  citywide: { id: 'citywide', label: 'All NYC', short: 'Holiday lights across NYC', holiday: true, metersPerUnit: 90, transit: true,
    area: [[20, 30], [340, 30], [340, 234], [20, 234]] },
};

// The drawn area the user starts with (traced from the mockup).
export const DEFAULT_AREA = [
  [96, 52], [150, 36], [205, 34], [238, 40], [262, 70], [282, 112], [274, 160], [286, 196],
  [256, 228], [196, 226], [150, 216], [122, 230], [96, 204], [82, 160], [80, 112], [74, 72],
];

export const NEIGHBORHOODS = [
  { name: 'GREENPOINT', x: 112, y: 86 },
  { name: 'WILLIAMSBURG', x: 158, y: 168 },
];

REGIONS.brooklyn.area = DEFAULT_AREA;
export const regionOf = id => REGIONS[id] ?? REGIONS.brooklyn;
