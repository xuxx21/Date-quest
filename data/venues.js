// Real places, researched Dec 3, 2026. Prices are what you pay at the venue (no partnerships, no discounts).
// price = rough total for two (core). ticket = rough total for two (sidequest). null = varies.
// open/close: 24h hours (17.5 = 5:30pm, 25 = 1am). mins: suggested length. days: only on these days.
// Rewards are handed out by the Date Quest team (photo prints, a coffee, a postcard) — venues are not involved.
// Source for every row: docs/real-venues.md. Edit freely; double-check anything marked "verify" there.
//
// Map coordinates: each region has its own stylized map (components/MapCanvas).
//   brooklyn: Greenpoint top, Williamsburg bottom, East River on the left (x 0–358, y 28–234)
//   midtown:  59th St ≈ y 74, 50th ≈ 122, 42nd ≈ 168, 34th ≈ 210; 8th Ave ≈ x 80, 6th ≈ 165, 5th ≈ 225
//   citywide: Bronx top, Manhattan centre-left strip, Queens right, Brooklyn bottom

const PHOTO = 'A photo print of you two, from the Date Quest team';
const COFFEE = 'Coffee on us for your next date';
const DRINK = 'First drink on us next time';
const CARD = 'A handwritten postcard from the Date Quest team';

export const REAL_CORES = [
  // ---------- North Brooklyn ----------
  { id: 'brooklyn-bowl', region: 'brooklyn', name: 'Bowling + live music', venue: 'Brooklyn Bowl', short: 'bowling at Brooklyn Bowl',
    tags: ['bowling', 'live-gigs', 'dj-sets'], x: 92, y: 134, open: 17, close: 24, mins: 75, price: 80,
    priceNote: 'lane $35 per half hour Fri–Sun, shoes $5.95 each, pay there', perks: ['21+ after 6pm', 'Closed Mondays'],
    blurb: 'Sixteen lanes inside a concert hall. Grab a lane for an hour, stay if the band is good.' },
  { id: 'barcade', region: 'brooklyn', name: 'Arcade games + craft beer', venue: 'Barcade', short: 'Barcade',
    tags: ['arcades', 'craft-beer', 'board-games'], x: 196, y: 160, open: 16, close: 26, mins: 75, price: 40,
    priceNote: 'beers ~$7, games by the quarter', perks: ['21+', 'Open late'],
    blurb: 'The original arcade bar. Pick one cabinet each and teach the other your game.' },
  { id: 'nitehawk', region: 'brooklyn', name: 'Dinner-and-a-movie in one seat', venue: 'Nitehawk Cinema', short: 'a movie at Nitehawk',
    tags: ['indie-films', 'hole-in-the-wall'], x: 116, y: 165, open: 11, close: 24, mins: 120, price: 60,
    priceNote: 'tickets $18 + $2 fee each; food and drinks ordered to your seat', perks: ['Food to your seat', 'Indie + repertory'],
    blurb: 'Order on a slip of paper, it arrives in the dark. Agree on the film over chat first.' },
  { id: 'vital-climbing', region: 'brooklyn', name: 'Bouldering for two', venue: 'VITAL Climbing Brooklyn', short: 'bouldering at VITAL',
    tags: ['climbing', 'yoga'], x: 110, y: 126, open: 9, close: 23, mins: 90, price: 86,
    priceNote: 'day pass $38 each (includes a class) + tax, shoes $5', perks: ['Beginner class included'],
    blurb: 'Take the intro class together, then pick three easy problems to finish as a team.' },
  { id: 'bcc-comedy', region: 'brooklyn', name: 'Improv + stand-up night', venue: 'Brooklyn Comedy Collective', short: 'a comedy show',
    tags: ['comedy', 'improv', 'theater'], x: 230, y: 184, open: 19, close: 24, mins: 75, price: 40,
    priceNote: 'many shows $10–25 each, some free; check brooklyncc.com', perks: ['Shows Tue–Sun'],
    blurb: 'Small rooms, weird and very funny. Sit in the middle so nobody gets picked on.' },
  { id: 'choplet', region: 'brooklyn', name: 'Pottery wheel class', venue: 'Choplet Ceramic Studio', short: 'a pottery class',
    tags: ['pottery', 'natural-wine', 'cooking-class'], x: 134, y: 174, open: 18, close: 22, mins: 120, price: 175,
    priceNote: '~$75–100 each, book a class ahead', perks: ['Book ahead', 'You keep what you make'],
    blurb: 'A beginner wheel class. The team will photograph your pieces when they come out of the kiln.' },
  { id: 'le-fanfare', region: 'brooklyn', name: 'Italian dinner + live jazz', venue: 'Le Fanfare', short: 'dinner and jazz at Le Fanfare',
    tags: ['jazz', 'natural-wine', 'live-gigs'], x: 95, y: 54, open: 17.5, close: 23, mins: 90, price: 85,
    priceNote: '~$35–50 each with a glass of wine', perks: ['Jazz Fri–Sun', 'Michelin Bib Gourmand'],
    blurb: 'Sardinian pasta at the north tip of Greenpoint, with a jazz band Fri–Sat 8:30 and Sun 7:30.' },
  { id: 'st-mazie', region: 'brooklyn', name: 'Cellar jazz supper club', venue: 'St. Mazie Bar & Supper Club', short: 'a cellar jazz set',
    tags: ['jazz', 'hidden-bars', 'live-gigs'], x: 168, y: 176, open: 19, close: 24, mins: 90, price: 105,
    priceNote: 'show ticket plus a $35 minimum spend each', perks: ['Live music nightly'],
    blurb: 'Candles, a small stage and cocktails in a 1920s-style basement.' },
  { id: 'laser-wolf', region: 'brooklyn', name: 'Rooftop skewers + skyline', venue: 'Laser Wolf Brooklyn', short: 'rooftop dinner at Laser Wolf',
    tags: ['rooftops', 'sunsets', 'hole-in-the-wall'], x: 96, y: 142, open: 17, close: 23, mins: 90, price: 140,
    priceNote: '~$70 each', perks: ['Book early', 'Bar seats for walk-ins'],
    blurb: 'Israeli grill on the Hoxton roof, Manhattan skyline across the river. Hard to book — try the bar.' },
  { id: 'four-horsemen', region: 'brooklyn', name: 'Natural wine + small plates', venue: 'The Four Horsemen', short: 'natural wine at The Four Horsemen',
    tags: ['natural-wine', 'hidden-bars'], x: 150, y: 175, open: 17.5, close: 22.75, mins: 90, price: 150,
    priceNote: '~$60–90 each for dinner; a glass at the bar ~$15', perks: ['Bar is walk-in only', 'Michelin star'],
    blurb: 'Tiny room, huge wine list. Ask the staff to pick a glass for each of you.' },
  { id: 'sunday-in-brooklyn', region: 'brooklyn', name: 'Long brunch or easy dinner', venue: 'Sunday in Brooklyn', short: 'brunch at Sunday in Brooklyn',
    tags: ['brunch', 'dessert', 'coffee'], x: 110, y: 180, open: 9.5, close: 22, mins: 75, price: 70,
    priceNote: '~$35 each', perks: ['Open daily'],
    blurb: 'Split the malted pancakes. Brunch until 4:30, dinner from 5.' },

  // ---------- Midtown ----------
  { id: 'moma', region: 'midtown', name: 'MoMA, one floor each', venue: 'MoMA', short: 'MoMA',
    tags: ['museums', 'galleries'], x: 210, y: 106, open: 10.5, close: 17.5, mins: 90, price: 60,
    priceNote: '$30 each ($17 students); free Fri 5:30–8:30 for NY residents', perks: ['Open till 8:30 Fri'],
    blurb: 'Each of you picks one floor. Meet at the sculpture garden after.' },
  { id: 'birdland', region: 'midtown', name: 'A set at Birdland', venue: 'Birdland Jazz Club', short: 'a jazz set at Birdland',
    tags: ['jazz', 'live-gigs'], x: 66, y: 154, open: 17, close: 24, mins: 90, price: 110,
    priceNote: 'cover $25–45 each + $20 food/drink minimum per set', perks: ['Shows ~5:30, 7, 8:30'],
    blurb: 'The classic Theater District jazz club. Bar seats are cheaper than tables.' },
  { id: 'broadway-comedy', region: 'midtown', name: 'Stand-up near Times Square', venue: 'Broadway Comedy Club', short: 'a stand-up show',
    tags: ['comedy'], x: 66, y: 106, open: 19, close: 24, mins: 90, price: 95,
    priceNote: 'tickets ~$20–25 each + two-drink minimum', perks: ['Several shows a night'],
    blurb: 'Headliners from late-night TV. Non-alcoholic drinks count toward the minimum.' },
  { id: 'space-karaoke', region: 'midtown', name: 'Private karaoke room', venue: 'Space Karaoke (Koreatown)', short: 'karaoke in Koreatown',
    tags: ['karaoke', 'dj-sets'], x: 190, y: 220, open: 17, close: 27, mins: 60, price: 60,
    priceNote: '~$40 an hour for a small room — call to confirm', perks: ['Open till 3–5am'],
    blurb: 'A room just for two. Rule: you each pick the other one’s first song.' },
  { id: 'her-name-is-han', region: 'midtown', name: 'Korean home-style dinner', venue: 'Her Name is Han', short: 'dinner at Her Name is Han',
    tags: ['hole-in-the-wall', 'ramen'], x: 240, y: 224, open: 17.5, close: 22, mins: 75, price: 85,
    priceNote: '~$35–50 each', perks: ['Book a few days ahead'],
    blurb: 'Cozy Korean bistro a block from Koreatown. Share the bossam.' },

  // ---------- All NYC ----------
  { id: 'village-vanguard', region: 'citywide', name: 'A night at the Village Vanguard', venue: 'Village Vanguard', short: 'the Village Vanguard',
    tags: ['jazz', 'live-gigs'], x: 132, y: 150, open: 19, close: 24, mins: 90, price: 100,
    priceNote: '$30 cover + $20 minimum each; buy weekend tickets ahead', perks: ['Since 1935'],
    blurb: 'The most famous basement in jazz. Two sets a night.' },
  { id: 'momi', region: 'citywide', name: 'Museum of the Moving Image', venue: 'Museum of the Moving Image', short: 'the Moving Image museum',
    tags: ['indie-films', 'museums'], x: 214, y: 96, open: 12, close: 18, mins: 90, price: 40,
    priceNote: '$20 each; free Thu 2–6pm; films $15', perks: ['Fri open till 8'],
    blurb: 'Muppets, arcade cabinets and film history in Astoria. Catch a screening after.' },
  { id: 'moma-ps1', region: 'citywide', name: 'MoMA PS1 (free)', venue: 'MoMA PS1', short: 'MoMA PS1',
    tags: ['galleries', 'museums', 'street-art'], x: 200, y: 112, open: 12, close: 18, mins: 75, price: 0,
    priceNote: 'free for everyone through 2028 — reserve online', perks: ['Free', 'Closed Tue–Wed'],
    blurb: 'Contemporary art in an old school building in Long Island City.' },
  { id: 'arthur-avenue', region: 'citywide', name: 'Bronx Little Italy food walk', venue: 'Arthur Avenue', short: 'a food walk on Arthur Avenue',
    tags: ['food-markets', 'hole-in-the-wall'], x: 228, y: 58, open: 10, close: 20, mins: 90, price: 45,
    priceNote: '~$15–30 each; some shops cash only', perks: ['Market open daily'],
    blurb: 'Start in the Arthur Avenue Retail Market, then pick one bakery each.' },
];

export const REAL_ADDONS = [
  // ---------- North Brooklyn ----------
  { id: 'brooklyn-brewery', region: 'brooklyn', name: 'Tasting room at Brooklyn Brewery', label: 'CRAFT BEER', tags: ['craft-beer', 'trivia'], x: 100, y: 138,
    ticket: 30, venueCost: '~$10–20 each at the bar', open: 16, close: 21, mins: 45, tile: '#FFEB99', reward: DRINK },
  { id: 'westlight', region: 'brooklyn', name: 'Drinks at Westlight, 22 floors up', label: 'ROOFTOP', tags: ['rooftops', 'sunsets'], x: 104, y: 132,
    ticket: 60, venueCost: '~$20–40 each', open: 16, close: 24, mins: 60, tile: '#D3EBFF', reward: PHOTO },
  { id: 'lindustrie', region: 'brooklyn', name: 'A slice at L’Industrie', label: 'BEST SLICE', tags: ['hole-in-the-wall'], x: 150, y: 186,
    ticket: 30, venueCost: '~$10–20 each', open: 12, close: 22, mins: 30, tile: '#FFD9E3', reward: COFFEE },
  { id: 'taqueria-ramirez', region: 'brooklyn', name: 'Tacos at Taqueria Ramirez', label: 'TACOS', tags: ['hole-in-the-wall'], x: 82, y: 100,
    ticket: 35, venueCost: '~$15–20 each', open: 17, close: 22, mins: 30, days: ['fri', 'sat', 'sun'], tile: '#FFD9E3', reward: COFFEE },
  { id: 'peter-pan', region: 'brooklyn', name: 'Donuts at Peter Pan', label: 'SWEET', tags: ['dessert', 'coffee'], x: 130, y: 110,
    ticket: 12, venueCost: 'under $10 each, cash only', open: 6, close: 18, mins: 25, tile: '#D3F0C6', reward: COFFEE },
  { id: 'kettl', region: 'brooklyn', name: 'Matcha at Kettl', label: 'TEA', tags: ['tea', 'coffee'], x: 92, y: 96,
    ticket: 30, venueCost: '~$10–20 each', open: 9, close: 19, mins: 40, tile: '#D3F0C6', reward: COFFEE },
  { id: 'word-books', region: 'brooklyn', name: 'Book swap at Word', label: 'QUIET', tags: ['bookstores'], x: 80, y: 90,
    ticket: 0, free: true, open: 11, close: 19, mins: 40, tile: '#D3F0C6', reward: CARD },
  { id: 'beacons-closet', region: 'brooklyn', name: 'Thrift dare at Beacon’s Closet', label: 'VINTAGE', tags: ['thrift'], x: 140, y: 118,
    ticket: 0, free: true, open: 11, close: 20, mins: 45, tile: '#FFEB99', reward: PHOTO },
  { id: 'artists-fleas', region: 'brooklyn', name: 'Artists & Fleas market', label: 'WEEKENDS', tags: ['flea-markets', 'thrift'], x: 104, y: 152,
    ticket: 0, free: true, open: 11, close: 19, mins: 45, days: ['sat', 'sun'], tile: '#FFD9E3', reward: CARD },
  { id: 'the-gutter', region: 'brooklyn', name: 'A game at The Gutter', label: 'BOWLING BAR', tags: ['bowling', 'craft-beer'], x: 112, y: 122,
    ticket: 50, venueCost: '~$40–45 per lane per hour', open: 17, close: 26, mins: 60, tile: '#D3EBFF', reward: DRINK },

  // ---------- Midtown ----------
  { id: 'rough-trade', region: 'midtown', name: 'Record digging at Rough Trade', label: 'RECORDS', tags: ['records', 'live-gigs'], x: 195, y: 124,
    ticket: 0, free: true, open: 10, close: 20, mins: 40, tile: '#D3EBFF', reward: CARD },
  { id: 'kinokuniya', region: 'midtown', name: 'Kinokuniya books + café', label: 'BOOKS', tags: ['bookstores', 'tea'], x: 170, y: 176,
    ticket: 20, venueCost: 'free to browse; café ~$10 each', open: 10, close: 19.5, mins: 40, tile: '#D3F0C6', reward: COFFEE },
  { id: 'urban-hawker', region: 'midtown', name: 'Urban Hawker food hall', label: 'FOOD HALL', tags: ['food-markets', 'hole-in-the-wall'], x: 142, y: 122,
    ticket: 40, venueCost: '~$15–25 each', open: 10, close: 21, mins: 45, tile: '#FFD9E3', reward: COFFEE },
  { id: 'totto-ramen', region: 'midtown', name: 'Ramen at Totto', label: 'RAMEN', tags: ['ramen'], x: 66, y: 112,
    ticket: 45, venueCost: '~$20–25 each; expect a line', open: 17.5, close: 23, mins: 45, tile: '#FFD9E3', reward: COFFEE },
  { id: 'los-tacos', region: 'midtown', name: 'Tacos at Los Tacos No.1', label: 'TACOS', tags: ['hole-in-the-wall'], x: 100, y: 162,
    ticket: 30, venueCost: '~$10–20 each', open: 11, close: 23, mins: 30, tile: '#FFD9E3', reward: COFFEE },

  // ---------- All NYC ----------
  { id: 'chelsea-market', region: 'citywide', name: 'Grazing at Chelsea Market', label: 'FOOD MARKET', tags: ['food-markets'], x: 136, y: 142,
    ticket: 45, venueCost: '~$15–30 each', open: 8, close: 22, mins: 45, tile: '#FFD9E3', reward: COFFEE },
  { id: 'high-line', region: 'citywide', name: 'Walk the High Line', label: 'FREE WALK', tags: ['park-walks', 'photo-walks'], x: 138, y: 132,
    ticket: 0, free: true, open: 7, close: 19, mins: 45, tile: '#D3F0C6', reward: PHOTO },
  { id: 'katzs', region: 'citywide', name: 'Split a pastrami at Katz’s', label: 'CLASSIC', tags: ['hole-in-the-wall'], x: 141, y: 156,
    ticket: 35, venueCost: '~$30 for one sandwich to share', open: 8, close: 23, mins: 45, tile: '#FFD9E3', reward: COFFEE },
  { id: 'janes-carousel', region: 'citywide', name: 'Jane’s Carousel ride', label: 'WATERFRONT', tags: ['photo-walks', 'sunsets'], x: 150, y: 170,
    ticket: 6, venueCost: '$3 a ride', open: 11, close: 17.8, mins: 20, tile: '#FFEB99', reward: PHOTO },
];
