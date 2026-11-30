'use client';
// Quest progress is derived from insert-only messages, so two phones never overwrite each other:
//   kind 'answer'     body = JSON { q, a }   (one per person per quest)
//   kind 'quest_done' body = quest id
import { questsFor } from '@/data/quests';

const parse = s => { try { return JSON.parse(s); } catch { return {}; } };

export function questState(plan, msgs, meId, partnerId) {
  const quests = questsFor(plan.sidequest);
  const answers = {};
  const done = new Set();
  const completed = new Set();
  let started = false;
  for (const m of msgs) {
    if (m.kind === 'sq_start') started = true;
    if (m.kind === 'answer') { const { q, a } = parse(m.body); (answers[q] ||= {})[m.sender] = a; }
    if (m.kind === 'quest_done') {
      const skipped = m.body.startsWith('skip:');
      const id = skipped ? m.body.slice(5) : m.body;
      done.add(id);
      if (!skipped) completed.add(id);
    }
  }
  const idx = quests.findIndex(q => !done.has(q.id));
  const current = idx === -1 ? null : quests[idx];
  return {
    quests, answers, done, completed, started,
    current, idx: idx === -1 ? quests.length : idx,
    stamps: completed.size,
    toReward: Math.max(0, quests.length - completed.size),
    rewardUnlocked: quests.length > 0 && completed.size === quests.length,
    mine: current ? answers[current.id]?.[meId] : undefined,
    theirs: current ? answers[current.id]?.[partnerId] : undefined,
  };
}

export const CHAT_KINDS = ['text', 'treat', 'split', 'system'];

// A short code to show at the counter. Stable per plan so both phones show the same one.
export const rewardCode = planId => 'DQ-' + String(planId).replace(/[^a-z0-9]/gi, '').slice(-5).toUpperCase();
