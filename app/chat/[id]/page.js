'use client';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getPlan, updatePlan, listMessages, sendMessage, subscribePlan, isSeed } from '@/lib/db';
import { loadPlanView, corePrice } from '@/lib/plan';
import { CHAT_KINDS } from '@/lib/quest';
import { Icon, Avatar, Back, useMe, DemoBanner } from '@/components/ui';

const BOT_REPLIES = ['haha ok I like you already', 'I’ll be the one in the yellow jacket', 'deal. see you there ✨', 'perfect, can’t wait'];

export default function Chat() {
  const { id } = useParams();
  const router = useRouter();
  const { loading, user } = useMe();
  const [v, setV] = useState(null);
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const end = useRef(null);

  const refresh = useCallback(async () => {
    const p = await getPlan(id);
    if (!p || !user) return;
    setV(await loadPlanView(p, user.id));
    setMsgs(await listMessages(id));
  }, [id, user]);

  useEffect(() => { if (user) { refresh(); return subscribePlan(id, refresh); } }, [user, id, refresh]);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs.length, typing]);

  if (loading || !v) return <div className="screen" />;
  const { core, partner, plan } = v;
  const booked = plan.status !== 'proposed';
  const ended = plan.status === 'ended';
  const seed = isSeed(v.partnerId);

  const say = async (msg) => { await sendMessage(id, { sender: user.id, ...msg }); refresh(); };

  // The pre-made match answers like a person would.
  const botAnswer = (fn, delay = 1600) => {
    if (!seed) return;
    setTyping(true);
    setTimeout(async () => { await fn(); setTyping(false); refresh(); }, delay);
  };

  const accept = async (kind, from) => {
    const payer = kind === 'treat' ? from : 'split';
    await updatePlan(id, { status: 'booked', payer });
    await sendMessage(id, { sender: 'system', kind: 'system', body: `${kind === 'treat' ? 'Treat accepted' : 'Split agreed'} · core booked for ${v.when}` });
  };

  const invite = async kind => {
    await say({ kind, body: kind === 'treat' ? `You pick the first record, I've got the tickets.` : `Let's go halves on this one.` });
    botAnswer(async () => {
      await accept(kind, user.id);
      await sendMessage(id, { sender: v.partnerId, body: v.sq ? `and ${v.sq.name.toLowerCase()} after? 👀` : 'can’t wait 🎶' });
    }, 2000);
  };

  const respond = async (m, answer) => {
    if (answer === 'accept') await accept(m.kind, m.sender);
    else if (answer === 'split') { await updatePlan(id, { status: 'booked', payer: 'split' }); await sendMessage(id, { sender: 'system', kind: 'system', body: `Split agreed · core booked for ${v.when}` }); }
    else await sendMessage(id, { sender: user.id, body: 'Maybe another time, but thank you!' });
    refresh();
  };

  const send = async () => {
    if (!text.trim()) return;
    const body = text.trim(); setText('');
    await say({ body });
    botAnswer(() => sendMessage(id, { sender: v.partnerId, body: BOT_REPLIES[msgs.filter(m => m.sender === v.partnerId).length % BOT_REPLIES.length] }));
  };

  return (
    <>
      <DemoBanner />
      <div style={{ padding: '52px 16px 10px', display: 'flex', alignItems: 'center', gap: 10, background: '#FFFAEF', borderBottom: '1px solid #EADFC8' }}>
        <Back href="/home" />
        <Avatar person={partner} size={42} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 16, fontWeight: 800 }}>{partner.name}</span>
          <span className="sub" style={{ fontSize: 12 }}>{v.when} · {partner.home ?? 'Nearby'}</span>
        </div>
        <span className="pill" style={{ background: '#DFF2D8', fontSize: 11 }}>ID verified</span>
      </div>

      <div style={{ margin: '10px 12px 0', padding: '12px 14px', borderRadius: 18, background: booked ? '#3B1F1B' : '#FFFAEF', color: booked ? '#FFFAEF' : '#3B1F1B', border: booked ? 'none' : '1px solid #EADFC8', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: '.06em', color: booked ? '#FFD45C' : '#2E8B3E' }}>{v.when.toUpperCase()} · {core.venue.toUpperCase()}</span>
          <span style={{ fontSize: 13, fontWeight: 700 }}>{ended ? 'Date ended · chat closed' : plan.status === 'live' ? 'Live now · quests in the On a date tab' : booked ? 'Met up? Start the date to unlock quests' : 'Agree on who pays to book the core'}</span>
        </div>
        {ended
          ? <button onClick={() => router.push(`/journal/${id}`)} style={{ height: 34, padding: '0 14px', borderRadius: 999, background: '#FFFAEF', color: '#3B1F1B', fontSize: 12, fontWeight: 800 }}>Journal</button>
          : booked
          ? <button onClick={() => router.push('/on-a-date')} style={{ height: 34, padding: '0 14px', borderRadius: 999, background: '#FFFAEF', color: '#3B1F1B', fontSize: 12, fontWeight: 800 }}>{plan.status === 'live' ? 'Open' : 'Start date'}</button>
          : <Link href={`/plan/${id}`} style={{ height: 34, padding: '0 14px', borderRadius: 999, border: '1px solid #EADFC8', fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center' }}>See plan</Link>}
      </div>

      <div className="screen" style={{ padding: '12px 12px 8px', gap: 10 }}>
        {msgs.filter(m => CHAT_KINDS.includes(m.kind)).map(m => {
          const mine = m.sender === user.id;
          if (m.kind === 'system') return <span key={m.id} className="sys rise"><Icon name="check" size={13} width={2.4} />{m.body}</span>;
          if (m.kind === 'treat' || m.kind === 'split') {
            const pending = !booked;
            return (
              <div key={m.id} className="card bold rise" style={{ position: 'relative', alignSelf: mine ? 'flex-end' : 'flex-start', width: '88%', padding: '18px 14px 14px', display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
                <span className="sticker" style={{ left: 'auto', right: 14, transform: 'rotate(3deg)', background: m.kind === 'treat' ? '#FFE3EA' : '#DCEEFB' }}>{mine ? 'YOUR' : partner.name.toUpperCase() + '’S'} {m.kind === 'treat' ? 'TREAT' : 'SPLIT'}</span>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span className="tile" style={{ background: '#FFE3EA' }}><Icon name={m.kind === 'treat' ? 'gift' : 'split'} size={16} /></span>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: 15, fontWeight: 800 }}>{m.kind === 'treat' ? 'The core’s on me' : 'Let’s split the core'}</span>
                    <span className="sub" style={{ fontSize: 12 }}>{core.venue} · {corePrice(core) === 'FREE' ? 'free event' : corePrice(core) === 'AT VENUE' ? 'tickets on official site' : `${corePrice(core)} for two`}</span>
                  </div>
                </div>
                <span style={{ fontSize: 13, color: '#6B4A42' }}>“{m.body}”</span>
                {pending && !mine && (
                  <>
                    <button className="btn primary sm" style={{ flex: 'none' }} onClick={() => respond(m, 'accept')}>{m.kind === 'treat' ? 'Accept the treat' : 'Sounds good'}</button>
                    {m.kind === 'treat' && (
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                        <button className="btn ghost sm" onClick={() => respond(m, 'split')}>Let’s split it</button>
                        <button className="btn ghost sm" onClick={() => respond(m, 'no')}>Not this time</button>
                      </div>
                    )}
                  </>
                )}
                {pending && mine && <span className="sub" style={{ fontSize: 11 }}>Waiting for {partner.name}. No pressure either way.</span>}
              </div>
            );
          }
          return <span key={m.id} className={'bubble rise' + (mine ? ' me' : '')}>{m.body}</span>;
        })}
        {typing && <span className="bubble" style={{ color: '#A08878', letterSpacing: 2 }}>•••</span>}
        <span ref={end} />
      </div>

      {ended ? (
        <div style={{ padding: '14px 16px 28px', background: '#FFFAEF', borderTop: '1px solid #EADFC8', textAlign: 'center' }} className="sub">
          Chat reopens only if you both say “see again”.
        </div>
      ) : (
      <div style={{ padding: '8px 12px 24px', background: '#FFFAEF', borderTop: '1px solid #EADFC8', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {!booked && (
          <div style={{ display: 'flex', gap: 6, overflowX: 'auto' }}>
            <button className="pill" style={{ background: '#FFE3EA', flex: 'none' }} onClick={() => invite('treat')}>I’m treating</button>
            <button className="pill" style={{ background: '#DCEEFB', flex: 'none' }} onClick={() => invite('split')}>Let’s split it</button>
            <Link className="pill" style={{ background: '#FFF0B8', flex: 'none' }} href={`/plan/${id}`}>Add a sidequest</Link>
          </div>
        )}
        <div style={{ display: 'flex', gap: 8 }}>
          <input value={text} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder={`Message ${partner.name}`}
            style={{ flex: 1, height: 44, borderRadius: 22, border: '1px solid #EADFC8', background: '#F5EAD2', padding: '0 16px', fontSize: 14, outline: 'none' }} />
          <button onClick={send} aria-label="Send" style={{ width: 44, height: 44, borderRadius: 22, background: '#D93A2B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="send" color="#fff" width={2.2} /></button>
        </div>
      </div>
      )}
    </>
  );
}
