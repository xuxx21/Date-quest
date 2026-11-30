'use client';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getPlan, listMessages, updatePlan, sendMessage, saveRating } from '@/lib/db';
import { loadPlanView } from '@/lib/plan';
import { questState } from '@/lib/quest';
import { Icon, Avatar, useMe, DemoBanner } from '@/components/ui';

// End of the date: a private check-in. The other person never sees these answers.
export default function Rate() {
  const { id } = useParams();
  const router = useRouter();
  const { loading, user } = useMe();
  const [v, setV] = useState(null);
  const [qs, setQs] = useState(null);
  const [a, setA] = useState({ met: 'Yes, we met', safe: null, again: null, best: null });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const p = await getPlan(id);
      const view = await loadPlanView(p, user.id);
      setV(view);
      setQs(questState(p, await listMessages(id), user.id, view.partnerId));
    })();
  }, [user, id]);
  if (loading || !v || !qs) return <div className="screen" />;

  const { partner, core } = v;
  const moments = [
    core.short.replace(/^an? /, ''),
    ...qs.quests.filter(q => qs.completed.has(q.id)).map(q => q.title),
    ...(v.sq ? [v.sq.name] : []),
  ].slice(0, 6);
  const set = (k, val) => setA(s => ({ ...s, [k]: val }));

  const submit = async () => {
    setBusy(true);
    await saveRating({ plan_id: id, user_id: user.id, ...a });
    if (v.plan.status !== 'ended') {
      await updatePlan(id, { status: 'ended', ended_at: new Date().toISOString() });
      await sendMessage(id, { sender: 'system', kind: 'system', body: 'Date ended · chat closed' });
    }
    router.replace(`/journal/${id}`);
  };

  return (
    <>
      <div className="screen">
        <DemoBanner />
        <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="topbar">
            <span style={{ display: 'flex' }}><Avatar person={user} size={36} /><span style={{ marginLeft: -8 }}><Avatar person={partner} size={36} /></span></span>
            <span className="tag" style={{ background: '#FFD45C', transform: 'rotate(2deg)' }}>QUEST COMPLETE · {qs.stamps} ★</span>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '12px 14px', borderRadius: 16, background: '#3B1F1B', color: '#FFFAEF' }}>
            <Icon name="chat" color="#fff" />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 13, fontWeight: 800 }}>Ending the date closes your chat with {partner.name}</span>
              <span style={{ fontSize: 11, opacity: .7 }}>It reopens only if you both say “see again”</span>
            </div>
          </div>
          <h1 className="h1">How was it with <i>{partner.name}</i>?</h1>
          <span className="sub" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon name="lock" size={12} />Private. {partner.name} never sees your answers.</span>
        </div>
        <div className="body" style={{ paddingBottom: 16 }}>
          <Q title="Did you two meet?" opts={['Yes, we met', 'It didn’t happen']} val={a.met} on={x => set('met', x)} />
          <Q title="Did you feel safe and respected?" opts={['Totally', 'Mostly', 'Not really']} val={a.safe} on={x => set('safe', x)} />
          <Q title={`See ${partner.name} again?`} opts={['Yes!', 'Maybe', 'No']} val={a.again} on={x => set('again', x)}
            note="If you both say yes, we’ll drop a new quest for you two." />
          <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 800 }}>Which moment was best?</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {moments.map(m => <button key={m} className={'chip' + (a.best === m ? ' on' : '')} style={a.best === m ? { background: '#DCEEFB' } : {}} onClick={() => set('best', m)}>{m}</button>)}
            </div>
          </div>
          <span className="sub" style={{ fontSize: 12, textAlign: 'center' }}>Something off? <b style={{ color: '#3B1F1B' }}>Report privately</b></span>
        </div>
      </div>
      <div className="bottom">
        <button className="btn primary" disabled={busy || !a.safe || !a.again} onClick={submit}>{busy ? 'Saving…' : 'Rate & save to my journal'}</button>
      </div>
    </>
  );
}

function Q({ title, opts, val, on, note }) {
  return (
    <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <span style={{ fontSize: 14, fontWeight: 800 }}>{title}</span>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${opts.length}, 1fr)`, gap: 6 }}>
        {opts.map(o => (
          <button key={o} onClick={() => on(o)} style={{ height: 40, borderRadius: 999, fontSize: 13, fontWeight: 700, background: val === o ? '#3B1F1B' : '#FFFAEF', color: val === o ? '#FFFAEF' : '#3B1F1B', border: val === o ? 'none' : '1px solid #EADFC8' }}>{o}</button>
        ))}
      </div>
      {note && <span className="sub" style={{ fontSize: 11 }}>{note}</span>}
    </div>
  );
}
