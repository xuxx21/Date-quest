// Holiday season 2026–27 (NYC). Real public events, researched Nov 30, 2026 — see docs/holiday-routes.md for sources.
// Dates marked "TBC" were last confirmed for 2025 and may change. Prices are for two people.
// Rewards are CONCEPT perks for testing; we have no partnership with these venues.
//
// Holiday sidequests are free public events, so the "ticket" is the Date Quest quest pack ($5 for two).

// ---------- Midtown (its own map: x 0–358, y 28–234; see components/MapCanvas REGIONS.midtown) ----------
export const HOLIDAY_CORES = [
  { id: 'rock-rink', region: 'midtown', holiday: true, name: 'Skate under the Rockefeller tree', venue: 'The Rink at Rockefeller Center', short: 'skating under the tree',
    tags: ['skating', 'park-walks', 'photo-walks'], x: 196, y: 126, open: 10, close: 23, mins: 60, price: 44,
    season: 'Rink open Oct 10 – Mar 27 · tree lit Dec 2 through mid-Jan', priceNote: 'from $22 each, skates extra',
    perks: ['Timed entry', 'Tree views'], blurb: 'Book a timed session; go after dark when the tree is lit.' },
  { id: 'bryant-village', region: 'midtown', holiday: true, name: 'Free skate + Winter Village', venue: 'Bryant Park Winter Village', short: 'Bryant Park’s Winter Village',
    tags: ['skating', 'food-markets', 'flea-markets', 'dessert'], x: 186, y: 172, open: 8, close: 24, mins: 90, price: 0,
    season: 'Rink 8am–midnight Nov 19 – Jan 3 · Holiday Shops through Jan 3', priceNote: 'free entry, skate rental extra',
    perks: ['Free admission', '180+ kiosks'], blurb: 'Bring your own skates or rent; warm up in the rinkside Lodge after.' },
  { id: 'fifth-windows', region: 'midtown', holiday: true, name: 'Fifth Ave windows + Saks light show', venue: 'Saks Fifth Avenue → Bergdorf Goodman', short: 'the Fifth Avenue windows',
    tags: ['photo-walks', 'galleries', 'street-art', 'park-walks'], x: 228, y: 118, open: 17, close: 23, mins: 75, price: 0,
    season: 'Saks windows + light show from Nov 23', priceNote: 'free',
    perks: ['Free', 'Best after 5pm'], blurb: 'Saks across from the tree, then walk up Fifth to Bergdorf’s windows at 58th.' },
  { id: 'wollman', region: 'midtown', holiday: true, name: 'Skate Wollman Rink, Central Park', venue: 'Wollman Rink', short: 'Wollman Rink',
    tags: ['skating', 'park-walks'], x: 212, y: 52, open: 10, close: 22, mins: 75, price: null,
    season: 'Open daily Oct 28 – Mar 16', priceNote: 'tickets at wollmanrinknyc.com',
    perks: ['Skyline views'], blurb: 'The skyline-over-the-trees rink. Walk past The Pond and Gapstow Bridge after.' },
  { id: 'gct-trains', region: 'midtown', holiday: true, name: 'Holiday Train Show + Holiday Fair', venue: 'Grand Central Terminal', short: 'Grand Central’s holiday trains',
    tags: ['museums', 'flea-markets', 'galleries'], x: 266, y: 172, open: 10, close: 19, mins: 60, price: 0,
    season: 'Train Show Nov 13 – Feb · Holiday Fair Nov 9 – Dec 24', priceNote: 'free',
    perks: ['Free', 'Indoors'], blurb: 'Miniature trains in the Transit Museum gallery, then the fair in Vanderbilt Hall.' },
  { id: 'union-market', region: 'midtown', holiday: true, name: 'Union Square Holiday Market crawl', venue: 'Union Square Holiday Market', short: 'the Union Square market',
    tags: ['food-markets', 'hole-in-the-wall', 'flea-markets', 'dessert'], x: 206, y: 226, open: 11, close: 20, mins: 90, price: 0,
    season: 'Nov 12 – Dec 24 · beer + wine this year', priceNote: 'free entry',
    perks: ['~200 vendors'], blurb: 'The city’s oldest holiday market. Eat your way through, one stall each.' },
];

export const HOLIDAY_ADDONS = [
  // Midtown
  { id: 'columbus-market', region: 'midtown', holiday: true, name: 'Columbus Circle market cocoa crawl', label: 'HOLIDAY MARKET', tags: ['food-markets', 'dessert'], x: 82, y: 78, ticket: 5, free: true,
    until: 'Dec 1 – 31', tile: '#FFE1DC', reward: 'Hot cocoa for two (concept)', perk: 'Event is free' },
  { id: 'window-hunt', region: 'midtown', holiday: true, name: 'Window hunt: Saks → Bergdorf → Tiffany', label: 'WINDOWS', tags: ['photo-walks', 'galleries'], x: 232, y: 96, ticket: 5, free: true,
    until: 'best 5–11pm', tile: '#E9E1FF', reward: 'A printed photo of you two (concept)', perk: 'Event is free' },
  { id: 'bryant-shops', region: 'midtown', holiday: true, name: 'Holiday Shops gift swap', label: 'SHOPS', tags: ['flea-markets', 'food-markets'], x: 172, y: 166, ticket: 5, free: true,
    until: 'through Jan 3', tile: '#DDF5E6', reward: '$5 off at a kiosk (concept)', perk: 'Event is free' },
  { id: 'gct-whisper', region: 'midtown', holiday: true, name: 'Grand Central trains + whispering gallery', label: 'INDOORS', tags: ['museums', 'galleries'], x: 260, y: 180, ticket: 5, free: true,
    until: 'Mon–Fri til 7:30pm', tile: '#DCEEFF', reward: 'A mini train-print (concept)', perk: 'Event is free' },
  { id: 'macys-herald', region: 'midtown', holiday: true, name: 'Macy’s windows + Holiday Square', label: 'HERALD SQ', tags: ['photo-walks', 'flea-markets', 'dessert'], x: 150, y: 210, ticket: 5, free: true,
    until: 'Nov 12 – Jan 2', tile: '#FFEFA8', reward: 'A free ornament (concept)', perk: 'Event is free' },

  // North Brooklyn (existing map)
  { id: 'wburg-winter-village', region: 'brooklyn', holiday: true, name: 'Williamsburg Winter Village', label: 'HOLIDAY · WEEKENDS', tags: ['food-markets', 'flea-markets', 'dessert'], x: 170, y: 122, ticket: 24, free: false,
    until: 'Fri–Sun in Dec (2026 dates TBC)', tile: '#FFE1DC', reward: 'Spiked cider for two (concept)', perk: '~$12 entry each' },
  { id: 'vale-rink', region: 'brooklyn', holiday: true, name: 'Rooftop rink at Westlight', label: 'HOLIDAY · ROOFTOP', tags: ['skating', 'rooftops', 'sunsets'], x: 186, y: 150, ticket: 5, free: true,
    until: 'winter (2026 dates TBC)', tile: '#DCEEFF', reward: 'A cocoa upgrade (concept)', perk: 'Pay at the rink' },
  { id: 'greenpointers-market', region: 'brooklyn', holiday: true, name: 'Greenpointers Holiday Market', label: 'HOLIDAY · DEC 6', tags: ['flea-markets', 'food-markets', 'plant-shops'], x: 110, y: 70, ticket: 5, free: true,
    until: 'Sun Dec 6, one day only', tile: '#DDF5E6', reward: 'Mulled wine for two (concept)', perk: 'Event is free' },
];

export const HOLIDAY_PACKS = {
  'columbus-market': [
    { id: 'ornament', kind: 'pick', title: 'Ornament call', prompt: 'Which ornament would go on your tree first?', options: ['Pickle', 'Tiny NYC taxi', 'Glass bagel', 'Classic red ball'], seed: 'Glass bagel' },
    { id: 'under-10', kind: 'secret', title: 'Under $10', prompt: 'One gift from this market under $10 that you’d get them. Describe it, don’t buy it.', seed: 'hand-knit mittens, the ugly ones' },
    { id: 'tiniest', kind: 'dare', title: 'Tiniest thing', prompt: 'Find the tiniest thing for sale in the whole market. Show each other.' },
  ],
  'window-hunt': [
    { id: 'hidden', kind: 'dare', title: 'Hidden detail', prompt: 'Find one tiny hidden detail in a window that the other person missed.' },
    { id: 'best-window', kind: 'pick', title: 'Best window', prompt: 'Best windows on the walk?', options: ['Saks', 'Bergdorf', 'Tiffany', 'Somewhere else'], seed: 'Bergdorf' },
    { id: 'caption', kind: 'secret', title: 'Your window', prompt: 'If the two of you were a window display, what’s the scene?', seed: 'two people arguing about cocoa vs cider' },
  ],
  'bryant-shops': [
    { id: 'swap', kind: 'secret', title: 'Gift swap', prompt: 'Pick a $20 gift for them from any kiosk. Describe it in five words.', seed: 'candle that smells like snow' },
    { id: 'rink-photo', kind: 'dare', title: 'Rink photo', prompt: 'One photo with the rink and the library behind you. One take.' },
    { id: 'cocoa-cider', kind: 'pick', title: 'Warm-up', prompt: 'What are you drinking at the Lodge?', options: ['Hot cocoa', 'Mulled wine', 'Cider', 'Nothing, I’m tough'], seed: 'Hot cocoa' },
  ],
  'gct-whisper': [
    { id: 'whisper', kind: 'dare', title: 'Whispering gallery', prompt: 'Outside the Oyster Bar, stand in opposite corners and whisper one compliment into the wall.' },
    { id: 'train', kind: 'secret', title: 'Next train', prompt: 'If you could take a train anywhere this winter, where?', seed: 'Montreal, for the bagels' },
    { id: 'tiny-train', kind: 'pick', title: 'Favorite miniature', prompt: 'Best part of the train show?', options: ['The tiny Grand Central', 'The North Pole', 'The subway cars'], seed: 'The tiny Grand Central' },
  ],
  'macys-herald': [
    { id: 'ornament-gift', kind: 'dare', title: 'Ornament swap', prompt: 'At Holiday Square, each pick one ornament for the other. Under $8.' },
    { id: 'holiday-movie', kind: 'secret', title: 'Movie night', prompt: 'The holiday movie you’d watch together. Reveal together.', seed: 'Elf' },
    { id: 'window-fav', kind: 'pick', title: 'Window vote', prompt: 'Which Macy’s window would you live in?', options: ['The first one', 'The middle one', 'The last one'], seed: 'The middle one' },
  ],
  'wburg-winter-village': [
    { id: 'maker', kind: 'secret', title: 'Maker pick', prompt: 'Which maker’s stall would you open if you had one?', seed: 'a tiny hot-sauce stand' },
    { id: 'santa', kind: 'dare', title: 'Santa photo', prompt: 'Get a photo near Santa (or the closest festive thing). Both in it.' },
    { id: 'snack', kind: 'pick', title: 'Snack verdict', prompt: 'Best thing you ate here?', options: ['Something sweet', 'Something savory', 'The cider'], seed: 'The cider' },
  ],
  'vale-rink': [
    { id: 'skyline', kind: 'dare', title: 'Skyline lap', prompt: 'One full lap holding hands or holding the wall — your call.' },
    { id: 'building', kind: 'pick', title: 'Skyline call', prompt: 'Which building would you live in?', options: ['Empire State', 'Chrysler', 'One WTC'], seed: 'Chrysler' },
    { id: 'wish', kind: 'secret', title: 'Winter wish', prompt: 'One thing you want to do before this winter ends.', seed: 'see real snow in Central Park' },
  ],
  'greenpointers-market': [
    { id: 'plant', kind: 'secret', title: 'Plant name', prompt: 'If you got them a plant today, what would you name it?', seed: 'Gerald' },
    { id: 'mulled', kind: 'dare', title: 'Toast', prompt: 'Mulled wine toast to something from tonight. Under 10 words.' },
    { id: 'stall', kind: 'pick', title: 'Best stall', prompt: 'Best stall here?', options: ['Ceramics', 'Prints', 'Candles', 'Food'], seed: 'Ceramics' },
  ],
};
