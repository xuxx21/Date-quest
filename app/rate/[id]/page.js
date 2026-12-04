'use client';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getPlan, listMessages, updatePlan, sendMessage, saveRating, getMyRating } from '@/lib/db';
import { loadPlanView } from '@/lib/plan';
import { questState } from '@/lib/quest';
import { Icon, Avatar, useMe, DemoBanner } from '@/components/ui';
import Link from 'next/link';

const ROUTE_OPTIONS = ['Would do it again', 'It was okay', 'Something didn’t work'];
const ISSUE_OPTIONS = ['Too far', 'Too expensive', 'Closed or unavailable', 'Something else'];

// End of the date: a private check-in. The other person never sees these answers.
export default function Rate() {
  const { id } = useParams();
  const router = useRouter();
  const { loading, user } = useMe();
  const [v, setV] = useState(null);
  const [qs, setQs] = useState(null);
  const [a, setA] = useState({ met: 'Yes, we met', safe: null, again: null, best: null });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    if (!user) return;
    let active = true;
    (async () => {
      const p = await getPlan(id);
      if (!p || ![p.user_a, p.user_b].includes(user.id) || !['live', 'ended'].includes(p.status)) {
        if (active) setUnavailable(true);
        return;
      }
      const view = await loadPlanView(p, user.id);
      const [messages, previous] = await Promise.all([listMessages(id), getMyRating(id, user.id)]);
      if (!active) return;
      if (previous) setA(previous);
      setV(view);
      setQs(questState(p, messages, user.id, view.partnerId));
    })().catch(() => { if (active) setUnavailable(true); });
    return () => { active = false; };
  }, [user, id]);
  if (unavailable) return <div className="screen"><div className="body"><p>This date check-in is unavailable.</p><Link href="/on-a-date">Back to On a Date</Link></div></div>;
  if (loading || !v || !qs) return <div className="screen" />;

  const { partner, core } = v;
  const moments = [
    core.short.replace(/^an? /, ''),
    ...qs.quests.filter(q => qs.completed.has(q.id) && q.kind !== 'invite').map(q => q.title),
    ...(v.sq ? [v.sq.name] : []),
  ].slice(0, 6);
  const set = (k, val) => setA(s => ({ ...s, [k]: val }));
  const routeIssue = a.met === 'Yes, we met' && a.route_rating === ROUTE_OPTIONS[2];

  const submit = async () => {
    setBusy(true);
    setError('');
    try {
      const met = a.met === 'Yes, we met';
      await saveRating({ plan_id: id, user_id: user.id, met: a.met, safe: met ? a.safe : null,
        again: a.again, best: met ? a.best : null, route_rating: met ? a.route_rating ?? null : null,
        route_stop: routeIssue ? a.route_stop ?? null : null, route_issue: routeIssue ? a.route_issue ?? null : null });
      if ((await getPlan(id))?.status === 'live') {
        await updatePlan(id, { status: 'ended', ended_at: new Date().toISOString() });
        await sendMessage(id, { sender: 'system', kind: 'system', body: 'Date ended · find this conversation in After a date' });
      }
      router.replace(`/journal/${id}`);
    } catch {
      setError('We couldn’t save this check-in. Please try again.');
      setBusy(false);
    }
  };

  return (
    <>
      <div className="screen">
        <DemoBanner />
        <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="topbar">
            <span style={{ display: 'flex' }}><Avatar person={user} size={36} /><span style={{ marginLeft: -8 }}><Avatar person={partner} size={36} /></span></span>
            <span className="tag" style={{ background: '#FFD23F', transform: 'rotate(2deg)' }}>QUEST COMPLETE · {qs.stamps} ★</span>
          </div>
          {v.plan.status === 'live' && <div style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '12px 14px', borderRadius: 6, background: '#B8282A', color: '#FFFDF7' }}>
            <Icon name="chat" color="#fff" />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 13, fontWeight: 800 }}>Find your conversation with {partner.name} in After a date.</span>
            </div>
          </div>}
          <h1 className="h1">After <i>the date</i>.</h1>
          <span className="sub" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon name="lock" size={12} />Your feedback is private. Only a mutual yes is shared.</span>
        </div>
        <div className="body" style={{ paddingBottom: 16 }}>
          <Q title="Did you two meet?" opts={['Yes, we met', 'It didn’t happen']} val={a.met} on={x => set('met', x)} />
          {a.met === 'Yes, we met' && <>
            <Q title="How was the plan?" opts={ROUTE_OPTIONS} val={a.route_rating} on={x => set('route_rating', x)} />
            {routeIssue && <>
              <Q title="Which stop? (optional)" opts={[core.name, ...(v.sq && v.plan.sidequest_paid ? [v.sq.name] : []), 'The full route']} val={a.route_stop} on={x => set('route_stop', x)} />
              <Q title="What got in the way? (optional)" opts={ISSUE_OPTIONS} val={a.route_issue} on={x => set('route_issue', x)} />
            </>}
            <Q title="Did you feel safe and respected?" opts={['Totally', 'Mostly', 'Not really']} val={a.safe} on={x => set('safe', x)} />
          </>}
          <Q title={`See ${partner.name} again?`} opts={['Yes!', 'Not now']} val={a.again} on={x => set('again', x)}
            note="We’ll show a message in your journal if you both choose yes." />
          {a.met === 'Yes, we met' && <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 800 }}>Which moment was best?</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {[...new Set(moments)].map(m => <button key={m} aria-pressed={a.best === m} className={'chip' + (a.best === m ? ' on' : '')} style={a.best === m ? { background: '#D3EBFF' } : {}} onClick={() => set('best', m)}>{m}</button>)}
            </div>
          </div>}
          {error && <p role="alert">{error}</p>}
        </div>
      </div>
      <div className="bottom">
        <button className="btn primary" disabled={busy || !a.again || (a.met === 'Yes, we met' && (!a.safe || !a.route_rating))} onClick={submit}>{busy ? 'Saving…' : 'Save to my journal'}</button>
      </div>
    </>
  );
}

function Q({ title, opts, val, on, note }) {
  return (
    <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <span style={{ fontSize: 14, fontWeight: 800 }}>{title}</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {opts.map(o => (
          <button key={o} type="button" aria-pressed={val === o} onClick={() => on(o)} style={{ minHeight: 44, padding: '6px 12px', borderRadius: 999, fontSize: 13, fontWeight: 700, background: val === o ? '#3A1F1C' : '#FFFDF7', color: val === o ? '#FFFDF7' : '#3A1F1C', border: '1px solid #F0DFC4' }}>{o}</button>
        ))}
      </div>
      {note && <span className="sub" style={{ fontSize: 11 }}>{note}</span>}
    </div>
  );
}
