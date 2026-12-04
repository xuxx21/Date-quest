'use client';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useCallback, useEffect, useState } from 'react';
import { getPlan, listMessages, sendMessage, subscribePlan, isSeed } from '@/lib/db';
import { loadPlanView } from '@/lib/plan';
import { questState, inviteOverlap } from '@/lib/quest';
import { Icon, Avatar, Back, useMe, DemoBanner } from '@/components/ui';

const KIND_LABEL = { secret: 'SECRET ANSWER', pick: 'PICK ONE', dare: 'QUEST DROP', invite: 'ONLY IF YOU BOTH WANT' };
const KIND_HINT = {
  secret: 'Answer in secret. Both answers reveal at the same time.',
  pick: 'Pick in secret. Both picks reveal at the same time.',
  dare: 'Do it for real, then tap Done.',
  invite: 'Only what you both tick is shown, never who ticked what. Ticking nothing is fine too.',
};

export default function QuestPage() {
  return <Suspense fallback={<div className="screen" />}><Quest /></Suspense>;
}

function Quest() {
  const { id } = useParams();
  const qParam = useSearchParams().get('q');
  const router = useRouter();
  const { loading, user } = useMe();
  const [v, setV] = useState(null);
  const [msgs, setMsgs] = useState([]);
  const [draft, setDraft] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [ticks, setTicks] = useState([]);

  const refresh = useCallback(async () => {
    const p = await getPlan(id);
    if (!p || !user) return;
    setV(await loadPlanView(p, user.id));
    setMsgs(await listMessages(id));
  }, [id, user]);
  useEffect(() => { if (user) { refresh(); return subscribePlan(id, refresh); } }, [user, id, refresh]);

  const qs = v ? questState(v.plan, msgs, user.id, v.partnerId) : null;
  const quest = qs ? (qs.quests.find(q => q.id === qParam && !qs.done.has(q.id)) ?? qs.current) : null;
  const answers = quest ? qs.answers[quest.id] || {} : {};
  const mine = quest ? answers[user.id] : undefined;
  const theirs = quest ? answers[v.partnerId] : undefined;

  // Pre-made matches answer a couple of seconds after you lock in.
  useEffect(() => {
    if (!quest || !v || !isSeed(v.partnerId) || quest.kind === 'dare' || mine === undefined || theirs !== undefined) return;
    const t = setTimeout(async () => { await sendMessage(id, { sender: v.partnerId, kind: 'answer', body: JSON.stringify({ q: quest.id, a: Array.isArray(quest.seed) ? JSON.stringify(quest.seed) : quest.seed }) }); refresh(); }, 2200);
    return () => clearTimeout(t);
  }, [quest?.id, mine, theirs]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { setRevealed(false); setDraft(''); setTicks([]); }, [quest?.id]);
  useEffect(() => { if (v && !quest) router.replace('/on-a-date'); }, [v, quest, router]);

  if (loading || !v) return <div className="screen" />;
  if (!quest) return <div className="screen" />;

  const { partner } = v;
  const n = qs.quests.indexOf(quest) + 1;
  const lockIn = async a => { if (typeof a !== 'string' || !a.trim()) return; await sendMessage(id, { sender: user.id, kind: 'answer', body: JSON.stringify({ q: quest.id, a: a.trim() }) }); refresh(); };
  const finish = async (skip = false) => {
    await sendMessage(id, { sender: user.id, kind: 'quest_done', body: (skip ? 'skip:' : '') + quest.id });
    router.push('/on-a-date');
  };
  const both = mine !== undefined && theirs !== undefined;
  const invite = quest.kind === 'invite';
  const same = both && !invite && mine.toLowerCase() === theirs.toLowerCase();
  const overlap = invite && both ? inviteOverlap(mine, theirs) : [];
  const tick = o => setTicks(t => t.includes(o) ? t.filter(x => x !== o) : [...t, o]);

  return (
    <>
      <div className="screen" >
        <DemoBanner />
        <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="topbar">
            <Back href="/on-a-date" />
            <span className="chip" style={{ background: '#B8282A', color: '#FFFDF7', border: 'none', height: 32, fontWeight: 800 }}>
              <span style={{ width: 7, height: 7, borderRadius: 4, background: '#FF8FB0' }} />LIVE · Quest {n} of {qs.quests.length}
            </span>
            <span style={{ display: 'flex', gap: 3 }}>
              {qs.quests.map((q, i) => (
                <span key={q.id} style={{ width: 20, height: 20, borderRadius: 10, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', border: qs.completed.has(q.id) ? '1.5px solid #3A1F1C' : '1.5px dashed #E8D2AE', background: qs.completed.has(q.id) ? '#FFD23F' : 'transparent' }}>
                  {qs.completed.has(q.id) ? '★' : ''}
                </span>
              ))}
            </span>
          </div>

          <div className="card bold rise" style={{ position: 'relative', padding: '28px 18px 18px', display: 'flex', flexDirection: 'column', gap: 14, background: '#FFFDF7', marginTop: 8 }}>
            <span className="sticker">QUEST {n} OF {qs.quests.length}</span>
            <span className="sticker" style={{ left: 'auto', right: 14, transform: 'rotate(3deg)', background: '#FFFDF7' }}>{KIND_LABEL[quest.kind]}</span>
            <span className="label" style={{ color: '#2E8B3E' }}>{quest.title}</span>
            <h2 className="h1" style={{ fontSize: 30, lineHeight: 1.08, marginTop: -8 }}>{quest.prompt}</h2>
            <span className="sub">{KIND_HINT[quest.kind]}</span>

            {quest.kind === 'secret' && mine === undefined && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <textarea value={draft} onChange={e => setDraft(e.target.value)} placeholder="Type your answer…" rows={2}
                  style={{ font: 'inherit', fontSize: 15, padding: 12, borderRadius: 8, border: '1.5px solid #E23B2A', resize: 'none', outline: 'none', background: '#FFFDF7' }} />
                <button className="btn dark sm" style={{ flex: 'none' }} disabled={!draft.trim()} onClick={() => lockIn(draft)}><Icon name="lock" color="#fff" size={13} />Lock in</button>
              </div>
            )}
            {quest.kind === 'pick' && mine === undefined && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {quest.options.map(o => <button key={o} className="chip" style={{ height: 42, padding: '0 18px', fontSize: 15 }} onClick={() => lockIn(o)}>{o}</button>)}
              </div>
            )}

            {invite && mine === undefined && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {quest.options.map(o => (
                    <button key={o} className="chip" aria-pressed={ticks.includes(o)} onClick={() => tick(o)}
                      style={{ height: 42, padding: '0 16px', fontSize: 14, background: ticks.includes(o) ? '#FFD9E3' : undefined, borderColor: ticks.includes(o) ? '#E23B2A' : undefined }}>
                      {ticks.includes(o) ? '✓ ' : ''}{o}
                    </button>
                  ))}
                </div>
                <button className="btn dark sm" style={{ flex: 'none' }} onClick={() => lockIn(JSON.stringify(ticks))}>
                  <Icon name="lock" color="#fff" size={13} />{ticks.length ? 'Lock in' : 'Not tonight · lock in'}
                </button>
              </div>
            )}

            {quest.kind !== 'dare' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <Row person={user} name="You" state={mine === undefined ? 'thinking' : 'locked'} answer={revealed && !invite ? mine : null} />
                <Row person={partner} name={partner.name} state={theirs === undefined ? (mine === undefined ? 'thinking' : 'writing') : 'locked'} answer={revealed && !invite ? theirs : null} />
              </div>
            )}
            {revealed && invite && (
              <div className="rise" style={{ padding: 12, borderRadius: 8, background: overlap.length ? '#FFD9E3' : '#FFF1D9', display: 'flex', flexDirection: 'column', gap: 4, textAlign: 'center' }}>
                <span style={{ fontSize: 15, fontWeight: 800 }}>{overlap.length ? 'You both said yes to' : 'Saved for another time'}</span>
                {overlap.length
                  ? <span style={{ fontSize: 14 }}>{overlap.join(' · ')}</span>
                  : <span className="sub" style={{ fontSize: 12 }}>Nothing matched tonight, and that’s completely fine. No one sees who ticked what.</span>}
              </div>
            )}
            {revealed && !invite && (
              <span className="rise" style={{ fontSize: 14, fontWeight: 800, textAlign: 'center', color: same ? '#1E8E4E' : '#2E8B3E' }}>
                {same ? '✨ Same answer. That’s a sign.' : quest.kind === 'pick' ? 'Different picks — argue it out.' : 'Now tell each other why.'}
              </span>
            )}
          </div>

          <div className="card" style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="tile" style={{ background: '#FFEB99' }}><Icon name="gift" size={15} /></span>
            <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>
              {quest.optional ? `Bonus stamp · skipping it never costs you ${v.sq.reward.toLowerCase()}` : qs.toReward > 1 ? `${qs.toReward} more stamps unlock ${v.sq.reward.toLowerCase()}` : `This stamp unlocks ${v.sq.reward.toLowerCase()}`}
            </span>
            <span className="tag" style={{ background: '#FFD23F' }}>+1 ★</span>
          </div>
        </div>
      </div>
      <div className="bottom">
        <button className="btn ghost" style={{ flex: 'none', width: 100 }} onClick={() => finish(true)}>Skip</button>
        {quest.kind === 'dare'
          ? <button className="btn primary" onClick={() => finish()}><Icon name="check" color="#fff" width={2.4} />We did it · +1 ★</button>
          : !revealed
            ? <button className="btn primary" disabled={!both} onClick={() => setRevealed(true)}>{both ? (invite ? 'Reveal together' : 'Reveal answers') : mine === undefined ? 'Answer to unlock' : `Waiting for ${partner.name}…`}</button>
            : <button className="btn primary" onClick={() => finish()}>Collect stamp · +1 ★</button>}
      </div>
    </>
  );
}

function Row({ person, name, state, answer }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 6, background: '#FFFDF7', border: state === 'locked' ? '1.5px solid #3A1F1C' : '1.5px dashed #E8D2AE' }}>
      <Avatar person={person} size={30} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontSize: 14, fontWeight: 800 }}>{name}</span>
        {answer && <span className="rise" style={{ fontSize: 15, color: '#3A1F1C' }}>{answer}</span>}
      </div>
      {!answer && (state === 'locked'
        ? <span className="pill" style={{ background: '#D3F0C6', fontSize: 11 }}>✓ Locked in</span>
        : <span style={{ color: '#2E8B3E', letterSpacing: 2, fontWeight: 800 }}>{state === 'writing' ? '•••' : '…'}</span>)}
    </div>
  );
}
