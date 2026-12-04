'use client';
// Quest progress is derived from insert-only messages, so two phones never overwrite each other:
//   kind 'answer'     body = JSON { q, a }   (one per person per quest)
//   kind 'quest_done' body = quest id
//   kind 'level'      body = 'easy' | 'warm' | 'close'  (each person's secret pick; latest one counts)
import { questsFor } from '@/data/quests';
import { lowerLevel } from '@/data/levels';

const parse = s => { try { return JSON.parse(s); } catch { return {}; } };

// Each person's latest level pick. The lower of the two is played; until both have picked, it's Easy.
export function levelState(msgs, meId, partnerId) {
  let mine = null, theirs = null;
  for (const m of msgs) {
    if (m.kind !== 'level') continue;
    if (m.sender === meId) mine = m.body;
    else if (m.sender === partnerId) theirs = m.body;
  }
  return { mine, theirs, level: mine && theirs ? lowerLevel(mine, theirs) : 'easy', waiting: !!mine && !theirs };
}

// For "only if you both want to" cards: what both people ticked. Each answer is a JSON list.
export function inviteOverlap(a, b) {
  const list = x => { const v = parse(x); return Array.isArray(v) ? v : []; };
  const theirs = list(b);
  return list(a).filter(o => theirs.includes(o));
}

export function questState(plan, msgs, meId, partnerId) {
  const lv = levelState(msgs, meId, partnerId);
  const quests = questsFor(plan.sidequest, lv.level, plan.id);
  const answers = {};
  const done = new Set();
  const completed = new Set();
  let started = false;
  const bonuses = {};
  for (const m of msgs) {
    if (m.kind === 'bonus') { const b = parse(m.body); (bonuses[b.item] ||= {})[m.sender] = true; }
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
  // Optional cards (the "only if you both want to" one) earn a stamp but never hold back the reward.
  const required = quests.filter(q => !q.optional);
  return {
    quests, answers, done, completed, started, bonuses, level: lv,
    current, idx: idx === -1 ? quests.length : idx,
    stamps: quests.filter(q => completed.has(q.id)).length,
    toReward: required.filter(q => !completed.has(q.id)).length,
    rewardUnlocked: required.length > 0 && required.every(q => completed.has(q.id)),
    mine: current ? answers[current.id]?.[meId] : undefined,
    theirs: current ? answers[current.id]?.[partnerId] : undefined,
  };
}

export const CHAT_KINDS = ['text', 'treat', 'split', 'system'];

// A short code to show at the counter. Stable per plan so both phones show the same one.
export const rewardCode = planId => 'DQ-' + String(planId).replace(/[^a-z0-9]/gi, '').slice(-5).toUpperCase();

// Free-cookie code for buying official tickets through our link. The Date Quest team checks it in person.
export const cookieCode = (planId, itemId, userId) =>
  'CK-' + (String(planId).replace(/[^a-z0-9]/gi, '').slice(-3) + String(itemId).slice(0, 2) + String(userId).replace(/[^a-z0-9]/gi, '').slice(-2)).toUpperCase();
