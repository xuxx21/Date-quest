'use client';
// One data API for the whole app.
// - With NEXT_PUBLIC_SUPABASE_URL set: real Google login, Postgres tables, realtime sync between phones.
// - Without it: "demo mode" — localStorage + BroadcastChannel (two tabs in one browser stay in sync).
import { createClient } from '@supabase/supabase-js';
import { SEED_PROFILES } from '@/data/catalog';

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
// Presenter link: ?demo=1 runs this browser tab on demo data (no sign-in, sample matches).
// ?demo=fresh does the same and clears any earlier demo run first. ?demo=0 turns it off.
const LINK_DEMO = (() => {
  if (typeof window === 'undefined') return false;
  try {
    const q = new URLSearchParams(window.location.search).get('demo');
    if (q === 'fresh') ['user', 'profiles', 'plans', 'messages', 'ratings', 'removed-dates'].forEach(k => localStorage.removeItem('dq:' + k));
    if (q === '1' || q === 'fresh') sessionStorage.setItem('dq:demo', '1');
    if (q === '0') sessionStorage.removeItem('dq:demo');
    return sessionStorage.getItem('dq:demo') === '1';
  } catch { return false; }
})();
const FORCE_DEMO = process.env.NEXT_PUBLIC_DEMO === '1' || LINK_DEMO;
export const supabase = URL_ && KEY && !FORCE_DEMO ? createClient(URL_, KEY) : null;
export const DEMO = !supabase;

const isSeed = id => typeof id === 'string' && id.startsWith('seed:');
export const seedById = id => SEED_PROFILES.find(p => p.id === id);

// ---------- demo backend ----------
const ls = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem('dq:' + k)) ?? d; } catch { return d; } },
  set: (k, v) => localStorage.setItem('dq:' + k, JSON.stringify(v)),
};
let chan;
const channel = () => (chan ??= typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('dq') : null);
const emit = (planId) => channel()?.postMessage({ planId });
const uid = () => Math.random().toString(36).slice(2, 10);

// ---------- auth ----------
export async function getUser() {
  if (DEMO) return ls.get('user', null);
  const { data } = await supabase.auth.getSession();
  const u = data.session?.user;
  if (!u) return null;
  const m = u.user_metadata || {};
  return { id: u.id, email: u.email, name: (m.full_name || m.name || u.email || 'You').split(' ')[0], avatar: m.avatar_url || m.picture || null };
}

export async function signInWithGoogle() {
  if (DEMO) {
    ls.set('user', { id: 'demo-' + uid(), email: 'alex@example.com', name: 'Alex', avatar: null });
    return { demo: true };
  }
  return supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin + '/' } });
}

export async function signOut() {
  if (DEMO) { ['user', 'profiles', 'plans', 'messages', 'ratings', 'removed-dates'].forEach(k => localStorage.removeItem('dq:' + k)); return; }
  await supabase.auth.signOut();
}

// ---------- profiles ----------
// Shape: { id, name, avatar, age, home, bio, gender, seeking[], interests[], days[], start, end, area[[x,y]], pay }
const fromRow = r => r && ({ id: r.id, name: r.name, avatar: r.avatar_url, interests: r.interests || [], days: r.days || [],
  start: r.start_hour, end: r.end_hour, area: r.area, pay: r.pay_style, region: r.region || 'brooklyn', partnerId: r.partner_id ?? null, x: r.home_x, y: r.home_y, home: r.home_label, bio: r.bio,
  gender: r.gender ?? null, seeking: r.seeking || [], age: r.age ?? null });

export async function getProfile(id) {
  if (isSeed(id)) return seedById(id);
  if (DEMO) return ls.get('profiles', {})[id] ?? null;
  const { data } = await supabase.from('profiles').select('*').eq('id', id).maybeSingle();
  return fromRow(data);
}

export async function saveProfile(p) {
  if (DEMO) { const all = ls.get('profiles', {}); all[p.id] = { ...all[p.id], ...p }; ls.set('profiles', all); return all[p.id]; }
  const row = { id: p.id, name: p.name, avatar_url: p.avatar, interests: p.interests, days: p.days, start_hour: p.start,
    end_hour: p.end, area: p.area, pay_style: p.pay, region: p.region, partner_id: p.partnerId, bio: p.bio ?? null,
    gender: p.gender, seeking: p.seeking, age: p.age, home_label: p.home };
  Object.keys(row).forEach(k => row[k] === undefined && delete row[k]);
  const { data, error } = await supabase.from('profiles').upsert(row).select().single();
  if (error) throw error;
  return fromRow(data);
}

// Couple / friend mode. A link is stored on one side (my partnerId = them), so either person can create it
// without touching the other's row. 'none' means I unlinked, which also ignores their link to me.
export async function getPartner(me) {
  if (!me) return null;
  if (me.partnerId === 'none') return null;
  if (me.partnerId) return getProfile(me.partnerId);
  if (DEMO) return Object.values(ls.get('profiles', {})).find(p => p.partnerId === me.id) ?? null;
  const { data } = await supabase.from('profiles').select('*').eq('partner_id', me.id).limit(1).maybeSingle();
  return fromRow(data);
}

// Everyone you could be matched with: pre-made profiles + other real users.
export async function listPool(meId) {
  if (DEMO) return [...SEED_PROFILES, ...Object.values(ls.get('profiles', {})).filter(p => p.id !== meId && p.interests?.length)];
  const { data } = await supabase.from('profiles').select('*').neq('id', meId);
  const real = (data || []).map(fromRow).filter(p => p.interests.length && p.days.length)
    .map(p => ({ ...p, x: p.x ?? 180, y: p.y ?? 130, home: p.home ?? 'Nearby', bio: p.bio || null }));
  return [...real, ...SEED_PROFILES];
}

// ---------- plans ----------
// Shape: { id, user_a, user_b, core_id, day, start, addons_a[], addons_b[], status: proposed | booked | live | ended | cancelled, payer, percent, created_at }
export async function createPlan(plan) {
  const row = { addons_a: [], addons_b: [], status: 'proposed', payer: null, ...plan };
  if (DEMO) { const all = ls.get('plans', {}); const p = { ...row, id: uid(), created_at: Date.now() }; all[p.id] = p; ls.set('plans', all); emit(p.id); return p; }
  const { data, error } = await supabase.from('plans').insert(row).select().single();
  if (error) throw error;
  return data;
}

export async function getPlan(id) {
  if (DEMO) return ls.get('plans', {})[id] ?? null;
  const { data } = await supabase.from('plans').select('*').eq('id', id).maybeSingle();
  return data;
}

export async function updatePlan(id, patch) {
  if (DEMO) { const all = ls.get('plans', {}); all[id] = { ...all[id], ...patch }; ls.set('plans', all); emit(id); return all[id]; }
  const { data, error } = await supabase.from('plans').update(patch).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function listMyPlans(meId) {
  if (DEMO) return Object.values(ls.get('plans', {})).filter(p => p.user_a === meId || p.user_b === meId).sort((a, b) => b.created_at - a.created_at);
  const { data } = await supabase.from('plans').select('*').or(`user_a.eq.${meId},user_b.eq.${meId}`).order('created_at', { ascending: false });
  return data || [];
}

// ---------- messages ----------
// Shape: { id, plan_id, sender, kind: 'text' | 'treat' | 'split' | 'system', body, created_at }
export async function listMessages(planId) {
  if (DEMO) return (ls.get('messages', {})[planId] || []);
  const { data } = await supabase.from('messages').select('*').eq('plan_id', planId).order('created_at');
  return data || [];
}

export async function sendMessage(planId, msg) {
  const row = { plan_id: planId, kind: 'text', ...msg };
  if (DEMO && row.kind === 'text' && await isDateChatClosed(planId)) throw new Error('This conversation has ended.');
  if (DEMO) { const all = ls.get('messages', {}); (all[planId] ||= []).push({ ...row, id: uid(), created_at: Date.now() }); ls.set('messages', all); emit(planId); return; }
  const { error } = await supabase.from('messages').insert(row);
  if (error) throw error;
}

// Either person can call off a date before it starts (status proposed or booked). The plan is kept, marked
// 'cancelled', and who cancelled and why is posted in the chat so the other person sees it.
export const CANCELLABLE = ['proposed', 'booked'];
export async function cancelPlan(planId, by, reason) {
  const plan = await getPlan(planId);
  if (!plan || ![plan.user_a, plan.user_b].includes(by.id)) throw new Error('Date unavailable');
  if (!CANCELLABLE.includes(plan.status)) throw new Error('This date has already started or ended.');
  await updatePlan(planId, { status: 'cancelled' });
  await sendMessage(planId, { sender: 'system', kind: 'system', body: `${by.name} cancelled this date${reason ? ` · ${reason}` : ''}` });
}

export async function listRemovedDates(userId) {
  if (DEMO) return ls.get('removed-dates', {})[userId] ?? [];
  const { data, error } = await supabase.from('removed_date_chats').select('plan_id').eq('user_id', userId);
  if (error) throw error;
  return data.map(row => row.plan_id);
}

export async function removeDateChat(planId, userId) {
  if (DEMO) {
    const plan = await getPlan(planId);
    if (plan?.status !== 'ended' || ![plan.user_a, plan.user_b].includes(userId)) throw new Error('Date unavailable');
    const rows = ls.get('removed-dates', {});
    rows[userId] = [...new Set([...(rows[userId] ?? []), planId])];
    ls.set('removed-dates', rows);
    emit(planId);
    return;
  }
  const { error } = await supabase.from('removed_date_chats').upsert({ plan_id: planId, user_id: userId }, { onConflict: 'plan_id,user_id', ignoreDuplicates: true });
  if (error) throw error;
}

export async function isDateChatClosed(planId) {
  if (DEMO) return Object.values(ls.get('removed-dates', {})).some(ids => ids.includes(planId));
  const { data, error } = await supabase.rpc('date_chat_closed', { p_plan_id: planId });
  if (error) throw error;
  return data === true;
}

// Calls `onChange` whenever this plan or its messages change (from either phone).
export function subscribePlan(planId, onChange) {
  if (DEMO) {
    const c = channel();
    const h = e => e.data?.planId === planId && onChange();
    c?.addEventListener('message', h);
    const s = e => e.key?.startsWith('dq:') && onChange();
    window.addEventListener('storage', s);
    return () => { c?.removeEventListener('message', h); window.removeEventListener('storage', s); };
  }
  const ch = supabase.channel('plan-' + planId)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'plans', filter: `id=eq.${planId}` }, onChange)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `plan_id=eq.${planId}` }, onChange)
    .subscribe();
  return () => supabase.removeChannel(ch);
}

export { isSeed };

// ---------- ratings (private: each person only sees their own) ----------
// Shape: { plan_id, user_id, met, safe, again, best }
export async function saveRating(r) {
  if (DEMO) { const all = ls.get('ratings', {}); all[`${r.plan_id}:${r.user_id}`] = { ...r, created_at: Date.now() }; ls.set('ratings', all); return; }
  const { error } = await supabase.from('ratings').upsert(r, { onConflict: 'plan_id,user_id' });
  if (error) throw error;
}
export async function getMyRating(planId, userId) {
  if (DEMO) return ls.get('ratings', {})[`${planId}:${userId}`] ?? null;
  const { data } = await supabase.from('ratings').select('*').eq('plan_id', planId).eq('user_id', userId).maybeSingle();
  return data;
}

export async function hasMutualRematch(plan, userId) {
  if (plan.status !== 'ended' || ![plan.user_a, plan.user_b].includes(userId)) return false;
  if (DEMO) {
    const ratings = ls.get('ratings', {});
    return [plan.user_a, plan.user_b].every(id => ratings[`${plan.id}:${id}`]?.again === 'Yes!');
  }
  const { data, error } = await supabase.rpc('after_date_mutual_yes', { p_plan_id: plan.id });
  if (error) throw error;
  return data === true;
}

// ---------- launch gate: waitlist, pilot invite codes, matching switch ----------
// open: the team turned matching on (app_settings.matching_open). pilot: this person redeemed an invite code.
// Demo mode is open unless localStorage "dq:open" is false (lets us test the waitlist locally).
export async function getAccess(userId) {
  if (DEMO) return { open: ls.get('open', true), pilot: ls.get('pilot', false) };
  const [{ data: s }, { data: a }] = await Promise.all([
    supabase.from('app_settings').select('value').eq('key', 'matching_open').maybeSingle(),
    supabase.from('pilot_access').select('user_id').eq('user_id', userId).maybeSingle(),
  ]);
  return { open: s?.value === true, pilot: !!a };
}
export async function redeemInvite(code) {
  if (DEMO) { const ok = /^(XMAS-|DQ-)/i.test(code.trim()); if (ok) ls.set('pilot', true); return ok; }
  const { data, error } = await supabase.rpc('redeem_invite', { p_code: code });
  if (error) throw error;
  return !!data;
}
export async function joinPartnerPilot(partnerId) {
  if (DEMO) return false;
  const { data } = await supabase.rpc('join_partner_pilot', { p_partner: partnerId });
  return !!data;
}
export async function joinWaitlist(row) {
  if (DEMO) { ls.set('waitlist', { ...ls.get('waitlist', {}), ...JSON.parse(JSON.stringify(row)) }); return; }
  await supabase.from('waitlist').upsert(row, { onConflict: 'user_id' });
}
