// Static content for the demo. Teammates can edit this file without touching any app code.
// Map coordinates (x, y) are in the stylized map's space (358 × 206, see components/MapCanvas).
// Venue names are fictional placeholders and perks are concept perks, not real partnerships.

export const INTEREST_GROUPS = [
  { id: 'food', label: 'Food', tile: '#FFE1DC', items: [
    { id: 'hole-in-the-wall', label: 'Hole-in-the-wall eats' },
    { id: 'dessert', label: 'Dessert runs' },
    { id: 'food-markets', label: 'Food markets' },
  ]},
  { id: 'music', label: 'Music', tile: '#DCEEFF', items: [
    { id: 'live-gigs', label: 'Live gigs' },
    { id: 'jazz', label: 'Jazz bars' },
    { id: 'karaoke', label: 'Karaoke' },
  ]},
  { id: 'art', label: 'Art', tile: '#DDF5E6', items: [
    { id: 'galleries', label: 'Galleries' },
    { id: 'indie-films', label: 'Indie films' },
    { id: 'street-art', label: 'Street-art walks' },
  ]},
  { id: 'drinks', label: 'Drinks', tile: '#FFEFA8', items: [
    { id: 'hidden-bars', label: 'Hidden bars' },
    { id: 'natural-wine', label: 'Natural wine' },
    { id: 'coffee', label: 'Coffee crawls' },
  ]},
  { id: 'games', label: 'Games', tile: '#E9E1FF', items: [
    { id: 'board-games', label: 'Board-game cafés' },
    { id: 'arcades', label: 'Arcades' },
    { id: 'pottery', label: 'Pottery & crafts' },
  ]},
  { id: 'active', label: 'Active', tile: '#FFE1DC', items: [
    { id: 'climbing', label: 'Climbing' },
    { id: 'park-walks', label: 'Park walks' },
    { id: 'bike-rides', label: 'Bike rides' },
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

// Core = the bookable 60–90 min experience. Price is for two.
export const CORES = [
  { id: 'side-b', name: 'Secret listening-bar session', venue: 'Side B Listening Room', short: 'a secret listening bar',
    tags: ['live-gigs', 'jazz', 'hidden-bars'], x: 150, y: 96, open: 17, close: 23, mins: 90, price: 24,
    perks: ['$3 back', 'Free welcome drink'], blurb: 'Vinyl-only room behind a record shop. Each of you picks one record.' },
  { id: 'low-fire', name: 'Pottery wheel for two', venue: 'Low Fire Studio', short: 'a pottery night',
    tags: ['pottery', 'galleries'], x: 196, y: 176, open: 12, close: 21, mins: 90, price: 48,
    perks: ['Free glaze upgrade'], blurb: 'A shared wheel and a 20-minute intro. You keep what you make.' },
  { id: 'cue-cards', name: 'Board-game table + snacks', venue: 'Cue & Cards', short: 'board games',
    tags: ['board-games', 'arcades', 'hole-in-the-wall'], x: 232, y: 120, open: 12, close: 24, mins: 90, price: 16,
    perks: ['First snack round free'], blurb: 'A game sommelier picks three games that suit two strangers.' },
  { id: 'cellar-jazz', name: 'Basement jazz set', venue: 'Cellar Nine', short: 'a basement jazz set',
    tags: ['jazz', 'live-gigs', 'natural-wine'], x: 168, y: 206, open: 19, close: 24, mins: 75, price: 30,
    perks: ['Front-row seats'], blurb: 'One 60-minute set, small tables, no phones.' },
  { id: 'flatbed', name: 'Rooftop indie-film night', venue: 'Flatbed Film Club', short: 'a rooftop film',
    tags: ['indie-films', 'galleries'], x: 120, y: 160, open: 18, close: 23, mins: 90, price: 28,
    perks: ['Free popcorn'], blurb: 'Shorts by local filmmakers, blankets provided.' },
  { id: 'ink-alley', name: 'Guided street-art walk', venue: 'Ink Alley Tours', short: 'a street-art walk',
    tags: ['street-art', 'park-walks', 'galleries'], x: 254, y: 196, open: 11, close: 19, mins: 75, price: 20,
    perks: ['Free coffee to go'], blurb: 'A local artist walks you past six murals and one secret one.' },
  { id: 'bodega-crawl', name: 'Hole-in-the-wall food crawl', venue: 'Crawl Club', short: 'a food crawl',
    tags: ['hole-in-the-wall', 'food-markets', 'dessert'], x: 206, y: 70, open: 12, close: 22, mins: 90, price: 26,
    perks: ['Fourth stop on the house'], blurb: 'Three tiny spots, one dish each, a stamp card for two.' },
  { id: 'booth-karaoke', name: 'Private karaoke booth', venue: 'Booth 7', short: 'karaoke',
    tags: ['karaoke', 'hidden-bars'], x: 248, y: 152, open: 18, close: 26, mins: 60, price: 36,
    perks: ['Second hour half off'], blurb: 'A two-person booth. The playlist starts with each of your picks.' },
  { id: 'boulder-intro', name: 'Bouldering intro for two', venue: 'Overhang Gym', short: 'bouldering',
    tags: ['climbing', 'bike-rides'], x: 108, y: 120, open: 10, close: 21, mins: 75, price: 40,
    perks: ['Shoe rental included'], blurb: 'A coach sets three problems you solve together.' },
];

// Add-ons = optional stops after the core, "if it's going well".
export const ADDONS = [
  { id: 'dumplings', name: 'Late-night dumplings', tags: ['hole-in-the-wall'], x: 170, y: 110, price: '$', perk: '10% back', until: 'til 1 am', tile: '#FFE1DC' },
  { id: 'pier', name: 'Walk the pier', tags: ['park-walks'], x: 84, y: 100, price: 'Free', perk: 'FREE', until: 'Any time', tile: '#FFEFA8' },
  { id: 'dessert-bar', name: 'Tiny dessert bar', tags: ['dessert'], x: 188, y: 150, price: '$$', perk: 'PERK', until: 'til 11 pm', tile: '#DDF5E6' },
  { id: 'wine-counter', name: 'Natural-wine counter', tags: ['natural-wine', 'hidden-bars'], x: 214, y: 200, price: '$$', perk: '1 free glass', until: 'til midnight', tile: '#E9E1FF' },
  { id: 'pinball', name: 'Pinball bar', tags: ['arcades'], x: 238, y: 92, price: '$', perk: '5 free plays', until: 'til 2 am', tile: '#DCEEFF' },
  { id: 'coffee-window', name: 'Late coffee window', tags: ['coffee'], x: 138, y: 136, price: '$', perk: 'PERK', until: 'til 10 pm', tile: '#FFEFA8' },
  { id: 'night-market', name: 'Night-market stalls', tags: ['food-markets'], x: 100, y: 196, price: '$', perk: 'Stamp card', until: 'Sat–Sun', tile: '#FFE1DC' },
];

// Pre-made people to match with. Real signed-in users are added to this pool automatically.
export const SEED_PROFILES = [
  { id: 'seed:maya', name: 'Maya', age: 26, home: 'Greenpoint', x: 160, y: 84, avatar: 'maya',
    interests: ['live-gigs', 'hidden-bars', 'hole-in-the-wall', 'jazz'], days: ['sat', 'sun'], start: 16, end: 22, pay: 'split',
    bio: 'Will judge you by your bodega order. Looking for someone to get lost in a record store with.',
    opener: (core) => `${core.short}?? I'm so in` },
  { id: 'seed:jordan', name: 'Jordan', age: 28, home: 'Williamsburg', x: 200, y: 190, avatar: 'jordan',
    interests: ['pottery', 'galleries', 'natural-wine'], days: ['fri', 'sat'], start: 15, end: 21, pay: 'either',
    bio: 'Ceramics hobbyist, ex-museum guard. I know where the good benches are.',
    opener: (core) => `ok ${core.short} is a genius first date` },
  { id: 'seed:priya', name: 'Priya', age: 27, home: 'Williamsburg', x: 230, y: 170, avatar: 'priya',
    interests: ['karaoke', 'arcades', 'dessert'], days: ['fri', 'sat', 'sun'], start: 18, end: 24, pay: 'treat',
    bio: 'I will absolutely duet with you. Warning: I pick the ballads.',
    opener: (core) => `${core.short}!! I already know my first song` },
  { id: 'seed:theo', name: 'Theo', age: 29, home: 'Greenpoint', x: 130, y: 80, avatar: 'theo',
    interests: ['climbing', 'bike-rides', 'park-walks', 'coffee'], days: ['sat', 'sun'], start: 10, end: 18, pay: 'split',
    bio: 'Morning person in a night-person city. Will bring snacks.',
    opener: (core) => `${core.short}, love that. I'm in` },
  { id: 'seed:sofia', name: 'Sofia', age: 25, home: 'Williamsburg', x: 150, y: 200, avatar: 'sofia',
    interests: ['indie-films', 'street-art', 'galleries', 'coffee'], days: ['fri', 'sun'], start: 14, end: 22, pay: 'either',
    bio: 'Letterboxd is my love language.',
    opener: (core) => `${core.short} sounds perfect honestly` },
  { id: 'seed:ben', name: 'Ben', age: 30, home: 'Greenpoint', x: 210, y: 64, avatar: 'ben',
    interests: ['board-games', 'hole-in-the-wall', 'food-markets'], days: ['fri', 'sat'], start: 17, end: 23, pay: 'treat',
    bio: 'Undefeated at Codenames. Defeated by spicy food.',
    opener: (core) => `${core.short}? say less` },
  { id: 'seed:luna', name: 'Luna', age: 24, home: 'Bushwick', x: 318, y: 60, avatar: 'luna',
    interests: ['live-gigs', 'karaoke', 'natural-wine'], days: ['sat'], start: 19, end: 24, pay: 'split',
    bio: 'Drummer in a band you have not heard of yet.',
    opener: (core) => `${core.short} is so my thing` },
  { id: 'seed:sam', name: 'Sam', age: 27, home: 'Williamsburg', x: 186, y: 140, avatar: 'sam',
    interests: ['jazz', 'natural-wine', 'dessert', 'galleries'], days: ['fri', 'sat', 'sun'], start: 17, end: 23, pay: 'either',
    bio: 'Plays piano badly and listens to it well.',
    opener: (core) => `${core.short}, yes please` },
];

// The drawn area the user starts with (traced from the mockup).
export const DEFAULT_AREA = [
  [96, 52], [150, 36], [205, 34], [238, 40], [262, 70], [282, 112], [274, 160], [286, 196],
  [256, 228], [196, 226], [150, 216], [122, 230], [96, 204], [82, 160], [80, 112], [74, 72],
];

export const NEIGHBORHOODS = [
  { name: 'GREENPOINT', x: 112, y: 86 },
  { name: 'WILLIAMSBURG', x: 158, y: 168 },
];
