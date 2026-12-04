'use client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { listPool, createPlan, sendMessage, isSeed, getProfile, listMyPlans, DEMO } from '@/lib/db';
import { findBestFit, fmtTime, fmtHour } from '@/lib/match';
import { coreById, dayLabel, corePrice } from '@/lib/plan';
import { SEED_PROFILES, INTEREST_GROUPS } from '@/data/catalog';
const ITEM_LABEL = Object.fromEntries(INTEREST_GROUPS.flatMap(g => g.items.map(i => [i.id, i.label.toLowerCase()])));
import MapCanvas from '@/components/MapCanvas';
import { Icon, Avatar, useMe, DemoBanner, Back } from '@/components/ui';

export default function MatchPage() {
  return <Suspense fallback={<div className="screen" />}><Match /></Suspense>;
}

function Match() {
  const router = useRouter();
  const withId = useSearchParams().get('with'); // couple / friend mode: plan with your linked person
  const { loading, user, profile, access } = useMe();
  const [result, setResult] = useState(null);
  const [phase, setPhase] = useState('searching');
  const [skip, setSkip] = useState([]);
  const [tick, setTick] = useState(0);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setPhase('searching');
    let alive = true;
    (async () => {
      let r;
      if (withId) {
        const them = await getProfile(withId);
        const before = (await listMyPlans(user.id)).filter(p => p.user_a === withId || p.user_b === withId).map(p => p.core_id);
        r = them ? findBestFit({ ...profile, id: user.id }, [{ ...them, x: them.x ?? 180, y: them.y ?? 130 }], { exclude: before, ignoreGender: true }) : { match: null };
        if (r.match) r.match.yourPerson = true;
      } else {
        // Pre-made profiles (Maya etc.) are only for demos and the pilot — never for real public matching.
        const seedsOk = DEMO || access?.pilot;
        const pool = (await listPool(user.id)).filter(p => !skip.includes(p.id) && (seedsOk || !isSeed(p.id)));
        r = findBestFit({ ...profile, id: user.id }, pool);
      }
      setTimeout(() => { if (alive) { setResult(r); setPhase('found'); } }, skip.length ? 1200 : 2600);
    })();
    const t = setInterval(() => setTick(x => x + 1), 120);
    return () => { alive = false; clearInterval(t); };
  }, [profile, skip]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) return <div className="screen" />;

  if (phase === 'searching') return <Searching tick={tick} profile={profile} />;

  const m = result?.match;
  if (!m) return (
    <div className="screen" style={{ justifyContent: 'center', alignItems: 'center', padding: 32, gap: 14, textAlign: 'center' }}>
      <h1 className="h1" style={{ fontSize: 30 }}>{withId ? <>Your times <i>don’t overlap</i> yet.</> : <>No one fits <i>this window</i> yet.</>}</h1>
      <span className="sub">{withId ? 'Both of you need the same map and at least one shared day and hour. Edit Where & when, or ask them to.' : 'Try adding a day or drawing a bigger area.'}</span>
      <button className="btn primary" style={{ flex: 'none', width: '100%' }} onClick={() => router.push('/onboarding/when')}>Edit my vibe</button>
      {skip.length > 0 && <button className="btn ghost" style={{ flex: 'none', width: '100%' }} onClick={() => setSkip([])}>Start over</button>}
    </div>
  );

  const core = coreById(m.coreId);
  const p = m.partner;

  const seePlan = async () => {
    setBusy(true);
    const plan = await createPlan({ user_a: user.id, user_b: p.id, core_id: core.id, day: m.day, start: m.start, percent: m.percent });
    if (isSeed(p.id)) {
      const seed = SEED_PROFILES.find(s => s.id === p.id);
      await sendMessage(plan.id, { sender: p.id, body: seed.opener(core) });
    }
    router.push(`/plan/${plan.id}`);
  };

  return (
    <>
      <div className="screen">
        <DemoBanner />
        <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="topbar">
            <Back href="/home" />
            <span className="chip" style={{ height: 30, fontSize: 12 }}><Icon name="clock" size={13} color="#E23B2A" />{dayLabel(m.day)} · {fmtHour(profile.start)}–{fmtHour(profile.end)}</span>
          </div>
          <h1 className="h1">{m.yourPerson ? <>Your next date, <i>{m.dayLong}</i></> : <>Your best fit for <i>{m.dayLong}</i></>}</h1>
          <span className="sub">{m.yourPerson ? `Out of ${result.things} things on in your shared window, this one fits you two best.` : `Out of ${result.people} people and ${result.things} things on in your window, these two fit you best.`}</span>
        </div>

        <div className="body" style={{ gap: 14, paddingBottom: 16 }}>
          <div className="card rise" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Link href={`/profile/${encodeURIComponent(p.id)}`} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Avatar person={p} size={68} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <span style={{ fontSize: 20, fontWeight: 800 }}>{p.name}{p.age ? `, ${p.age}` : ''}</span>
                <span className="sub" style={{ fontSize: 12, color: '#E23B2A' }}>{p.home}{m.inRange ? ' · inside your range' : ''}</span>
                <span style={{ display: 'flex', gap: 6 }}>
                  {m.yourPerson ? <span className="tag" style={{ background: '#FFD9E3' }}>♥ YOUR PERSON</span> : <span className="tag" style={{ background: '#FFD23F' }}>{m.percent}% MATCH</span>}
                  {m.payFits && <span className="tag" style={{ background: '#D3EBFF' }}>PAY STYLES FIT</span>}
                </span>
                <span className="sub" style={{ fontSize: 11, textDecoration: 'underline' }}>See profile</span>
              </div>
            </Link>
            {p.bio && <span style={{ fontSize: 13, color: '#6B4740', lineHeight: 1.4 }}>“{p.bio}”</span>}
            {m.shared.length > 0 && (
              <span style={{ fontSize: 12, fontWeight: 700 }}>
                {m.shared.length} {m.shared.length === 1 ? 'thing' : 'things'} in common: <span style={{ fontWeight: 500, color: '#8A665C' }}>{m.shared.slice(0, 4).map(i => ITEM_LABEL[i]).join(', ')}{m.shared.length > 4 ? '…' : ''}</span>
              </span>
            )}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {m.tags.map(t => <span key={t.label} className="pill" style={{ background: t.both ? '#D3EBFF' : '#FFEB99' }}>{t.label}</span>)}
            </div>
          </div>

          <button className="ticket rise" style={{ textAlign: 'left', animationDelay: '.12s', marginTop: 6 }} onClick={seePlan}>
            <span className="sticker" style={{ left: 12, background: core.holiday ? '#FFD9E3' : undefined }}>{core.holiday ? '🎄 HOLIDAY · YOUR CORE PLAN' : 'BEST FIT · YOUR CORE PLAN'}</span>
            <div style={{ padding: '22px 14px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', gap: 10 }}>
                <span className="tile" style={{ background: '#FFFDF7', border: '1.5px solid #E23B2A' }}><Icon name="target" size={16} color="#2E8B3E" /></span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.15 }}>{core.name}</span>
                  <span className="sub" style={{ fontSize: 12 }}>{dayLabel(m.day)} {fmtTime(m.start)}–{fmtTime(m.start + core.mins / 60)} · fits both your windows</span>
                </div>
              </div>
              <span style={{ fontSize: 12, color: '#6B4740', lineHeight: 1.4 }}>Why this one: {m.why}</span>
              {core.holiday && <span style={{ fontSize: 11, fontWeight: 700, color: '#E23B2A' }}>🎄 {core.season}</span>}
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {core.perks.map(x => <span key={x} className="tag" style={{ background: '#D3F0C6', fontSize: 9.5 }}>{x.toUpperCase()}</span>)}
              </div>
            </div>
            <div className="stub"><b style={{ fontSize: corePrice(core).length > 4 ? 15 : 22 }}>{corePrice(core)}</b><span className="label" style={{ color: '#3A1F1C', fontSize: 10 }}>{core.price ? 'Admit 2' : 'for two'}</span></div>
          </button>
          <span className="sub" style={{ fontSize: 12, textAlign: 'center' }}>Tap the ticket to see the plan</span>
        </div>
      </div>
      <div className="bottom">
        {!m.yourPerson && <button className="btn ghost" style={{ flex: 'none', padding: '0 16px', fontSize: 15 }} onClick={() => setSkip(s => [...s, p.id])}>Someone else</button>}
        <button className="btn primary" onClick={seePlan} disabled={busy}>{busy ? 'Saving…' : 'See the plan'}</button>
      </div>
    </>
  );
}

function Searching({ tick, profile }) {
  const lines = ['Reading your window…', 'Checking who is free…', 'Finding things on near you…', 'Pairing the best person with the best place…'];
  const faces = SEED_PROFILES.slice(0, 10);
  return (
    <div className="screen" style={{ padding: '70px 20px 30px', gap: 18 }}>
      <h1 className="h1" style={{ fontSize: 34 }}>Finding your <i>best fit</i>…</h1>
      <span className="sub">{lines[Math.min(lines.length - 1, Math.floor(tick / 6))]}</span>
      <div style={{ position: 'relative' }}>
        <MapCanvas area={profile.area} height={260} markers={[]} region={profile.region} />
        {faces.map((f, i) => {
          const lit = Math.floor(tick / 3) % faces.length === i;
          const s = 260 / 206, offX = (358 * s - 358) / 2; // map uses "slice" scaling
          return (
            <span key={f.id} style={{ position: 'absolute', left: f.x * s - offX - 18, top: (f.y - 28) * s - 18, transition: 'all .3s', transform: lit ? 'scale(1.15)' : 'scale(.85)', opacity: lit ? 1 : .55 }}>
              <Avatar person={f} size={36} />
            </span>
          );
        })}
        <span style={{ position: 'absolute', left: '50%', top: '50%', width: 120, height: 120, marginLeft: -60, marginTop: -60, borderRadius: 60, border: '2px solid #FF8FB0', animation: 'pulse 1.2s ease-in-out infinite', opacity: .6 }} />
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {['Interests', 'Time window', 'Your drawn area', 'Pay style (private)'].map((t, i) => (
          <span key={t} className="pill" style={{ background: tick > 4 + i * 4 ? '#D3F0C6' : '#FFFDF7', border: '1px solid #F0DFC4', transition: 'background .3s' }}>
            {tick > 4 + i * 4 ? '✓ ' : ''}{t}
          </span>
        ))}
      </div>
    </div>
  );
}
