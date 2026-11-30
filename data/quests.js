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
};

import { HOLIDAY_PACKS } from './holiday';
Object.assign(PACKS, HOLIDAY_PACKS);

export function questsFor(sidequestId) {
  return PACKS[sidequestId] ?? [];
}
