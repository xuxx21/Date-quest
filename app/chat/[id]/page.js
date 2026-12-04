'use client';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getPlan, updatePlan, listMessages, sendMessage, subscribePlan, isSeed, isDateChatClosed } from '@/lib/db';
import { loadPlanView, corePrice } from '@/lib/plan';
import { CHAT_KINDS } from '@/lib/quest';
import { Icon, Avatar, Back, useMe, DemoBanner } from '@/components/ui';
import CancelDate from '@/components/CancelDate';

const BOT_REPLIES = ['haha ok I like you already', 'I’ll be the one in the yellow jacket', 'deal. see you there ✨', 'perfect, can’t wait'];

export default function Chat() {
  const { id } = useParams();
  const router = useRouter();
  const { loading, user } = useMe();
  const [v, setV] = useState(null);
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const [closed, setClosed] = useState(null);
  const [sendError, setSendError] = useState('');
  const end = useRef(null);

  const refresh = useCallback(async () => {
    const p = await getPlan(id);
    if (!p || !user || ![p.user_a, p.user_b].includes(user.id)) return;
    if (p.status === 'ended') {
      setClosed(await isDateChatClosed(id).catch(() => null));
    }
    setV(await loadPlanView(p, user.id));
    setMsgs(await listMessages(id));
  }, [id, user]);

  useEffect(() => { if (user) { refresh(); return subscribePlan(id, refresh); } }, [user, id, refresh]);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs.length, typing]);

  if (loading || !v) return <div className="screen" />;
  const { core, partner, plan } = v;
  const cancelled = plan.status === 'cancelled';
  const booked = ['booked', 'live', 'ended'].includes(plan.status);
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
    if (ended && closed !== false) return;
    const body = text.trim();
    setSendError('');
    try {
      await say({ body });
      setText(current => current.trim() === body ? '' : current);
      if (!ended) botAnswer(() => sendMessage(id, { sender: v.partnerId, body: BOT_REPLIES[msgs.filter(m => m.sender === v.partnerId).length % BOT_REPLIES.length] }));
    } catch {
      setSendError('Message could not be sent.');
      refresh();
    }
  };

  return (
    <>
      <DemoBanner />
      <div style={{ padding: '52px 16px 10px', display: 'flex', alignItems: 'center', gap: 10, background: '#FFFDF7', borderBottom: '1px solid #F0DFC4' }}>
        <Back href={ended ? '/after-a-date' : '/home'} />
        <Link href={`/profile/${encodeURIComponent(v.partnerId)}`} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10 }}>
          <Avatar person={partner} size={42} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 16, fontWeight: 800 }}>{partner.name}</span>
            <span className="sub" style={{ fontSize: 12 }}>{v.when} · {partner.home ?? 'Nearby'}</span>
          </div>
        </Link>
        <span className="pill" style={{ background: '#D3F0C6', fontSize: 11 }}>ID verified</span>
      </div>

      <div style={{ margin: '10px 12px 0', padding: '12px 14px', borderRadius: 6, background: cancelled ? '#EFE6DA' : booked ? '#B8282A' : '#FFFDF7', color: booked ? '#FFFDF7' : '#3A1F1C', border: booked || cancelled ? 'none' : '1px solid #F0DFC4', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: '.06em', color: cancelled ? '#8A665C' : booked ? '#FFD23F' : '#2E8B3E' }}>{v.when.toUpperCase()} · {core.venue.toUpperCase()}</span>
          <span style={{ fontSize: 13, fontWeight: 700 }}>{cancelled ? 'This date was cancelled' : ended ? 'After the date' : plan.status === 'live' ? 'Live now · quests in the On a date tab' : booked ? 'Met up? Start the date to unlock quests' : 'Agree on who pays to book the core'}</span>
        </div>
        {cancelled
          ? <Link href="/home" style={{ height: 34, padding: '0 14px', borderRadius: 999, background: '#FFFDF7', fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center' }}>New date</Link>
          : ended
          ? <button onClick={() => router.push(`/journal/${id}`)} style={{ height: 34, padding: '0 14px', borderRadius: 999, background: '#FFFDF7', color: '#3A1F1C', fontSize: 12, fontWeight: 800 }}>Journal</button>
          : booked
          ? <button onClick={() => router.push('/on-a-date')} style={{ height: 34, padding: '0 14px', borderRadius: 999, background: '#FFFDF7', color: '#3A1F1C', fontSize: 12, fontWeight: 800 }}>{plan.status === 'live' ? 'Open' : 'Start date'}</button>
          : <Link href={`/plan/${id}`} style={{ height: 34, padding: '0 14px', borderRadius: 999, border: '1px solid #F0DFC4', fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center' }}>See plan</Link>}
      </div>

      <CancelDate plan={plan} me={user} partnerName={partner.name} style={{ marginTop: 4 }}
        onDone={() => { refresh(); botAnswer(() => sendMessage(id, { sender: v.partnerId, body: 'No worries, another time!' }), 1400); }} />

      <div className="screen" style={{ padding: '12px 12px 8px', gap: 10 }}>
        {msgs.filter(m => CHAT_KINDS.includes(m.kind)).map(m => {
          const mine = m.sender === user.id;
          if (m.kind === 'system') return <span key={m.id} className="sys rise"><Icon name="check" size={13} width={2.4} />{m.body}</span>;
          if (m.kind === 'treat' || m.kind === 'split') {
            const pending = plan.status === 'proposed';
            return (
              <div key={m.id} className="card bold rise" style={{ position: 'relative', alignSelf: mine ? 'flex-end' : 'flex-start', width: '88%', padding: '18px 14px 14px', display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
                <span className="sticker" style={{ left: 'auto', right: 14, transform: 'rotate(3deg)', background: m.kind === 'treat' ? '#FFD9E3' : '#D3EBFF' }}>{mine ? 'YOUR' : partner.name.toUpperCase() + '’S'} {m.kind === 'treat' ? 'TREAT' : 'SPLIT'}</span>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span className="tile" style={{ background: '#FFD9E3' }}><Icon name={m.kind === 'treat' ? 'gift' : 'split'} size={16} /></span>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: 15, fontWeight: 800 }}>{m.kind === 'treat' ? 'The core’s on me' : 'Let’s split the core'}</span>
                    <span className="sub" style={{ fontSize: 12 }}>{core.venue} · {corePrice(core) === 'FREE' ? 'free event' : corePrice(core) === 'AT VENUE' ? 'tickets on official site' : `${corePrice(core)} for two`}</span>
                  </div>
                </div>
                <span style={{ fontSize: 13, color: '#6B4740' }}>“{m.body}”</span>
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
        {typing && <span className="bubble" style={{ color: '#B0907F', letterSpacing: 2 }}>•••</span>}
        <span ref={end} />
      </div>

      {ended && closed !== false ? (
        <div style={{ padding: '14px 16px 28px', background: '#FFFDF7', borderTop: '1px solid #F0DFC4', textAlign: 'center' }} className="sub">
          {closed ? 'This conversation has ended.' : 'Messaging is unavailable. Refresh to try again.'}
        </div>
      ) : (
      <div style={{ padding: '8px 12px 24px', background: '#FFFDF7', borderTop: '1px solid #F0DFC4', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {sendError && <p role="alert">{sendError}</p>}
        {plan.status === 'proposed' && (
          <div style={{ display: 'flex', gap: 6, overflowX: 'auto' }}>
            <button className="pill" style={{ background: '#FFD9E3', flex: 'none' }} onClick={() => invite('treat')}>I’m treating</button>
            <button className="pill" style={{ background: '#D3EBFF', flex: 'none' }} onClick={() => invite('split')}>Let’s split it</button>
            <Link className="pill" style={{ background: '#FFEB99', flex: 'none' }} href={`/plan/${id}`}>Add a sidequest</Link>
          </div>
        )}
        <div style={{ display: 'flex', gap: 8 }}>
          <input value={text} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder={`Message ${partner.name}`}
            style={{ flex: 1, height: 44, borderRadius: 6, border: '1px solid #F0DFC4', background: '#FFF1D9', padding: '0 16px', fontSize: 14, outline: 'none' }} />
          <button onClick={send} aria-label="Send" style={{ width: 44, height: 44, borderRadius: 6, background: '#E23B2A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="send" color="#fff" width={2.2} /></button>
        </div>
      </div>
      )}
    </>
  );
}
