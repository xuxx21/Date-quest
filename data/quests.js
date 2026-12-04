// Quest packs. Each sidequest ticket (data/catalog.js → ADDONS) comes with a pack of quest cards.
// Finish every card in the pack and the venue's reward unlocks. Teammates can edit this file freely.
//
// kind: 'secret' = both type an answer, revealed together
//       'pick'   = both choose an option, revealed together
//       'dare'   = a small thing to do for real, tap Done
// seed: what a pre-made match (Maya etc.) answers, so one person can demo the flow.

export const PACKS = {
  'dumplings': [
    { id: 'order', kind: 'secret', title: 'Order for them', prompt: 'Pick one dumpling for the other person. Don’t say why.', seed: 'the chili-oil ones' },
    { id: 'fold', kind: 'dare', title: 'Fold one', prompt: 'Ask the kitchen to show you one fold. Each of you folds one dumpling.' },
    { id: 'score', kind: 'pick', title: 'Best bite', prompt: 'Best dumpling of the night?', options: ['Pork & chive', 'Chili oil', 'Veggie', 'Soup'], seed: 'Chili oil' },
  ],
  'rooftop-vinyl': [
    { id: 'walk-in', kind: 'secret', title: 'Walk-in song', prompt: 'What song would play when the other one walks into a room?', seed: '“Mr. Blue Sky” – ELO' },
    { id: 'pick-record', kind: 'dare', title: 'Record swap', prompt: 'Pick a record from the crate for them. Don’t say why until it plays.' },
    { id: 'tonight', kind: 'secret', title: 'Song for tonight', prompt: 'Request one song that sums up tonight.', seed: '“Dreams” – Fleetwood Mac' },
  ],
  'pier-photo': [
    { id: 'frame', kind: 'dare', title: 'Frame it', prompt: 'Find the best frame on the pier. One photo each, no retakes.' },
    { id: 'caption', kind: 'secret', title: 'Caption', prompt: 'Caption the other person’s photo in five words or less.', seed: 'main character, golden hour' },
    { id: 'skyline', kind: 'pick', title: 'Skyline call', prompt: 'Which building would you live in?', options: ['The pointy one', 'The glass one', 'The old brick one'], seed: 'The old brick one' },
  ],
  'dessert-bar': [
    { id: 'blind', kind: 'pick', title: 'Blind bite', prompt: 'Taste the mystery bite. What is it?', options: ['Yuzu', 'Black sesame', 'Miso caramel'], seed: 'Black sesame' },
    { id: 'name-it', kind: 'secret', title: 'Name the dessert', prompt: 'If tonight were a dessert, what would it be called?', seed: 'Slow-burn crème brûlée' },
    { id: 'last-bite', kind: 'dare', title: 'Last bite', prompt: 'Rock-paper-scissors for the last bite. Winner has to share anyway.' },
  ],
  'wine-counter': [
    { id: 'guess', kind: 'pick', title: 'Guess the glass', prompt: 'Glass one: where is it from?', options: ['France', 'Italy', 'Georgia', 'New York'], seed: 'Georgia' },
    { id: 'describe', kind: 'secret', title: 'Tasting note', prompt: 'Describe glass two like it’s a person.', seed: 'a quiet poet who owns a dog' },
    { id: 'toast', kind: 'dare', title: 'Toast', prompt: 'Make a toast to something that happened tonight. Under 10 words.' },
  ],
  'pinball': [
    { id: 'call-it', kind: 'pick', title: 'Call it', prompt: 'Who wins the first ball? Call it before you play.', options: ['Me', 'Them'], seed: 'Me' },
    { id: 'one-flipper', kind: 'dare', title: 'One flipper each', prompt: 'Play one ball together: you take left, they take right.' },
    { id: 'initials', kind: 'secret', title: 'High-score name', prompt: 'Three letters for your team name on the high-score board.', seed: 'BFF' },
  ],
  'bookshop': [
    { id: 'gift', kind: 'dare', title: 'Book for them', prompt: 'Find a book you think they’d love. Ten minutes, no hints.' },
    { id: 'first-line', kind: 'secret', title: 'Why this one', prompt: 'One line on why you picked their book.', seed: 'it felt like you' },
    { id: 'shelf', kind: 'pick', title: 'Which shelf', prompt: 'Which shelf would you get lost in?', options: ['Poetry', 'Travel', 'Sci-fi', 'Cookbooks'], seed: 'Travel' },
  ],
  'night-market': [
    { id: 'stamp-1', kind: 'dare', title: 'First stamp', prompt: 'Each pick a stall for the other. Get the stamp at both.' },
    { id: 'rate', kind: 'pick', title: 'Best stall', prompt: 'Best stall so far?', options: ['Noodles', 'Skewers', 'Bao', 'Sweets'], seed: 'Bao' },
    { id: 'next-time', kind: 'secret', title: 'Next time', prompt: 'One thing you’d want to do on a second date?', seed: 'come back for the bao' },
  ],
  // ---------- Real places (data/venues.js) ----------
  'brooklyn-brewery': [
    { id: 'flight', kind: 'pick', title: 'Pick the pour', prompt: 'Which one are you ordering?', options: ['Lager', 'IPA', 'Sour', 'Something dark'], seed: 'Sour' },
    { id: 'cheers', kind: 'dare', title: 'Cheers in two languages', prompt: 'Teach each other how to say cheers in a language the other doesn’t know.' },
    { id: 'name-beer', kind: 'secret', title: 'Name a beer', prompt: 'Name a beer after tonight so far.', seed: 'Hazy First Impressions' },
  ],
  'westlight': [
    { id: 'spot', kind: 'secret', title: 'Point it out', prompt: 'Which building out there would you live in? Describe it, don’t point.', seed: 'the one with the green roof' },
    { id: 'skyline-shot', kind: 'dare', title: 'Skyline shot', prompt: 'One photo of the other person with the skyline behind. One try each.' },
    { id: 'toast', kind: 'secret', title: 'Rooftop toast', prompt: 'A toast for tonight, under ten words.', seed: 'to saying yes to things' },
  ],
  'lindustrie': [
    { id: 'order-for', kind: 'secret', title: 'Order for them', prompt: 'Pick one slice for the other person. Don’t explain.', seed: 'the burrata one' },
    { id: 'curb', kind: 'dare', title: 'Curbside', prompt: 'Eat on the sidewalk like a local. Rate the slice out of 10 at the same time.' },
    { id: 'topping', kind: 'pick', title: 'Pineapple?', prompt: 'Pineapple on pizza?', options: ['Yes', 'Never', 'Only ironically'], seed: 'Only ironically' },
  ],
  'taqueria-ramirez': [
    { id: 'pick-taco', kind: 'secret', title: 'Taco for them', prompt: 'Order one taco for the other person.', seed: 'suadero' },
    { id: 'salsa', kind: 'dare', title: 'Salsa dare', prompt: 'Each try the hottest salsa on the counter. Straight face wins.' },
    { id: 'best', kind: 'pick', title: 'Best bite', prompt: 'Best taco of the night?', options: ['Suadero', 'Pastor', 'Campechano', 'Tripa'], seed: 'Suadero' },
  ],
  'peter-pan': [
    { id: 'pick', kind: 'secret', title: 'Donut for them', prompt: 'Pick a donut for the other person.', seed: 'red velvet' },
    { id: 'split', kind: 'dare', title: 'Fair split', prompt: 'One of you cuts, the other picks the half.' },
    { id: 'shop', kind: 'pick', title: 'Weekend plan', prompt: 'Ideal Sunday morning?', options: ['Donuts + walk', 'Sleep till noon', 'Farmers market', 'Long run'], seed: 'Donuts + walk' },
  ],
  'kettl': [
    { id: 'taste', kind: 'pick', title: 'Taste test', prompt: 'Matcha or hojicha?', options: ['Matcha', 'Hojicha', 'Both, please'], seed: 'Hojicha' },
    { id: 'describe', kind: 'secret', title: 'Tasting note', prompt: 'Describe your tea like it’s a place.', seed: 'a quiet forest after rain' },
    { id: 'slow', kind: 'dare', title: 'Slow sip', prompt: 'Phones face down until both cups are empty.' },
  ],
  'word-books': [
    { id: 'gift', kind: 'dare', title: 'Book for them', prompt: 'Ten minutes: find a book you think they’d love. No hints.' },
    { id: 'why', kind: 'secret', title: 'Why this one', prompt: 'One line on why you picked their book.', seed: 'it felt like you' },
    { id: 'shelf', kind: 'pick', title: 'Which shelf', prompt: 'Which shelf would you get lost in?', options: ['Poetry', 'Travel', 'Sci-fi', 'Cookbooks'], seed: 'Travel' },
  ],
  'beacons-closet': [
    { id: 'dress', kind: 'dare', title: 'Dress them', prompt: 'Fifteen minutes: find one piece for the other to try on. Photo in the mirror.' },
    { id: 'decade', kind: 'pick', title: 'Their decade', prompt: 'Which decade does their style belong in?', options: ['70s', '80s', '90s', 'Y2K'], seed: '90s' },
    { id: 'story', kind: 'secret', title: 'Make up a story', prompt: 'Invent who owned the piece you picked before.', seed: 'a jazz drummer in 1994' },
  ],
  'artists-fleas': [
    { id: 'under-10', kind: 'secret', title: 'Under $10', prompt: 'One thing here under $10 you’d get them. Describe it, don’t buy it.', seed: 'a tiny ceramic frog' },
    { id: 'maker', kind: 'dare', title: 'Ask a maker', prompt: 'Ask one seller how they made something. Report back.' },
    { id: 'stall', kind: 'pick', title: 'Best stall', prompt: 'Best stall?', options: ['Jewelry', 'Vintage', 'Prints', 'Candles'], seed: 'Prints' },
  ],
  'the-gutter': [
    { id: 'call', kind: 'pick', title: 'Call it', prompt: 'Who wins the first frame?', options: ['Me', 'Them'], seed: 'Me' },
    { id: 'granny', kind: 'dare', title: 'Granny roll', prompt: 'Both bowl one frame two-handed between your legs.' },
    { id: 'team', kind: 'secret', title: 'Team name', prompt: 'Your bowling team name.', seed: 'Split Decisions' },
  ],
  'rough-trade': [
    { id: 'pick-record', kind: 'dare', title: 'Record for them', prompt: 'Find a record you think they’d love. Show it, explain later.' },
    { id: 'walk-in', kind: 'secret', title: 'Walk-in song', prompt: 'What song plays when the other one walks into a room?', seed: '“Mr. Blue Sky” – ELO' },
    { id: 'booth', kind: 'dare', title: 'Photo booth', prompt: 'One strip in the photo booth. No planning the poses.' },
  ],
  'kinokuniya': [
    { id: 'manga', kind: 'pick', title: 'Floor pick', prompt: 'Which floor first?', options: ['Manga', 'Stationery', 'Fiction', 'Café'], seed: 'Stationery' },
    { id: 'pen', kind: 'dare', title: 'Pen test', prompt: 'Each test a pen and write the other a three-word note.' },
    { id: 'cover', kind: 'secret', title: 'Judge a cover', prompt: 'Find the best cover in the store. What would the book be about?', seed: 'a cat who runs a bakery' },
  ],
  'urban-hawker': [
    { id: 'order-for', kind: 'secret', title: 'Order for them', prompt: 'Pick one dish from a stall for the other person.', seed: 'Hainanese chicken rice' },
    { id: 'share', kind: 'dare', title: 'Two stalls, one table', prompt: 'Each order from a different stall and swap halfway.' },
    { id: 'spice', kind: 'pick', title: 'Spice level', prompt: 'How spicy can you go?', options: ['Mild', 'Medium', 'Hot', 'Bring it'], seed: 'Hot' },
  ],
  'totto-ramen': [
    { id: 'slurp', kind: 'dare', title: 'Slurp loud', prompt: 'It’s polite here. Both slurp your first bite properly.' },
    { id: 'topping', kind: 'pick', title: 'Extra topping', prompt: 'One extra topping?', options: ['Egg', 'Pork', 'Corn', 'Spicy oil'], seed: 'Egg' },
    { id: 'comfort', kind: 'secret', title: 'Comfort food', prompt: 'Your comfort food when you’re sick?', seed: 'my mom’s congee' },
  ],
  'los-tacos': [
    { id: 'pick-taco', kind: 'secret', title: 'Taco for them', prompt: 'Order one taco for the other person.', seed: 'adobada' },
    { id: 'nopal', kind: 'dare', title: 'Try the cactus', prompt: 'Both try the nopal taco. Honest reviews.' },
    { id: 'rank', kind: 'pick', title: 'Best taco', prompt: 'Best one?', options: ['Adobada', 'Carne asada', 'Pollo', 'Nopal'], seed: 'Adobada' },
  ],
  'chelsea-market': [
    { id: 'graze', kind: 'dare', title: 'One bite each', prompt: 'Each pick one stall for the other. One bite, then move on.' },
    { id: 'oreo', kind: 'secret', title: 'Fun fact', prompt: 'This building is where the Oreo was invented. Share a fact the other doesn’t know.', seed: 'octopuses have three hearts' },
    { id: 'best', kind: 'pick', title: 'Best stall', prompt: 'Best stall?', options: ['Tacos', 'Seafood', 'Bakery', 'Something sweet'], seed: 'Bakery' },
  ],
  'high-line': [
    { id: 'frame', kind: 'dare', title: 'Frame it', prompt: 'Find the best view on the walk. One photo each, no retakes.' },
    { id: 'caption', kind: 'secret', title: 'Caption', prompt: 'Caption the other person’s photo in five words or less.', seed: 'main character, golden hour' },
    { id: 'live', kind: 'pick', title: 'Pick a window', prompt: 'Which building along the way would you live in?', options: ['Glass tower', 'Old warehouse', 'The weird one', 'None'], seed: 'Old warehouse' },
  ],
  'katzs': [
    { id: 'ticket', kind: 'dare', title: 'Hold the ticket', prompt: 'Don’t lose your ticket. Whoever holds it orders the pickles.' },
    { id: 'deli', kind: 'pick', title: 'Your order', prompt: 'Pastrami or corned beef?', options: ['Pastrami', 'Corned beef', 'Half and half'], seed: 'Pastrami' },
    { id: 'movie', kind: 'secret', title: 'Movie scene', prompt: 'Favorite movie scene set in New York?', seed: 'the diner scene in When Harry Met Sally' },
  ],
  'janes-carousel': [
    { id: 'horse', kind: 'secret', title: 'Pick their horse', prompt: 'Choose a horse for the other person. Why that one?', seed: 'the grumpy grey one' },
    { id: 'ride', kind: 'dare', title: 'Ride it', prompt: 'One ride. Wave at the Brooklyn Bridge every time it comes around.' },
    { id: 'kid', kind: 'pick', title: 'Little you', prompt: 'As a kid you were…', options: ['The loud one', 'The careful one', 'The one who wandered off', 'The bossy one'], seed: 'The one who wandered off' },
  ],
};

import { HOLIDAY_PACKS } from './holiday';
import { WARM_SECRET, WARM_PICK, INVITE } from './levels';
Object.assign(PACKS, HOLIDAY_PACKS);

// level: 'easy' | 'warm' | 'close' (see data/levels.js). key keeps the warm cards stable for one plan.
export function questsFor(sidequestId, level = 'easy', key = '') {
  const base = PACKS[sidequestId] ?? [];
  if (!base.length || level === 'easy') return base;
  let h = 7;
  for (const c of String(key) + sidequestId) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const warmSecret = WARM_SECRET[h % WARM_SECRET.length];
  const warmPick = WARM_PICK[(h >>> 4) % WARM_PICK.length];
  // Keep the venue's dare; the first two non-dare cards become warm ones.
  let swapped = 0;
  const pack = base.map(q => {
    if (q.kind === 'dare' || swapped >= 2) return q;
    swapped += 1;
    return swapped === 1 ? warmSecret : warmPick;
  });
  if (swapped === 0) pack[pack.length - 1] = warmSecret;
  return level === 'close' ? [...pack, INVITE] : pack;
}
