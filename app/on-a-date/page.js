'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { listMyPlans } from '@/lib/db';
import { loadPlanView } from '@/lib/plan';
import { TabBar, Avatar, Icon, useMe, DemoBanner } from '@/components/ui';

// Tab 2 — placeholder for live quests. Shows the next booked date.
export default function OnADate() {
  const { loading, user } = useMe();
  const [v, setV] = useState(undefined);
  useEffect(() => {
    if (!user) return;
    listMyPlans(user.id).then(async ps => { const b = ps.find(p => p.status === 'booked'); setV(b ? await loadPlanView(b, user.id) : null); });
  }, [user]);
  if (loading || v === undefined) return <><div className="screen" /><TabBar /></>;

  return (
    <>
      <div className="screen">
        <DemoBanner />
        <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <span className="brand">On a date</span>
          <h1 className="h1">{v ? <>You and {v.partner.name}, <i>{v.when}</i></> : <>No date <i>yet</i>.</>}</h1>
          <span className="sub">{v ? 'When you both tap Start, quests unlock at each stop.' : 'Book a core plan from Set a date and it shows up here.'}</span>
        </div>
        <div className="body">
          {v ? (
            <div className="card bold" style={{ position: 'relative', padding: '22px 16px 16px', display: 'flex', flexDirection: 'column', gap: 12, marginTop: 6 }}>
              <span className="sticker">TONIGHT'S QUEST</span>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Avatar person={v.partner} size={44} />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: 16, fontWeight: 800 }}>{v.core.venue}</span>
                  <span className="sub" style={{ fontSize: 12 }}>{v.when}–{v.endTime}</span>
                </div>
              </div>
              {['Each pick one record for the other to guess why', 'Find the oldest sleeve in the room', 'Rate the room’s vibe out of 10 — reveal together'].map((q, i) => (
                <div key={q} style={{ display: 'flex', gap: 10, alignItems: 'center', opacity: 0.55 }}>
                  <span className="tile" style={{ width: 28, height: 28, background: '#E9E1FF' }}><Icon name="lock" size={13} /></span>
                  <span style={{ fontSize: 13 }}>Quest {i + 1}: {q}</span>
                </div>
              ))}
              <button className="btn primary" style={{ flex: 'none' }}>Start the date</button>
            </div>
          ) : <Link href="/home" className="btn primary" style={{ flex: 'none' }}>Set a date</Link>}
        </div>
      </div>
      <TabBar />
    </>
  );
}
