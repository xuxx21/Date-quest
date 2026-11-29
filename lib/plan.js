'use client';
import { CORES, DAYS, INTEREST_GROUPS, ITEM_TO_GROUP, GROUP_LABEL } from '@/data/catalog';
import { getProfile } from '@/lib/db';
import { fmtTime } from '@/lib/match';

export const coreById = id => CORES.find(c => c.id === id);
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
    myAddons: (iAmA ? plan.addons_a : plan.addons_b) || [],
    theirAddons: (iAmA ? plan.addons_b : plan.addons_a) || [],
    myKey: iAmA ? 'addons_a' : 'addons_b',
    when: `${dayLabel(plan.day)} ${fmtTime(plan.start)}`,
    endTime: fmtTime(plan.start + core.mins / 60),
  };
}

export function summarizeInterests(ids = []) {
  const groups = [...new Set(ids.map(i => ITEM_TO_GROUP[i]))];
  return groups.map(g => GROUP_LABEL[g]).join(' · ');
}
export { INTEREST_GROUPS };
