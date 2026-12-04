// Holiday season 2026–27 (NYC). Real public events, researched Nov 30, 2026 — see docs/holiday-routes.md for sources.
// "TBC" = last confirmed for 2025, may change. Prices are for two people; null = varies, see the official site.
// ticketUrl = the event's OFFICIAL ticket page. Buying through our link earns a free cookie from the Date Quest team
// (handed out by us — no venue partnership). Quest packs are free for a limited time.

// ---------- Midtown map (x 0–358, y 28–234): 59th St ≈ y 74, 50th ≈ 122, 42nd ≈ 168, 34th ≈ 210; 6th Ave ≈ x 165, 5th ≈ 225 ----------
// ---------- Citywide map: Bronx top, Manhattan center-left, Queens right, Brooklyn bottom ----------
export const HOLIDAY_CORES = [
  // Midtown
  { id: 'rock-rink', region: 'midtown', holiday: true, name: 'Skate under the Rockefeller tree', venue: 'The Rink at Rockefeller Center', short: 'skating under the tree',
    tags: ['skating', 'park-walks', 'photo-walks'], x: 196, y: 126, open: 10, close: 23, mins: 60, price: 44,
    season: 'Rink open Oct 10 – Mar 27 · tree lit Dec 2 through mid-Jan', priceNote: 'from $22 each, skates extra',
    ticketUrl: 'https://www.rockefellercenter.com/tickets/the-rink-at-rockefeller-center/',
    perks: ['Timed entry', 'Tree views'], blurb: 'Book a timed session; go after dark when the tree is lit.' },
  { id: 'top-rock-tree', region: 'midtown', holiday: true, name: 'Tree up close + Top of the Rock', venue: 'Holiday Top of the Rock', short: 'the tree from up close and up top',
    tags: ['photo-walks', 'rooftops', 'sunsets'], x: 184, y: 118, open: 8, close: 23, mins: 75, price: null,
    season: 'Dec 3 – Jan 3 · daily 8am–midnight', priceNote: 'every holiday ticket includes up-close tree viewing',
    ticketUrl: 'https://www.rockefellercenter.com/holiday-top-of-the-rock',
    perks: ['Tree viewing included'], blurb: 'Start at the tree-viewing entrance on 50th St, then ride up for the skyline.' },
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
    season: 'Open daily Oct 28 – Mar 16', priceNote: 'tickets on the official site',
    ticketUrl: 'https://wollmanrinknyc.com',
    perks: ['Skyline views'], blurb: 'The skyline-over-the-trees rink. Walk past The Pond and Gapstow Bridge after.' },
  { id: 'gct-trains', region: 'midtown', holiday: true, name: 'Holiday Train Show + Holiday Fair', venue: 'Grand Central Terminal', short: 'Grand Central’s holiday trains',
    tags: ['museums', 'flea-markets', 'galleries'], x: 266, y: 172, open: 10, close: 19, mins: 60, price: 0,
    season: 'Train Show Nov 13 – Feb · Holiday Fair Nov 9 – Dec 24', priceNote: 'free',
    perks: ['Free', 'Indoors'], blurb: 'Miniature trains in the Transit Museum gallery, then the fair in Vanderbilt Hall.' },
  { id: 'union-market', region: 'midtown', holiday: true, name: 'Union Square Holiday Market crawl', venue: 'Union Square Holiday Market', short: 'the Union Square market',
    tags: ['food-markets', 'hole-in-the-wall', 'flea-markets', 'dessert'], x: 206, y: 226, open: 11, close: 20, mins: 90, price: 0,
    season: 'Nov 12 – Dec 24', priceNote: 'free entry',
    perks: ['~200 vendors'], blurb: 'The city’s oldest holiday market. Eat your way through, one stall each.' },

  // Citywide
  { id: 'lightscape', region: 'citywide', holiday: true, name: 'Lightscape light trail', venue: 'Brooklyn Botanic Garden', short: 'Lightscape',
    tags: ['park-walks', 'photo-walks', 'galleries', 'live-gigs'], x: 186, y: 198, open: 16.5, close: 22, mins: 90, price: 58,
    season: 'Nov 20 – Jan 3 · evenings, timed entry', priceNote: 'value nights from $29 each; peak dates cost more',
    ticketUrl: 'https://www.bbg.org/lightscape',
    perks: ['New trail this year'], blurb: 'A mile-long after-dark trail of light installations set to music. Book early — popular nights sell out.' },
  { id: 'nybg-trains', region: 'citywide', holiday: true, name: 'NYBG Holiday Train Show', venue: 'New York Botanical Garden', short: 'the NYBG Holiday Train Show',
    tags: ['museums', 'park-walks', 'galleries'], x: 216, y: 46, open: 10, close: 18, mins: 90, price: null,
    season: 'Nov 14 – Jan 10', priceNote: 'timed tickets on nybg.org',
    ticketUrl: 'https://www.nybg.org',
    perks: ['Landmarks made of plants'], blurb: 'Model trains through NYC landmarks built from bark, leaves and pinecones.' },
  { id: 'dyker-lights', region: 'citywide', holiday: true, name: 'Dyker Heights Christmas lights walk', venue: 'Dyker Heights, Brooklyn', short: 'the Dyker Heights lights',
    tags: ['park-walks', 'photo-walks', 'street-art'], x: 132, y: 226, open: 17, close: 22, mins: 75, price: 0,
    season: 'Early Dec – first week of Jan · 11th–13th Ave, 83rd–86th St', priceNote: 'free',
    perks: ['Free', 'Cocoa stands on the block'], blurb: 'Over-the-top houses. Walk, don’t drive — homeowners sell hot chocolate along the way.' },
  { id: 'roebling-rink', region: 'citywide', holiday: true, name: 'Skate under the Brooklyn Bridge', venue: 'Roebling Rink, Brooklyn Bridge Park', short: 'skating under the Brooklyn Bridge',
    tags: ['skating', 'sunsets', 'park-walks'], x: 146, y: 168, open: 10.5, close: 21, mins: 60, price: null,
    season: 'Open daily from Nov 14 · first two sessions each day are free', priceNote: 'free early sessions, limited; others ticketed',
    ticketUrl: 'https://roeblingrink.com',
    perks: ['Skyline + bridge views'], blurb: 'Free tickets for the 10:30 and 12:30 sessions go fast — book online.' },
];

export const HOLIDAY_ADDONS = [
  // Midtown
  { id: 'columbus-market', region: 'midtown', holiday: true, name: 'Columbus Circle market cocoa crawl', label: 'HOLIDAY MARKET', tags: ['food-markets', 'dessert'], x: 82, y: 78, free: true,
    until: 'Dec 1 – 31', open: 11, close: 21, mins: 45, tile: '#FFD9E3', reward: 'Hot cocoa for two' },
  { id: 'window-hunt', region: 'midtown', holiday: true, name: 'Window hunt: Saks → Bergdorf → Tiffany', label: 'WINDOWS', tags: ['photo-walks', 'galleries'], x: 232, y: 96, free: true,
    until: 'best after 5pm', open: 17, close: 23, mins: 45, tile: '#D3EBFF', reward: 'A printed photo of you two' },
  { id: 'menorah-gap', region: 'midtown', holiday: true, name: 'World’s largest menorah lighting', label: 'HANUKKAH', tags: ['photo-walks', 'live-gigs'], x: 236, y: 78, free: true,
    until: 'nightly Dec 4 – 12', open: 17, close: 20, mins: 30, tile: '#D3EBFF', reward: 'Donuts for two' },
  { id: 'bryant-shops', region: 'midtown', holiday: true, name: 'Holiday Shops gift swap', label: 'SHOPS', tags: ['flea-markets', 'food-markets'], x: 172, y: 166, free: true,
    until: 'through Jan 3', open: 11, close: 20, mins: 45, tile: '#D3F0C6', reward: '$5 off at a kiosk' },
  { id: 'gct-whisper', region: 'midtown', holiday: true, name: 'Grand Central trains + whispering gallery', label: 'INDOORS', tags: ['museums', 'galleries'], x: 260, y: 180, free: true,
    until: 'Mon–Fri til 7:30pm', open: 8, close: 19.5, mins: 40, days: ['fri'], tile: '#D3EBFF', reward: 'A mini train-print' },
  { id: 'macys-herald', region: 'midtown', holiday: true, name: 'Macy’s windows + Holiday Square', label: 'HERALD SQ', tags: ['photo-walks', 'flea-markets', 'dessert'], x: 150, y: 210, free: true,
    until: 'Nov 12 – Jan 2', open: 10, close: 22, mins: 45, tile: '#FFEB99', reward: 'A free ornament' },

  // Citywide
  { id: 'bk-menorah', region: 'citywide', holiday: true, name: 'Grand Army Plaza menorah, Brooklyn', label: 'HANUKKAH', tags: ['live-gigs', 'food-markets'], x: 172, y: 188, free: true,
    until: 'nightly Dec 4 – 12 · latkes', open: 17, close: 20, mins: 30, tile: '#D3EBFF', reward: 'Hot drinks for two' },
  { id: 'fad-dumbo', region: 'citywide', holiday: true, name: 'FAD holiday market at Empire Stores', label: 'MAKERS', tags: ['flea-markets', 'galleries', 'plant-shops'], x: 152, y: 162, free: true,
    until: 'daily Nov 30 – Dec 20', open: 11, close: 20, mins: 45, tile: '#D3F0C6', reward: 'A small maker gift' },
  { id: 'dumbo-flea', region: 'citywide', holiday: true, name: 'Brooklyn Flea DUMBO holiday edition', label: 'VINTAGE', tags: ['thrift', 'flea-markets'], x: 140, y: 172, free: true,
    until: 'Sat–Sun through December', open: 10, close: 17, mins: 60, days: ['sat', 'sun'], tile: '#FFEB99', reward: '$5 off vintage' },
  { id: 'dyker-cocoa', region: 'citywide', holiday: true, name: 'Dyker Heights best-house vote', label: 'LIGHTS', tags: ['photo-walks', 'dessert'], x: 140, y: 222, free: true,
    until: 'evenings, early Dec – early Jan', open: 17, close: 22, mins: 45, tile: '#FFD9E3', reward: 'Cocoa for two' },

  // North Brooklyn (existing map)
  { id: 'wburg-winter-village', region: 'brooklyn', holiday: true, name: 'Williamsburg Winter Village', label: 'HOLIDAY · WEEKENDS', tags: ['food-markets', 'flea-markets', 'dessert'], x: 170, y: 122,
    venueCost: '~$12 entry each (2025)', ticketUrl: 'https://www.williamsburgwintervillage.com',
    until: 'Fri–Sun in Dec (2026 dates TBC)', open: 12, close: 22, mins: 60, days: ['fri', 'sat', 'sun'], tile: '#FFD9E3', reward: 'Spiked cider for two' },
  { id: 'vale-rink', region: 'brooklyn', holiday: true, name: 'Rooftop rink at Westlight', label: 'HOLIDAY · ROOFTOP', tags: ['skating', 'rooftops', 'sunsets'], x: 186, y: 150,
    venueCost: 'pay at the rink',
    until: 'winter (2026 dates TBC)', open: 12, close: 23, mins: 60, tile: '#D3EBFF', reward: 'A cocoa upgrade' },
  { id: 'greenpointers-market', region: 'brooklyn', holiday: true, name: 'Greenpointers Holiday Market', label: 'HOLIDAY · DEC 6', tags: ['flea-markets', 'food-markets', 'plant-shops'], x: 110, y: 70, free: true,
    until: 'Sun Dec 6, one day only', open: 11, close: 18, mins: 45, days: ['sun'], tile: '#D3F0C6', reward: 'Mulled wine for two' },
];

const pack = (...cards) => cards;
export const HOLIDAY_PACKS = {
  'columbus-market': pack(
    { id: 'ornament', kind: 'pick', title: 'Ornament call', prompt: 'Which ornament would go on your tree first?', options: ['Pickle', 'Tiny NYC taxi', 'Glass bagel', 'Classic red ball'], seed: 'Glass bagel' },
    { id: 'under-10', kind: 'secret', title: 'Under $10', prompt: 'One gift from this market under $10 that you’d get them. Describe it, don’t buy it.', seed: 'hand-knit mittens, the ugly ones' },
    { id: 'tiniest', kind: 'dare', title: 'Tiniest thing', prompt: 'Find the tiniest thing for sale in the whole market. Show each other.' }),
  'window-hunt': pack(
    { id: 'hidden', kind: 'dare', title: 'Hidden detail', prompt: 'Find one tiny hidden detail in a window that the other person missed.' },
    { id: 'best-window', kind: 'pick', title: 'Best window', prompt: 'Best windows on the walk?', options: ['Saks', 'Bergdorf', 'Tiffany', 'Somewhere else'], seed: 'Bergdorf' },
    { id: 'caption', kind: 'secret', title: 'Your window', prompt: 'If the two of you were a window display, what’s the scene?', seed: 'two people arguing about cocoa vs cider' }),
  'menorah-gap': pack(
    { id: 'light', kind: 'dare', title: 'Count the lights', prompt: 'Count tonight’s candles out loud together when they’re lit.' },
    { id: 'donut', kind: 'pick', title: 'Donut call', prompt: 'Jelly donut or chocolate gelt?', options: ['Jelly donut', 'Chocolate gelt', 'Both, obviously'], seed: 'Both, obviously' },
    { id: 'bright', kind: 'secret', title: 'Something bright', prompt: 'One small thing that made your week brighter.', seed: 'my roommate made soup' }),
  'bryant-shops': pack(
    { id: 'swap', kind: 'secret', title: 'Gift swap', prompt: 'Pick a $20 gift for them from any kiosk. Describe it in five words.', seed: 'candle that smells like snow' },
    { id: 'rink-photo', kind: 'dare', title: 'Rink photo', prompt: 'One photo with the rink and the library behind you. One take.' },
    { id: 'cocoa-cider', kind: 'pick', title: 'Warm-up', prompt: 'What are you drinking at the Lodge?', options: ['Hot cocoa', 'Mulled wine', 'Cider', 'Nothing, I’m tough'], seed: 'Hot cocoa' }),
  'gct-whisper': pack(
    { id: 'whisper', kind: 'dare', title: 'Whispering gallery', prompt: 'Outside the Oyster Bar, stand in opposite corners and whisper one compliment into the wall.' },
    { id: 'train', kind: 'secret', title: 'Next train', prompt: 'If you could take a train anywhere this winter, where?', seed: 'Montreal, for the bagels' },
    { id: 'tiny-train', kind: 'pick', title: 'Favorite miniature', prompt: 'Best part of the train show?', options: ['The tiny Grand Central', 'The North Pole', 'The subway cars'], seed: 'The tiny Grand Central' }),
  'macys-herald': pack(
    { id: 'ornament-gift', kind: 'dare', title: 'Ornament swap', prompt: 'At Holiday Square, each pick one ornament for the other. Under $8.' },
    { id: 'holiday-movie', kind: 'secret', title: 'Movie night', prompt: 'The holiday movie you’d watch together. Reveal together.', seed: 'Elf' },
    { id: 'window-fav', kind: 'pick', title: 'Window vote', prompt: 'Which Macy’s window would you live in?', options: ['The first one', 'The middle one', 'The last one'], seed: 'The middle one' }),
  'bk-menorah': pack(
    { id: 'latke', kind: 'pick', title: 'Latke verdict', prompt: 'Applesauce or sour cream?', options: ['Applesauce', 'Sour cream', 'Both'], seed: 'Sour cream' },
    { id: 'song', kind: 'dare', title: 'Sing along', prompt: 'Join one song with the crowd, even if you only know the chorus.' },
    { id: 'tradition', kind: 'secret', title: 'Your tradition', prompt: 'One winter tradition from your family you’d keep forever.', seed: 'everyone makes dumplings on the first snow' }),
  'fad-dumbo': pack(
    { id: 'maker-gift', kind: 'secret', title: 'Maker gift', prompt: 'Find one handmade thing that feels like them. Describe it.', seed: 'a tiny ceramic frog' },
    { id: 'bridge', kind: 'dare', title: 'Bridge shot', prompt: 'Step outside for the classic Manhattan Bridge photo on Washington St. Both in it.' },
    { id: 'make', kind: 'pick', title: 'If you made things', prompt: 'What would you sell here?', options: ['Candles', 'Prints', 'Pottery', 'Hot sauce'], seed: 'Pottery' }),
  'dumbo-flea': pack(
    { id: 'outfit', kind: 'dare', title: '$15 find', prompt: 'Each find one vintage thing under $15 for the other. Show, don’t buy.' },
    { id: 'era', kind: 'pick', title: 'Your era', prompt: 'Which decade would you dress in forever?', options: ['70s', '80s', '90s', 'Y2K'], seed: '90s' },
    { id: 'story', kind: 'secret', title: 'Object story', prompt: 'Pick any old object here and invent who owned it.', seed: 'a jazz pianist who never paid rent' }),
  'dyker-cocoa': pack(
    { id: 'best-house', kind: 'pick', title: 'Best house', prompt: 'Which house wins tonight?', options: ['The giant toy soldiers', 'The all-white lights', 'The inflatables', 'The one with music'], seed: 'The one with music' },
    { id: 'cocoa', kind: 'dare', title: 'Cocoa stop', prompt: 'Buy one cocoa from a house stand and split it.' },
    { id: 'own-house', kind: 'secret', title: 'Your house', prompt: 'How would you decorate your house if money didn’t matter?', seed: 'a light-up dinosaur in a Santa hat' }),
  'wburg-winter-village': pack(
    { id: 'maker', kind: 'secret', title: 'Maker pick', prompt: 'Which maker’s stall would you open if you had one?', seed: 'a tiny hot-sauce stand' },
    { id: 'santa', kind: 'dare', title: 'Santa photo', prompt: 'Get a photo near Santa (or the closest festive thing). Both in it.' },
    { id: 'snack', kind: 'pick', title: 'Snack verdict', prompt: 'Best thing you ate here?', options: ['Something sweet', 'Something savory', 'The cider'], seed: 'The cider' }),
  'vale-rink': pack(
    { id: 'skyline', kind: 'dare', title: 'Skyline lap', prompt: 'One full lap holding hands or holding the wall — your call.' },
    { id: 'building', kind: 'pick', title: 'Skyline call', prompt: 'Which building would you live in?', options: ['Empire State', 'Chrysler', 'One WTC'], seed: 'Chrysler' },
    { id: 'wish', kind: 'secret', title: 'Winter wish', prompt: 'One thing you want to do before this winter ends.', seed: 'see real snow in Central Park' }),
  'greenpointers-market': pack(
    { id: 'plant', kind: 'secret', title: 'Plant name', prompt: 'If you got them a plant today, what would you name it?', seed: 'Gerald' },
    { id: 'mulled', kind: 'dare', title: 'Toast', prompt: 'Mulled wine toast to something from tonight. Under 10 words.' },
    { id: 'stall', kind: 'pick', title: 'Best stall', prompt: 'Best stall here?', options: ['Ceramics', 'Prints', 'Candles', 'Food'], seed: 'Ceramics' }),
};
