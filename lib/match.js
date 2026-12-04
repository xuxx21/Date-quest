// Rule-based matching: best person + best core experience inside both people's window and drawn area.
import { CORES, ADDONS, ITEM_TO_GROUP, GROUP_LABEL, DAYS, regionOf, inRegion, posIn } from '@/data/catalog';

export function pointInPolygon([x, y], poly) {
  if (!poly || poly.length < 3) return true;
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// ~1 map unit ≈ 15 m. 80 m per minute walking.
export const walkMins = (a, b, region) => Math.max(2, Math.round(Math.hypot(a.x - b.x, a.y - b.y) * regionOf(region).metersPerUnit / (regionOf(region).transit ? 300 : 80)));
export const walkLabel = (mins, region) => regionOf(region).transit ? `~${mins} min by subway` : `${mins} min walk`;

const PAY_FIT = { 'split|split': 3, 'split|treat': 3, 'treat|split': 3, 'treat|treat': 1 };
export const payScore = (a, b) => (a === 'either' || b === 'either' ? 2 : PAY_FIT[`${a}|${b}`] ?? 1);

function overlapWindow(me, them) {
  const days = DAYS.map(d => d.id).filter(d => me.days?.includes(d) && them.days?.includes(d));
  const start = Math.max(me.start, them.start), end = Math.min(me.end, them.end);
  return { days, start, end, hours: days.length && end > start ? end - start : 0 };
}

function bestCore(me, them, win, exclude = [], sharedArea = false) {
  const both = me.interests.filter(i => them.interests.includes(i));
  const either = [...new Set([...me.interests, ...them.interests])];
  let best = null;
  const region = me.region || 'brooklyn';
  // People's homes are stored on the Brooklyn map; `home` is only a neighborhood name, never a position.
  const meAt = me.x != null ? posIn(me, region, 'brooklyn') : null;
  const themAt = posIn({ x: them.x ?? 180, y: them.y ?? 130 }, region, 'brooklyn');
  for (const c of CORES) {
    if (!inRegion(c, region) || exclude.includes(c.id)) continue;
    const at = posIn(c, region);
    if (!pointInPolygon([at.x, at.y], me.area)) continue;
    if (sharedArea && ((them.region || 'brooklyn') !== region || !pointInPolygon([at.x, at.y], them.area))) continue;

    const start = Math.max(win.start, c.open);
    if (start + c.mins / 60 > Math.min(win.end, c.close)) continue;
    const s = c.tags.filter(t => both.includes(t)).length * 5 + (c.holiday ? 2 : 0)
      + c.tags.filter(t => either.includes(t)).length * 2
      - ((meAt ? walkMins(at, meAt, region) : 0) + walkMins(at, themAt, region)) / 10;
    if (!best || s > best.s) best = { core: c, s, start };
  }
  return best;
}

export function fmtTime(h) {
  const hh = Math.floor(h) % 24, mm = Math.round((h % 1) * 60);
  return `${((hh + 11) % 12) + 1}:${String(mm).padStart(2, '0')}`;
}
export const fmtHour = h => { const hh = h % 24; return `${((hh + 11) % 12) + 1} ${hh >= 12 ? 'pm' : 'am'}`; };

// Both people must be open to each other's gender. Profiles without gender/seeking never match strangers.
export function genderFits(me, them) {
  if (!me.gender || !them.gender || !me.seeking?.length || !them.seeking?.length) return false;
  return me.seeking.includes(them.gender) && them.seeking.includes(me.gender);
}

// ignoreGender: couple / friend mode, where the two people already chose each other.
// sharedArea: only places inside both people's drawn areas. allowRepeat: fall back to a place they've done before.
export function findBestFit(me, pool, { exclude = [], ignoreGender = false, sharedArea = false, allowRepeat = true } = {}) {
  const candidates = pool.filter(p => p.id !== me.id && (ignoreGender || genderFits(me, p)));

  let things = 0;
  const region = me.region || 'brooklyn';
  for (const c of CORES.concat(ADDONS)) { const at = posIn(c, region); if (inRegion(c, region) && pointInPolygon([at.x, at.y], me.area)) things++; }
  const scored = [];
  for (const them of candidates) {
    const win = overlapWindow(me, them);
    if (!win.hours) continue;
    const pick = bestCore(me, them, win, exclude, sharedArea)
      ?? (allowRepeat ? bestCore(me, them, win, [], sharedArea) : null);
    if (!pick) continue;
    const sharedItems = me.interests.filter(i => them.interests.includes(i));
    const myGroups = new Set(me.interests.map(i => ITEM_TO_GROUP[i]));
    const theirGroups = new Set(them.interests.map(i => ITEM_TO_GROUP[i]));
    const sharedGroups = [...myGroups].filter(g => theirGroups.has(g));
    const inRange = region === 'brooklyn' && pointInPolygon([them.x ?? 180, them.y ?? 130], me.area);
    const pay = payScore(me.pay, them.pay);
    const raw = sharedItems.length * 4 + sharedGroups.length * 3 + Math.min(win.hours, 5) + pay * 2 + (inRange ? 3 : 0) + pick.s;
    scored.push({ them, win, pick, sharedItems, sharedGroups, myGroups, theirGroups, inRange, pay, raw });
  }
  scored.sort((a, b) => b.raw - a.raw);
  const top = scored[0];
  if (!top) return { people: candidates.length, things, match: null };

  // Percent shown to the user: how much your interests overlap, plus window / area / pay fit.
  const overlap = top.sharedItems.length / Math.max(1, Math.min(me.interests.length, top.them.interests.length));
  const groupOverlap = top.sharedGroups.length / Math.max(1, new Set([...top.myGroups, ...top.theirGroups]).size);
  const pct = Math.max(61, Math.min(97, Math.round(48 + overlap * 30 + groupOverlap * 12 + top.pay * 1.5 + (top.inRange ? 3 : 0) + Math.min(top.win.hours, 4))));
  const day = DAYS.find(d => d.id === top.win.days[0]);
  const groupTags = [
    ...top.sharedGroups.map(g => ({ label: `${GROUP_LABEL[g]} · both`, both: true })),
    ...[...top.theirGroups].filter(g => !top.myGroups.has(g)).slice(0, 1).map(g => ({ label: `${GROUP_LABEL[g]} · ${top.them.name}` })),
  ].slice(0, 3);
  const c = top.pick.core;
  // Homes live on the Brooklyn map, so a distance only means something there and on the citywide map.
  const away = region === 'midtown' ? 'in Midtown'
    : `${walkLabel(walkMins(posIn(c, region), posIn({ x: top.them.x ?? 180, y: top.them.y ?? 130 }, region, 'brooklyn'), region), region)} from ${top.them.name}`;
  const why = c.holiday
    ? `${top.sharedGroups.length ? `you both picked ${top.sharedGroups.slice(0, 2).map(g => GROUP_LABEL[g]).join(' + ')}, and ` : ''}it’s on this season — ${c.season.split(' · ')[0].toLowerCase()}.`
    : top.sharedGroups.length
    ? `you both picked ${top.sharedGroups.slice(0, 2).map(g => GROUP_LABEL[g]).join(' + ')}, and it's ${away}.`
    : `it sits between your interests, ${away}.`;

  return {
    people: candidates.length,
    things,
    match: {
      partner: top.them,
      percent: pct,
      payFits: top.pay >= 2,
      inRange: top.inRange,
      tags: groupTags,
      day: day.id,
      dayLong: day.long,
      start: top.pick.start,
      coreId: c.id,
      why,
      shared: top.sharedItems,
    },
  };
}

// When a sidequest would happen if you head there right after the core ends.
// Returns null only if you can't make it: closed that day, or it closes before you'd finish.
// Opening later is fine — you two can wander around until it starts (shown as `wait`).
export function sidequestTiming(core, start, day, a, walk) {
  if (start == null || a.open == null) return { fits: true };
  if (a.days && day && !a.days.includes(day)) return null;
  const arrive = start + core.mins / 60 + walk / 60;
  const at = Math.ceil(Math.max(arrive, a.open) * 12) / 12;   // round up to 5 min
  const end = at + (a.mins ?? 45) / 60;
  const wait = Math.max(0, a.open - arrive);   // free time before it opens
  if (end > a.close) return null;
  return { fits: true, at, end, wait: Math.round(wait * 60), whenText: `${fmtTime(at)}–${fmtTime(end)}` };
}

// Sidequests near the core. Pass { start, day } (the plan's) to keep only ones that fit after the core.
export function addonsFor(core, area, limit = 4, { start, day } = {}) {
  return ADDONS
    .filter(a => (a.region || 'brooklyn') === (core.region || 'brooklyn') && pointInPolygon([a.x, a.y], area))
    .map(a => {
      const walk = walkMins(core, a, core.region);
      const t = sidequestTiming(core, start, day, a, walk);
      return t && { ...a, ...t, walk, walkText: walkLabel(walk, core.region) };
    })
    .filter(Boolean)
    .sort((a, b) => a.walk - b.walk)
    .slice(0, limit);
}
