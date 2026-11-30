'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { getPlan, updatePlan, sendMessage, subscribePlan, isSeed } from '@/lib/db';
import { addonsFor, fmtTime } from '@/lib/match';
import { loadPlanView, corePrice } from '@/lib/plan';
import { questsFor } from '@/data/quests';
import MapCanvas from '@/components/MapCanvas';
import { Icon, Avatar, Back, useMe, DemoBanner } from '@/components/ui';

export default function Plan() {
  const { id } = useParams();
  const { loading, user, profile } = useMe();
  const [v, setV] = useState(null);
  const [checkout, setCheckout] = useState(false);

  const refresh = useCallback(async () => {
    const p = await getPlan(id);
    if (p && user) setV(await loadPlanView(p, user.id));
  }, [id, user]);
  useEffect(() => { if (user) { refresh(); return subscribePlan(id, refresh); } }, [user, id, refresh]);

  const seed = v && isSeed(v.partnerId);
  const sideqs = v ? rankSidequests(v, profile) : [];

  // Pre-made matches plan with you: they suggest a sidequest if you haven't, and say yes to yours.
  useEffect(() => {
    if (!seed || v.plan.sidequest_paid) return;
    let t;
    if (!v.plan.sidequest) t = setTimeout(async () => { await updatePlan(id, { sidequest: sideqs[0].id, sidequest_by: v.partnerId, sidequest_ok: false }); refresh(); }, 3500);
    else if (v.sqMine && !v.plan.sidequest_ok) t = setTimeout(async () => { await updatePlan(id, { sidequest_ok: true }); refresh(); }, 1800);
    return () => clearTimeout(t);
  }, [v?.plan?.id, v?.plan?.sidequest, v?.plan?.sidequest_ok]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading || !v) return <div className="screen" />;
  const { core, partner, plan, sq } = v;
  const locked = plan.sidequest_paid;

  const choose = async a => {
    if (locked) return;
    const off = plan.sidequest === a.id && v.sqMine;
    const patch = off ? { sidequest: null, sidequest_by: null, sidequest_ok: false } : { sidequest: a.id, sidequest_by: user.id, sidequest_ok: false };
    setV({ ...v, plan: { ...plan, ...patch }, sq: off ? null : a, sqMine: !off });
    await updatePlan(id, patch);
  };
  const agree = async yes => {
    await updatePlan(id, yes ? { sidequest_ok: true } : { sidequest: null, sidequest_by: null, sidequest_ok: false });
    refresh();
  };
  const pay = async () => {
    await updatePlan(id, { sidequest_paid: true });
    await sendMessage(id, { sender: 'system', kind: 'system', body: `Sidequest booked · ${sq.name} · quest pack unlocked` });
    setCheckout(false);
    refresh();
  };

  return (
    <>
      <div className="screen">
        <DemoBanner />
        <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="topbar">
            <Back href="/home" />
            <span className="chip" style={{ height: 34, gap: 8 }}>
              <span style={{ display: 'flex' }}><Avatar person={user} size={22} /><span style={{ marginLeft: -6 }}><Avatar person={partner} size={22} /></span></span>
              {v.when}
            </span>
          </div>
          <h1 className="h1">Start small, <i>stay if it clicks</i></h1>
        </div>

        <div className="body" style={{ gap: 12, paddingBottom: 16 }}>
          <div style={{ position: 'relative' }}>
            <MapCanvas area={profile.area} height={130} route={sq ? [core, sq] : null} region={core.region}
              markers={[{ ...core, core: true }, ...sideqs.map(a => ({ x: a.x, y: a.y, on: sq?.id === a.id }))]} />
            <span className="float" style={{ position: 'absolute', left: 10, bottom: 10, fontSize: 11, padding: '4px 9px' }}>Everything inside your drawn area</span>
          </div>

          <div className="ticket" style={{ gridTemplateColumns: '1fr 84px', marginTop: 6 }}>
            <span className="sticker" style={{ left: 12, background: '#FFC93C' }}>CORE · {core.mins} MIN</span>
            <div style={{ padding: '20px 14px 14px', display: 'flex', gap: 10, alignItems: 'center' }}>
              <span className="tile" style={{ background: '#fff', border: '1.5px solid #24203A' }}><Icon name="target" size={16} color="#6B4DE0" /></span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ fontSize: 15, fontWeight: 800 }}>{core.venue}</span>
                <span className="sub" style={{ fontSize: 12 }}>{fmtTime(plan.start)}–{v.endTime} · then you decide</span>
              </div>
            </div>
            <div className="stub"><b style={{ fontSize: corePrice(core).length > 4 ? 14 : 22 }}>{corePrice(core)}</b><span className="label" style={{ color: '#24203A', fontSize: 10 }}>{core.price ? 'Admit 2' : 'for two'}</span></div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0 0' }}>
            <span style={{ flex: 1, borderTop: '1px dashed #C9C5D6' }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: '#6F6A80' }}>If it's going well · add a sidequest</span>
            <span style={{ flex: 1, borderTop: '1px dashed #C9C5D6' }} />
          </div>
          <span className="sub" style={{ fontSize: 12, lineHeight: 1.4, textAlign: 'center' }}>
            Each ticket comes with a pack of quest games. Finish them all to unlock the venue’s reward. Booked only if you both say yes.
          </span>

          {sideqs.map((a, i) => {
            const on = plan.sidequest === a.id;
            const n = questsFor(a.id).length;
            return (
              <button key={a.id} onClick={() => choose(a)} className="card" style={{ position: 'relative', textAlign: 'left', padding: i === 0 ? '20px 14px 14px' : '16px 14px 14px', marginTop: 6, border: on ? '1.5px solid #E2483D' : '1px solid #ECEAF2', boxShadow: on ? '0 0 0 4px rgba(226,72,61,.10)' : undefined, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span className="sticker" style={{ background: i === 0 ? '#FFC93C' : a.holiday ? '#FFE1DC' : '#fff', fontSize: 9 }}>{i === 0 ? 'BEST FIT FOR YOU TWO' : a.label}</span>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span className="tile" style={{ background: a.tile }}><Icon name="star" size={15} /></span>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span style={{ fontSize: 15, fontWeight: 800 }}>{a.name}</span>
                    <span className="sub" style={{ fontSize: 12 }}>{a.walk} min walk · {a.until}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <span style={{ fontSize: 17, fontWeight: 800 }}>${a.ticket}</span>
                    <span className="label" style={{ fontSize: 9 }}>{a.free ? 'quest pack' : 'for two'}</span>
                  </div>
                  <span style={{ width: 22, height: 22, borderRadius: 11, border: on ? '6px solid #E2483D' : '1.5px solid #C9C5D6', flex: 'none' }} />
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <span className="tag" style={{ background: '#E9E1FF', fontSize: 9.5, height: 22 }}>{n} QUEST GAMES</span>
                  <span className="tag" style={{ background: '#DDF5E6', fontSize: 9.5, height: 22 }}>🎁 {a.reward.toUpperCase()}</span>
                  <span className="tag" style={{ background: '#fff', fontSize: 9.5, height: 22 }}>{a.perk.toUpperCase()}</span>
                </div>
                {on && !v.sqMine && !plan.sidequest_ok && <span className="rise" style={{ fontSize: 12, fontWeight: 800, color: '#6B4DE0' }}>♥ {partner.name} picked this one</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="bottom" style={{ flexDirection: 'column' }}>
        {sq && !locked && (
          <div className="rise" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 16, background: '#fff', border: '1px solid #ECEAF2' }}>
            <Avatar person={partner} size={28} />
            {plan.sidequest_ok
              ? <><span style={{ flex: 1, fontSize: 13, fontWeight: 700 }}>You’re both in for {sq.name.toLowerCase()}</span>
                  <button className="btn dark sm" style={{ flex: 'none', padding: '0 14px' }} onClick={() => setCheckout(true)}>Buy · ${sq.ticket}</button></>
              : v.sqMine
                ? <span style={{ flex: 1, fontSize: 13, fontWeight: 700, color: '#6F6A80' }}>Waiting for {partner.name} to say yes…</span>
                : <><span style={{ flex: 1, fontSize: 13, fontWeight: 700 }}>{partner.name} wants to add this</span>
                    <button className="pill" style={{ background: '#24203A', color: '#fff' }} onClick={() => agree(true)}>I’m in</button>
                    <button className="pill" style={{ background: '#F5F5F7' }} onClick={() => agree(false)}>Not tonight</button></>}
          </div>
        )}
        {locked && <span className="sys" style={{ alignSelf: 'stretch', justifyContent: 'center', borderRadius: 14, padding: 10 }}><Icon name="check" size={13} width={2.4} />{sq.name} booked · quests unlock on the date</span>}
        <Link href={`/chat/${id}`} className="btn primary" style={{ flex: 'none' }}><Icon name="bolt" color="#fff" />Chat with {partner.name} · book core</Link>
      </div>

      {checkout && (
        <div onClick={() => setCheckout(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(36,32,58,.35)', display: 'flex', alignItems: 'flex-end', zIndex: 20 }}>
          <div onClick={e => e.stopPropagation()} className="rise" style={{ width: '100%', background: '#fff', borderRadius: '26px 26px 0 0', padding: '18px 18px 30px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span style={{ alignSelf: 'center', width: 40, height: 4, borderRadius: 2, background: '#E4E1EE' }} />
            <span className="label" style={{ color: '#6B4DE0' }}>Sidequest tickets</span>
            <span style={{ fontSize: 20, fontWeight: 800 }}>{sq.name}</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
              <Line l={sq.free ? 'Quest pack for two (the event itself is free)' : 'Tickets for two'} r={`$${sq.ticket}`} />
              <Line l={`${questsFor(sq.id).length} quest games`} r="Included" />
              <Line l={`Finish them all → ${sq.reward.toLowerCase()}`} r="🎁" />
              <Line l={sq.holiday ? 'At the venue' : 'Cash back after the date'} r={sq.perk} />
            </div>
            <span className="sub" style={{ fontSize: 11, display: 'flex', alignItems: 'center', gap: 6 }}><Icon name="lock" size={11} />Test mode — no real card is charged.</span>
            <button className="btn primary" style={{ flex: 'none' }} onClick={pay}>Pay ${sq.ticket} · test mode</button>
          </div>
        </div>
      )}
    </>
  );
}

function Line({ l, r }) {
  return <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 6, borderBottom: '1px dashed #ECEAF2' }}><span>{l}</span><b>{r}</b></div>;
}

// Sidequests inside the drawn area, best fit for both people first.
function rankSidequests(v, profile) {
  const both = [...(profile.interests || []), ...(v.partner?.interests || [])];
  return addonsFor(v.core, profile.area, 8)
    .map(a => ({ ...a, fit: a.tags.filter(t => both.includes(t)).length * 3 - a.walk / 5 }))
    .sort((a, b) => b.fit - a.fit)
    .slice(0, 4);
}
