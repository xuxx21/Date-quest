'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { DAYS, DEFAULT_AREA, REGIONS } from '@/data/catalog';
import { saveProfile, joinWaitlist } from '@/lib/db';
import { fmtHour } from '@/lib/match';
import MapCanvas from '@/components/MapCanvas';
import { Icon, Steps, Back, useMe, DemoBanner } from '@/components/ui';

const PAY = [
  { id: 'treat', label: "I'll treat", icon: 'gift' },
  { id: 'split', label: 'Split it', icon: 'split' },
  { id: 'either', label: "Either's fine", icon: 'heart' },
];

export default function When() {
  const router = useRouter();
  const { loading, user, profile } = useMe({ needProfile: false });
  const [region, setRegion] = useState('brooklyn');
  const [area, setArea] = useState(DEFAULT_AREA);
  const [days, setDays] = useState(['sat', 'sun']);
  const [start, setStart] = useState(16);
  const [end, setEnd] = useState(21);
  const [pay, setPay] = useState(null);
  const editing = !!profile?.days?.length;

  useEffect(() => {
    if (!profile) return;
    if (profile.region) setRegion(profile.region);
    if (profile.area) setArea(profile.area);
    if (profile.days?.length) setDays(profile.days);
    if (profile.start != null) setStart(profile.start);
    if (profile.end != null) setEnd(profile.end);
    if (profile.pay) setPay(profile.pay);
  }, [profile]);
  if (loading) return <div className="screen" />;

  const MIN = 10, MAX = 24;
  const pct = h => ((h - MIN) / (MAX - MIN)) * 100;
  const toggleDay = d => setDays(x => x.includes(d) ? x.filter(y => y !== d) : [...x, d]);

  const save = async () => {
    await saveProfile({ id: user.id, region, area, days, start, end, pay });
    await joinWaitlist({ user_id: user.id, email: user.email, name: user.name, region, source: sessionStorage.getItem('dq:src') || 'direct' }).catch(() => {});
    const invite = typeof window !== 'undefined' && sessionStorage.getItem('dq:invite');
    if (invite && !editing) { sessionStorage.removeItem('dq:invite'); return router.push(`/pair/${invite}`); }
    router.push(editing ? '/home' : '/match');
  };

  return (
    <>
      <div className="screen">
        <DemoBanner />
        <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="topbar"><Back /><Steps n={editing ? 3 : 2} of={3} /></div>
          <h1 className="h1" style={{ fontSize: 34 }}>Where &amp; when <i>works</i>?</h1>
        </div>
        <div className="body" style={{ gap: 10, paddingBottom: 16 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {Object.values(REGIONS).map(r => (
              <button key={r.id} className={'chip' + (region === r.id ? ' on' : '')} style={{ flex: 1, justifyContent: 'center', background: region === r.id ? (r.holiday ? '#FFE3EA' : '#DCEEFB') : '#FFFAEF' }}
                onClick={() => { setRegion(r.id); setArea(r.area); }}>
                {r.holiday ? '🎄 ' : ''}{r.label}
              </button>
            ))}
          </div>
          <MapCanvas area={area} onChange={setArea} region={region} />
          {region === 'midtown' && <span className="sub" style={{ fontSize: 12, marginTop: -4 }}>🎄 Holiday season: the Rockefeller tree, Top of the Rock, Bryant Park, the Fifth Ave windows, Wollman, Grand Central and more.</span>}
          {region === 'citywide' && <span className="sub" style={{ fontSize: 12, marginTop: -4 }}>🎄 Holiday lights across NYC: Lightscape, the NYBG train show, Dyker Heights, skating under the Brooklyn Bridge.</span>}

          <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 14, fontWeight: 800 }}>When you're free</span>
              <span className="sub" style={{ fontSize: 12 }}>winter break · Dec 20 – Jan 24</span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {DAYS.map(d => (
                <button key={d.id} className={'chip' + (days.includes(d.id) ? ' on' : '')} style={{ flex: 1, justifyContent: 'center' }} onClick={() => toggleDay(d.id)}>{d.label}</button>
              ))}
            </div>
            <div className="range">
              <div className="track" />
              <div className="fill" style={{ left: pct(start) + '%', right: 100 - pct(end) + '%' }} />
              <input type="range" min={MIN} max={MAX} value={start} aria-label="From" onChange={e => setStart(Math.min(+e.target.value, end - 1))} />
              <input type="range" min={MIN} max={MAX} value={end} aria-label="To" onChange={e => setEnd(Math.max(+e.target.value, start + 1))} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span className="sub" style={{ fontSize: 11 }}>10 am</span>
              <b>{fmtHour(start)} – {fmtHour(end)} · first date 1–2 hrs inside it</b>
              <span className="sub" style={{ fontSize: 11 }}>late</span>
            </div>
          </div>

          <div className="card bold" style={{ position: 'relative', padding: '20px 14px 14px', display: 'flex', flexDirection: 'column', gap: 10, marginTop: 6 }}>
            <span className="sticker" style={{ background: '#DCEEFB' }}>PRIVATE · NEVER ON YOUR PROFILE</span>
            <span style={{ fontSize: 14, fontWeight: 800 }}>On a first date, you'd rather…</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
              {PAY.map(p => (
                <button key={p.id} onClick={() => setPay(p.id)} style={{ height: 64, borderRadius: 14, border: pay === p.id ? '1.5px solid #3B1F1B' : '1px solid #EADFC8', background: pay === p.id ? '#FFE3EA' : '#FFFAEF', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, fontSize: 12, fontWeight: pay === p.id ? 800 : 600 }}>
                  <Icon name={p.icon} size={16} />{p.label}
                </button>
              ))}
            </div>
            <span className="sub" style={{ fontSize: 11, display: 'flex', alignItems: 'center', gap: 6 }}><Icon name="lock" size={12} />Only used to pair you with compatible people</span>
          </div>
        </div>
      </div>
      <div className="bottom">
        <button className="btn primary" disabled={!pay || !days.length || area.length < 3} onClick={save}>{editing ? 'Save my vibe' : 'Find my pair'}</button>
      </div>
    </>
  );
}
