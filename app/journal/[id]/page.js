'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getPlan, getMyRating, listMessages, hasMutualRematch } from '@/lib/db';
import { loadPlanView, dayLabel } from '@/lib/plan';
import { questState, inviteOverlap } from '@/lib/quest';
import { rewardCode } from '@/lib/quest';
import { Icon, Back, useMe, DemoBanner } from '@/components/ui';
import { Sketch, sketchFor } from '@/components/Doodles';

const TILES = ['#D3EBFF', '#FFEB99', '#FFD9E3', '#D3EBFF'];
const fmt = iso => iso ? new Date(iso).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : null;

// "Your night, in quests" — only you can see your journal.
export default function Journal() {
  const { id } = useParams();
  const { loading, user } = useMe();
  const [v, setV] = useState(null);
  const [qs, setQs] = useState(null);
  const [rating, setRating] = useState(null);
  const [unavailable, setUnavailable] = useState(false);
  const [mutual, setMutual] = useState(false);

  useEffect(() => {
    if (!user) return;
    let active = true;
    setV(null);
    setUnavailable(false);
    (async () => {
      const p = await getPlan(id);
      if (!p || ![p.user_a, p.user_b].includes(user.id)) {
        if (active) setUnavailable(true);
        return;
      }
      const view = await loadPlanView(p, user.id);
      const [messages, checkIn] = await Promise.all([listMessages(id), getMyRating(id, user.id)]);
      if (!active) return;
      setV(view);
      setQs(questState(p, messages, user.id, view.partnerId));
      setRating(checkIn);
    })().catch(() => { if (active) setUnavailable(true); });
    return () => { active = false; };
  }, [user, id]);
  useEffect(() => {
    if (!v || !user) return;
    let active = true;
    const check = () => hasMutualRematch(v.plan, user.id)
      .then(value => { if (active) setMutual(value); })
      .catch(() => { if (active) setMutual(false); });
    check();
    window.addEventListener('focus', check);
    return () => { active = false; window.removeEventListener('focus', check); };
  }, [user, v]);
  if (unavailable || (!loading && !user)) return <div className="screen"><div className="body">
    <p role="status">This journal entry couldn’t be opened.</p>
    <Link href="/after-a-date" className="btn ghost">Back to After a date</Link>
  </div></div>;
  if (loading || !v || !qs) return <div className="screen"><div className="body"><p role="status">Loading journal…</p></div></div>;

  const { plan, core, partner } = v;
  const stops = [core.short.replace(/^an? /, ''), ...(v.sq ? [v.sq.name.toLowerCase()] : [])];
  const played = qs.quests.filter(q => qs.completed.has(q.id));
  const date = plan.started_at ? new Date(plan.started_at).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) : dayLabel(plan.day);
  const time = plan.started_at ? `${fmt(plan.started_at)}${plan.ended_at ? '–' + fmt(plan.ended_at) : ''}` : v.when;

  return (
    <>
      <div className="screen">
        <DemoBanner />
        <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="topbar">
            <Back href="/me" />
            <span className="tag" style={{ background: '#FFD23F', transform: 'rotate(2deg)' }}>{played.length} OF {qs.quests.length} QUESTS · {qs.stamps} ★</span>
          </div>
          <h1 className="h1">Your night, <i>in quests</i></h1>
          <span className="sub">{date} · {time} · with {partner?.name ?? 'your date'} · {stops.join(' → ')}</span>
        </div>
        <div className="body" style={{ paddingBottom: 16 }}>
          {mutual && <div className="card bold" style={{ padding: 14, display: 'grid', gap: 8 }}>
            <strong>You both want to meet again.</strong>
            <Link href="/home" className="btn primary">Back to Set a Date</Link>
          </div>}
          {rating && <div className="card" style={{ padding: 14, display: 'grid', gap: 6 }}>
            <strong>My check-in</strong>
            <span className="sub">{rating.met}</span>
            {rating.route_rating && <span className="sub">Route · {rating.route_rating}</span>}
            {rating.safe && <span className="sub">Felt safe and respected · {rating.safe}</span>}
            {rating.again && <span className="sub">Meet again · {rating.again}</span>}
            {rating.best && <span className="sub">Favorite moment · {rating.best}</span>}
            {rating.route_stop && <span className="sub">Stop with an issue · {rating.route_stop}</span>}
            {rating.route_issue && <span className="sub">What got in the way · {rating.route_issue}</span>}
          </div>}
          {plan.status === 'ended' && <Link href={`/rate/${id}`} className="btn ghost">{rating ? 'Edit my check-in' : 'Add a check-in'}</Link>}
          {played.length === 0 && <div className="card" style={{ padding: 16 }}><span className="sub">{v.sq ? 'No quests played this time.' : 'No sidequest this time. Add one to your next plan to get quest games and a reward.'}</span></div>}
          {qs.rewardUnlocked && (
            <div className="ticket" style={{ gridTemplateColumns: '1fr 96px', background: '#FFD23F', marginTop: 6 }}>
              <span className="sticker" style={{ left: 12 }}>REWARD UNLOCKED</span>
              <div style={{ padding: '20px 14px 14px', display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ fontSize: 15, fontWeight: 800 }}>🎁 {v.sq.reward}</span>
                <span className="sub" style={{ fontSize: 12 }}>at {v.sq.name} · show this code</span>
              </div>
              <div className="stub"><b style={{ fontSize: 15 }}>{rewardCode(plan.id)}</b></div>
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '4px 2px' }}>
            {played.map((q, i) => {
              const ans = qs.answers[q.id] || {};
              return (
                <div key={q.id} className="rise" style={{ background: '#FFFDF7', padding: 8, paddingBottom: 12, borderRadius: 6, boxShadow: '0 2px 10px rgba(58,31,28,.10)', border: '1px solid #F0DFC4', transform: `rotate(${i % 2 ? 2 : -2}deg)`, display: 'flex', flexDirection: 'column', gap: 8, animationDelay: `${i * 0.08}s` }}>
                  <div style={{ height: 112, borderRadius: 3, background: TILES[i % 4], display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, padding: 6, textAlign: 'center' }}>
                    <Sketch kind={sketchFor(q)} size={q.kind === 'dare' ? 76 : 56} />
                    {q.kind === 'invite'
                      ? <span style={{ fontSize: 11, fontWeight: 700, lineHeight: 1.25 }}>{inviteOverlap(ans[user.id], ans[v.partnerId]).join(' · ') || 'Saved for another time'}</span>
                      : q.kind !== 'dare' && <span style={{ fontSize: 11, fontWeight: 700, lineHeight: 1.25, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{ans[user.id] ?? '—'} <span style={{ opacity: .5 }}>&amp;</span> {ans[v.partnerId] ?? '—'}</span>}
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, padding: '0 4px' }}>{q.title}</span>
                </div>
              );
            })}
          </div>
          {played.filter(q => q.kind !== 'dare' && q.kind !== 'invite').slice(0, 1).map(q => {
            const ans = qs.answers[q.id] || {};
            return (
              <div key={q.id} className="card bold" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span className="label" style={{ color: '#2E8B3E' }}>Revealed · {q.title}</span>
                <span style={{ fontSize: 13 }}><b>Your answer</b> · {ans[user.id]}</span>
                <span style={{ fontSize: 13 }}><b>{partner?.name ?? 'Your date'}’s answer</b> · {ans[v.partnerId]}</span>
              </div>
            );
          })}
          <span className="sub" style={{ fontSize: 11, display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center' }}><Icon name="lock" size={11} />Only you can see your journal</span>
        </div>
      </div>
      <div className="bottom">
        <Link href="/me" className="btn primary">Back to Me</Link>
      </div>
    </>
  );
}
