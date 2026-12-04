'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { getPlan, updatePlan, sendMessage, subscribePlan, isSeed, listMessages } from '@/lib/db';
import { addonsFor, fmtTime } from '@/lib/match';
import { loadPlanView, corePrice } from '@/lib/plan';
import { questsFor } from '@/data/quests';
import MapCanvas from '@/components/MapCanvas';
import TicketBonus from '@/components/TicketBonus';
import CancelDate from '@/components/CancelDate';
import { questState } from '@/lib/quest';
import { Icon, Avatar, Back, useMe, DemoBanner } from '@/components/ui';

export default function Plan() {
  const { id } = useParams();
  const { loading, user, profile } = useMe();
  const [v, setV] = useState(null);
  const [msgs, setMsgs] = useState([]);

  const refresh = useCallback(async () => {
    const p = await getPlan(id);
    if (p && user) { setV(await loadPlanView(p, user.id)); setMsgs(await listMessages(id)); }
  }, [id, user]);
  useEffect(() => { if (user) { refresh(); return subscribePlan(id, refresh); } }, [user, id, refresh]);

  const seed = v && isSeed(v.partnerId);
  const sideqs = v ? rankSidequests(v, profile) : [];

  // Pre-made matches plan with you: they suggest a sidequest if you haven't, and say yes to yours.
  useEffect(() => {
    if (!seed || v.plan.sidequest_paid || v.plan.status === 'cancelled') return;
    let t;
    if (!v.plan.sidequest && sideqs.length) t = setTimeout(async () => { await updatePlan(id, { sidequest: sideqs[0].id, sidequest_by: v.partnerId, sidequest_ok: false }); refresh(); }, 3500);
    else if (v.sqMine && !v.plan.sidequest_ok) t = setTimeout(async () => { await updatePlan(id, { sidequest_ok: true }); refresh(); }, 1800);
    return () => clearTimeout(t);
  }, [v?.plan?.id, v?.plan?.sidequest, v?.plan?.sidequest_ok]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading || !v) return <div className="screen" />;
  const { core, partner, plan, sq } = v;
  const cancelled = plan.status === 'cancelled';
  const locked = plan.sidequest_paid || cancelled;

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
  // Quest packs are free for a limited time: agreeing unlocks them.
  const unlock = async () => {
    await updatePlan(id, { sidequest_paid: true });
    await sendMessage(id, { sender: 'system', kind: 'system', body: `Sidequest added · ${sq.name} · quest pack unlocked` });
    refresh();
  };
  const bonuses = questState(plan, msgs, user.id, v.partnerId).bonuses;
  const claimed = item => !!bonuses[item?.id]?.[user.id];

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
            <span className="sticker" style={{ left: 12, background: '#FFD23F' }}>CORE · {core.mins} MIN</span>
            <div style={{ padding: '20px 14px 14px', display: 'flex', gap: 10, alignItems: 'center' }}>
              <span className="tile" style={{ background: '#FFFDF7', border: '1.5px solid #E23B2A' }}><Icon name="target" size={16} color="#2E8B3E" /></span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ fontSize: 15, fontWeight: 800 }}>{core.venue}</span>
                <span className="sub" style={{ fontSize: 12 }}>{fmtTime(plan.start)}–{v.endTime} · then you decide</span>
              </div>
            </div>
            <div className="stub"><b style={{ fontSize: corePrice(core).length > 4 ? 14 : 22 }}>{corePrice(core)}</b><span className="label" style={{ color: '#3A1F1C', fontSize: 10 }}>{core.price ? 'Admit 2' : 'for two'}</span></div>
          </div>

          <span className="sub" style={{ fontSize: 12, lineHeight: 1.4 }}>{core.blurb}{core.priceNote ? ` (${core.priceNote}.)` : ''}</span>
          {core.holiday && <span style={{ fontSize: 12, fontWeight: 700, color: '#E23B2A', marginTop: -6 }}>🎄 {core.season}</span>}
          <TicketBonus item={core} planId={id} userId={user.id} claimed={claimed(core)} onChange={refresh} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0 0' }}>
            <span style={{ flex: 1, borderTop: '1px dashed #E8D2AE' }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: '#8A665C' }}>If it's going well · add a sidequest</span>
            <span style={{ flex: 1, borderTop: '1px dashed #E8D2AE' }} />
          </div>
          <span className="sub" style={{ fontSize: 12, lineHeight: 1.4, textAlign: 'center' }}>
            Each sidequest comes with a pack of quest games — <b style={{ color: '#E23B2A' }}>free for a limited time</b>. Finish them all to unlock a reward. Added only if you both say yes.
          </span>

          {sideqs.length === 0 && (
            <span className="card sub" style={{ padding: 14, fontSize: 12, textAlign: 'center' }}>
              Nothing nearby is still open after the core ends ({v.endTime}). Enjoy the core and take it from there.
            </span>
          )}
          {sideqs.map((a, i) => {
            const on = plan.sidequest === a.id;
            const n = questsFor(a.id).length;
            return (
              <button key={a.id} onClick={() => choose(a)} className="card" style={{ position: 'relative', textAlign: 'left', padding: i === 0 ? '20px 14px 14px' : '16px 14px 14px', marginTop: 6, border: on ? '1.5px solid #E23B2A' : '1px solid #F0DFC4', boxShadow: on ? '0 0 0 4px rgba(226,59,42,.10)' : undefined, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span className="sticker" style={{ background: i === 0 ? '#FFD23F' : a.holiday ? '#FFD9E3' : '#FFFDF7', fontSize: 9 }}>{i === 0 ? 'BEST FIT FOR YOU TWO' : a.label}</span>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span className="tile" style={{ background: a.tile }}><Icon name="star" size={15} /></span>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span style={{ fontSize: 15, fontWeight: 800 }}>{a.name}</span>
                    <span className="sub" style={{ fontSize: 12 }}>{a.whenText ? <><b style={{ color: '#3A1F1C' }}>{a.whenText}</b> · </> : null}{a.walkText}{a.wait > 0 ? ` · starts ${fmtTime(a.open)}, ${fmtGap(a.wait)} to wander first` : ''}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <span style={{ fontSize: 15, fontWeight: 800, color: '#E23B2A' }}>FREE</span>
                    <span className="label" style={{ fontSize: 9 }}><s>$5</s> · limited</span>
                  </div>
                  <span style={{ width: 22, height: 22, borderRadius: 11, border: on ? '6px solid #E23B2A' : '1.5px solid #E8D2AE', flex: 'none' }} />
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <span className="tag" style={{ background: '#D3EBFF', fontSize: 9.5, height: 22 }}>{n} QUEST GAMES</span>
                  <span className="tag" style={{ background: '#D3F0C6', fontSize: 9.5, height: 22 }}>🎁 {a.reward.toUpperCase()}</span>
                  <span className="tag" style={{ background: '#FFFDF7', fontSize: 9.5, height: 22 }}>{(a.free ? 'Event is free' : a.ticketUrl ? 'Tickets on official site' : a.venueCost ?? `~$${a.ticket} for two at venue`).toUpperCase()}</span>
                </div>
                {on && !v.sqMine && !plan.sidequest_ok && <span className="rise" style={{ fontSize: 12, fontWeight: 800, color: '#2E8B3E' }}>♥ {partner.name} picked this one</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="bottom" style={{ flexDirection: 'column' }}>
        {sq && !locked && (
          <div className="rise" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 6, background: '#FFFDF7', border: '1px solid #F0DFC4' }}>
            <Avatar person={partner} size={28} />
            {plan.sidequest_ok
              ? <><span style={{ flex: 1, fontSize: 13, fontWeight: 700 }}>You’re both in for {sq.name.toLowerCase()}</span>
                  <button className="btn dark sm" style={{ flex: 'none', padding: '0 14px' }} onClick={unlock}>Unlock quests · free</button></>
              : v.sqMine
                ? <span style={{ flex: 1, fontSize: 13, fontWeight: 700, color: '#8A665C' }}>Waiting for {partner.name} to say yes…</span>
                : <><span style={{ flex: 1, fontSize: 13, fontWeight: 700 }}>{partner.name} wants to add this</span>
                    <button className="pill" style={{ background: '#B8282A', color: '#FFFDF7' }} onClick={() => agree(true)}>I’m in</button>
                    <button className="pill" style={{ background: '#FFF1D9' }} onClick={() => agree(false)}>Not tonight</button></>}
          </div>
        )}
        {locked && <span className="sys" style={{ alignSelf: 'stretch', justifyContent: 'center', borderRadius: 8, padding: 10 }}><Icon name="check" size={13} width={2.4} />{sq.name} added · quests start on the date</span>}
        {locked && <TicketBonus item={sq} planId={id} userId={user.id} claimed={claimed(sq)} onChange={refresh} />}
        {cancelled
          ? <><span className="sys" style={{ alignSelf: 'stretch', justifyContent: 'center', borderRadius: 8, padding: 10 }}>This date was cancelled</span>
              <Link href={`/chat/${id}`} className="btn ghost" style={{ flex: 'none' }}>Open chat</Link></>
          : <Link href={`/chat/${id}`} className="btn primary" style={{ flex: 'none' }}><Icon name="bolt" color="#fff" />Chat with {partner.name} · book core</Link>}
        <CancelDate plan={plan} me={user} partnerName={partner.name} onDone={refresh} />
      </div>

    </>
  );
}

const fmtGap = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ''}`;

// Sidequests inside the drawn area, best fit for both people first.
function rankSidequests(v, profile) {
  const both = [...(profile.interests || []), ...(v.partner?.interests || [])];
  return addonsFor(v.core, profile.area, 8, { start: v.plan.start, day: v.plan.day })
    .map(a => ({ ...a, fit: a.tags.filter(t => both.includes(t)).length * 3 - a.walk / 5 - (a.wait || 0) / 10 }))
    .sort((a, b) => b.fit - a.fit)
    .slice(0, 4);
}
