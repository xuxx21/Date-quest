// How warm a sidequest's quest games get. Each person picks a level in secret;
// the lower of the two picks is what you both play. Neither person sees the other's pick.
//
// easy  = the venue's own pack (icebreakers and small dares), unchanged
// warm  = the venue's dare stays; the other cards become questions that go a little deeper
// close = warm, plus one "only if you both want to" card. Each person privately ticks what
//         they'd like; only what BOTH ticked is shown, never who ticked what. Skipping it never
//         costs the reward. Close opens on a second date with the same person, or for a linked couple.

export const LEVELS = [
  { id: 'easy', name: 'Easy', line: 'Icebreakers and small dares' },
  { id: 'warm', name: 'Warm', line: 'Questions that go a little deeper' },
  { id: 'close', name: 'Close', line: 'Warm, plus a moment you share only if you both want it' },
];
export const LEVEL_IDS = LEVELS.map(l => l.id);
export const levelName = id => LEVELS.find(l => l.id === id)?.name ?? 'Easy';
export const lowerLevel = (a, b) => LEVEL_IDS[Math.min(LEVEL_IDS.indexOf(a), LEVEL_IDS.indexOf(b))];

// Warm cards work at any venue. seed = what a demo match answers.
export const WARM_SECRET = [
  { id: 'w-moment', kind: 'secret', title: 'Stay a little longer', prompt: 'Which moment tonight made you want to stay a little longer?', seed: 'when we both laughed at the same time' },
  { id: 'w-first', kind: 'secret', title: 'First impression', prompt: 'Your first impression of them, in five words. Kind and honest.', seed: 'calmer and funnier than expected' },
  { id: 'w-compliment', kind: 'secret', title: 'Not about looks', prompt: 'One honest compliment that isn’t about how they look.', seed: 'you actually listen' },
  { id: 'w-small', kind: 'secret', title: 'Something small', prompt: 'A small thing about you that most people don’t know yet.', seed: 'I name all my plants' },
  { id: 'w-song', kind: 'secret', title: 'Their song', prompt: 'A song that feels like them so far.', seed: '“Harvest Moon” – Neil Young' },
  { id: 'w-next', kind: 'secret', title: 'If there’s a next time', prompt: 'If there’s a next time, what should it be?', seed: 'cooking something badly together' },
];

export const WARM_PICK = [
  { id: 'w-feels', kind: 'pick', title: 'Tonight so far', prompt: 'Tonight so far feels like…', options: ['A first chapter', 'Old friends', 'A movie scene', 'Still deciding'], seed: 'A first chapter' },
  { id: 'w-cared', kind: 'pick', title: 'Feeling cared for', prompt: 'You feel most cared for when someone…', options: ['Makes time', 'Says it out loud', 'Does small things', 'Remembers details'], seed: 'Remembers details' },
  { id: 'w-away', kind: 'pick', title: 'A weekend away', prompt: 'A weekend away with someone you like:', options: ['Cabin, no wifi', 'A city you don’t know', 'Beach town', 'Stay in and cook'], seed: 'Cabin, no wifi' },
  { id: 'w-sunday', kind: 'pick', title: 'Slow Sunday', prompt: 'The perfect slow Sunday together starts with…', options: ['Coffee in bed', 'A long walk', 'A big brunch', 'Sleeping in'], seed: 'A long walk' },
];

export const INVITE = {
  id: 'w-invite', kind: 'invite', title: 'Only if you both want to', optional: true,
  prompt: 'Tick anything you’d like tonight. Only what you both tick shows up.',
  options: ['Hold hands on the walk', 'A hug goodbye', 'Sit closer for a photo', 'A kiss'],
  seed: ['Hold hands on the walk', 'A hug goodbye', 'Sit closer for a photo'],
};
