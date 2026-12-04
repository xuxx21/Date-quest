'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { listMyPlans, getPartner } from '@/lib/db';
import { fmtHour } from '@/lib/match';
import { loadPlanView, summarizeInterests, dayLabel } from '@/lib/plan';
import { regionOf } from '@/data/catalog';
import { Icon, Avatar, TabBar, useMe, DemoBanner } from '@/components/ui';

export default function Home() {
  const { loading, user, profile } = useMe();
  const [plans, setPlans] = useState([]);
  const [partner, setPartner] = useState(null);

  useEffect(() => {
    if (!user) return;
    (async () => {
      setPartner(await getPartner({ ...profile, id: user.id }));
      const rows = await listMyPlans(user.id);
      // Upcoming dates first; dates cancelled in the last week stay visible so the other person notices.
      const week = Date.now() - 7 * 864e5;
      const active = rows.filter(p => !['ended', 'cancelled'].includes(p.status));
      const cancelled = rows.filter(p => p.status === 'cancelled' && new Date(p.created_at).getTime() > week);
      setPlans(await Promise.all([...active, ...cancelled].slice(0, 3).map(p => loadPlanView(p, user.id))));
    })();
  }, [user]);
  if (loading) return <div className="screen" />;

  const days = profile.days.map(dayLabel);
  const window_ = `${days.length > 1 ? days[0] + '–' + days[days.length - 1] : days[0]} · ${fmtHour(profile.start)}–${fmtHour(profile.end)}`;

  return (
    <>
      <div className="screen">
        <DemoBanner />
        <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="topbar">
            <span className="brand">Date Quest</span>
            <Link href="/me" aria-label="Me"><Avatar person={user} size={36} /></Link>
          </div>
          <h1 className="h1">The best person, <i>the best plan</i>.</h1>
          <span className="sub">NYC has too many options. Tell us your window, we find who and where fits you best.</span>
        </div>

        <div className="body" style={{ gap: 14, paddingBottom: 18 }}>
          <div className="card bold rise" style={{ position: 'relative', padding: '20px 16px 16px', display: 'flex', flexDirection: 'column', gap: 12, marginTop: 6 }}>
            <span className="sticker" style={regionOf(profile.region).holiday ? { background: '#FFD9E3' } : {}}>{regionOf(profile.region).holiday ? '🎄 HOLIDAY SEASON' : 'THIS WEEKEND'}</span>
            <span style={{ fontSize: 18, fontWeight: 800 }}>Your date vibe</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
              <Row tile="#D3EBFF" icon="clock">{window_}</Row>
              <Row tile="#FFD9E3" icon="pin">{regionOf(profile.region).holiday ? '🎄 ' : ''}{regionOf(profile.region).short} (drawn)</Row>
              <Row tile="#FFEB99" icon="target">{summarizeInterests(profile.interests)}</Row>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '96px 1fr', gap: 8 }}>
              <Link href="/onboarding/when" className="btn ghost" style={{ height: 48, fontSize: 14 }}>Edit</Link>
              <Link href="/match" className="btn primary" style={{ height: 48 }}><Icon name="heart" color="#fff" width={2} />Find my best fit</Link>
            </div>
          </div>

          {partner && (
            <div className="card bold rise" style={{ position: 'relative', padding: '20px 14px 14px', display: 'flex', alignItems: 'center', gap: 12, marginTop: 6, background: '#FFD9E3' }}>
              <span className="sticker" style={{ background: '#FFD9E3' }}>♥ COUPLE / FRIEND MODE</span>
              <span style={{ display: 'flex' }}><Avatar person={user} size={40} /><span style={{ marginLeft: -10 }}><Avatar person={partner} size={40} /></span></span>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: 15, fontWeight: 800 }}>You + {partner.name}</span>
                <span className="sub" style={{ fontSize: 12 }}>A new plan each time, no matching</span>
              </div>
              <Link href={`/match?with=${partner.id}`} className="btn primary sm" style={{ flex: 'none', padding: '0 14px' }}>Plan a date</Link>
            </div>
          )}

          {plans.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {plans.map(v => (
                <Link key={v.plan.id} href={['booked', 'cancelled'].includes(v.plan.status) ? `/chat/${v.plan.id}` : `/plan/${v.plan.id}`} className="card rise" style={{ padding: '12px 14px', display: 'flex', gap: 12, alignItems: 'center' }}>
                  <Avatar person={v.partner} size={44} />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span className="label" style={{ color: v.plan.status === 'cancelled' ? '#8A665C' : v.plan.status === 'booked' ? '#E23B2A' : '#2E8B3E' }}>{v.plan.status === 'cancelled' ? 'Cancelled' : v.plan.status === 'booked' ? 'Upcoming' : v.iAmA ? 'Planning' : 'New match for you'}</span>
                    <span style={{ fontSize: 15, fontWeight: 800 }}>{v.partner?.name} · {v.when}</span>
                    <span className="sub" style={{ fontSize: 12 }}>{v.core.name} · {v.plan.status === 'cancelled' ? 'called off' : v.plan.status === 'booked' ? 'booked' : 'not booked yet'}</span>
                  </div>
                  <span className="iconbtn" style={{ width: 36, height: 36 }}><Icon name="chat" size={15} /></span>
                </Link>
              ))}
            </div>
          )}

          <span style={{ fontSize: 13, fontWeight: 800, marginTop: 4 }}>How it works</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {[['heart', '#FFD9E3', '1 · Set a date', 'Match + best-fit plan, then chat'], ['star', '#D3EBFF', '2 · On a date', 'Sidequests + live games'], ['user', '#D3F0C6', '3 · Me', 'Journal, rewards, privacy']].map(([ic, bg, t, d]) => (
              <div key={t} className="card" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6, borderRadius: 6 }}>
                <span className="tile" style={{ background: bg, width: 28, height: 28, borderRadius: 8 }}><Icon name={ic} size={13} /></span>
                <span style={{ fontSize: 12, fontWeight: 800 }}>{t}</span>
                <span className="sub" style={{ fontSize: 11 }}>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <TabBar />
    </>
  );
}

function Row({ tile, icon, children }) {
  return (
    <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <span className="tile" style={{ background: tile, width: 30, height: 30, borderRadius: 9 }}><Icon name={icon} size={15} /></span>{children}
    </span>
  );
}
