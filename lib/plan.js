'use client';
import { ALL_CORES, ALL_ADDONS, DAYS, INTEREST_GROUPS, ITEM_TO_GROUP, GROUP_LABEL } from '@/data/catalog';
import { getProfile } from '@/lib/db';
import { fmtTime } from '@/lib/match';

export const coreById = id => ALL_CORES.find(c => c.id === id);
export const dayLabel = id => DAYS.find(d => d.id === id)?.label ?? '';
export const dayLong = id => DAYS.find(d => d.id === id)?.long ?? '';

// Everything a screen needs about a plan, from the point of view of `meId`.
export async function loadPlanView(plan, meId) {
  const iAmA = plan.user_a === meId;
  const partnerId = iAmA ? plan.user_b : plan.user_a;
  const partner = await getProfile(partnerId);
  const core = coreById(plan.core_id);
  return {
    plan, core, partner, partnerId, iAmA,
    // The paid sidequest (one per date): proposed by one person, agreed by the other, then tickets bought.
    sq: ALL_ADDONS.find(a => a.id === plan.sidequest) ?? null,
    sqMine: plan.sidequest_by === meId,
    when: `${dayLabel(plan.day)} ${fmtTime(plan.start)}`,
    endTime: fmtTime(plan.start + core.mins / 60),
  };
}

export function summarizeInterests(ids = []) {
  const groups = [...new Set(ids.map(i => ITEM_TO_GROUP[i]))];
  return groups.map(g => GROUP_LABEL[g]).join(' · ');
}
export { INTEREST_GROUPS };

// "$24", "FREE" or "AT VENUE" for a core experience (price is for two).
export const corePrice = c => c.price === 0 ? 'FREE' : c.price == null ? 'AT VENUE' : `$${c.price}`;
