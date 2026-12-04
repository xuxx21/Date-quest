'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { listMyPlans, listMessages, updatePlan, sendMessage, subscribePlan, isSeed } from '@/lib/db';
import { loadPlanView } from '@/lib/plan';
import { questState, levelState } from '@/lib/quest';
import { addonsFor } from '@/lib/match';
import { rewardCode, cookieCode } from '@/lib/quest';
import MapCanvas from '@/components/MapCanvas';
import LevelPicker, { closeUnlocked } from '@/components/LevelPicker';
import { levelName } from '@/data/levels';
import { TabBar, Avatar, Icon, useMe, DemoBanner } from '@/components/ui';

const KIND_LABEL = { secret: 'SECRET ANSWER', pick: 'PICK ONE', dare: 'QUEST DROP', invite: 'ONLY IF YOU BOTH WANT' };

// Tab 2 — the date itself. booked → Start → live view with quests → End → rate.
export default function OnADate() {
  const router = useRouter();
  const { loading, user, profile } = useMe();
  const [v, setV] = useState(undefined);
  const [lastEnded, setLastEnded] = useState(null);
  const [pending, setPending] = useState(null); // a plan that still needs who-pays agreed in chat
  const [msgs, setMsgs] = useState([]);
  const [peek, setPeek] = useState(0); // "Another idea" cycles the quest shown
  const [now, setNow] = useState(Date.now());
  const [plans, setPlans] = useState([]);
  const [pick, setPick] = useState(null); // level picked before starting the sidequest
  const [changing, setChanging] = useState(false);

  const load = useCallback(async () => {
    const ps = await listMyPlans(user.id);
    setPlans(ps);
    const p = ps.find(x => x.status === 'live') ?? ps.find(x => x.status === 'booked');
    setLastEnded(ps.find(x => x.status === 'ended') ?? null);
    const proposed = !p && ps.find(x => x.status === 'proposed');
    setPending(proposed ? await loadPlanView(proposed, user.id) : null);
    if (!p) return setV(null);
    setV(await loadPlanView(p, user.id));
    setMsgs(await listMessages(p.id));
  }, [user]);

  useEffect(() => { if (user) load(); }, [user, load]);
  useEffect(() => { if (v?.plan?.id) return subscribePlan(v.plan.id, load); }, [v?.plan?.id, load]);
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 20000); return () => clearInterval(t); }, []);

  // Pre-made matches make their own secret level pick a moment after you make yours.
  useEffect(() => {
    if (!v?.plan || !user || !isSeed(v.partnerId)) return;
    const lv = levelState(msgs, user.id, v.partnerId);
    if (!lv.mine || lv.theirs) return;
    const t = setTimeout(async () => { await sendMessage(v.plan.id, { sender: v.partnerId, kind: 'level', body: 'close' }); load(); }, 1500);
    return () => clearTimeout(t);
  }, [msgs]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading || v === undefined) return <><div className="screen" /><TabBar /></>;

  // ---------- nothing booked ----------
  if (!v) return (
    <>
      <div className="screen">
        <DemoBanner />
        <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <span className="brand">On a date</span>
          <h1 className="h1">{pending ? <>Almost <i>booked</i>.</> : <>No date <i>right now</i>.</>}</h1>
          <span className="sub">{pending ? `Agree with ${pending.partner.name} on who pays in the chat. Once it’s booked, your date shows up here.` : 'Book a core plan from Set a date and it shows up here. Quests unlock when you both start the date.'}</span>
        </div>
        <div className="body">
          {pending && (
            <div className="card bold" style={{ position: 'relative', padding: '22px 16px 16px', display: 'flex', flexDirection: 'column', gap: 12, marginTop: 6 }}>
              <span className="sticker">NEXT STEP</span>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Avatar person={pending.partner} size={44} />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: 16, fontWeight: 800 }}>{pending.core.venue}</span>
                  <span className="sub" style={{ fontSize: 12 }}>{pending.when} · with {pending.partner.name}</span>
                </div>
              </div>
              <Link href={`/chat/${pending.plan.id}`} className="btn primary" style={{ flex: 'none' }}><Icon name="bolt" color="#fff" />Treat or split · book it</Link>
              <Link href={`/plan/${pending.plan.id}`} className="btn ghost" style={{ flex: 'none' }}>See the plan</Link>
            </div>
          )}
          {!pending && <Link href="/home" className="btn primary" style={{ flex: 'none' }}>Set a date</Link>}
          {lastEnded && <Link href={`/rate/${lastEnded.id}`} className="btn ghost" style={{ flex: 'none' }}>After Date check-in</Link>}
          {lastEnded && <Link href={`/journal/${lastEnded.id}`} className="btn ghost" style={{ flex: 'none' }}>See your last night, in quests</Link>}
        </div>
      </div>
      <TabBar />
    </>
  );

  const { plan, core, partner } = v;
  const qs = questState(plan, msgs, user.id, v.partnerId);

  const start = async () => {
    await updatePlan(plan.id, { status: 'live', started_at: new Date().toISOString() });
    await sendMessage(plan.id, { sender: 'system', kind: 'system', body: 'Date started · quests unlocked' });
    load();
  };

  const closeOk = closeUnlocked({ plans, planId: plan.id, partnerId: v.partnerId, profile, partner });
  const myPick = pick ?? qs.level.mine;

  const startSidequest = async () => {
    if (!myPick) return;
    if (myPick !== qs.level.mine) await sendMessage(plan.id, { sender: user.id, kind: 'level', body: myPick });
    await sendMessage(plan.id, { sender: user.id, kind: 'sq_start', body: plan.sidequest });
    load();
  };

  const changeLevel = async id => {
    setChanging(false);
    if (id === qs.level.mine) return;
    await sendMessage(plan.id, { sender: user.id, kind: 'level', body: id });
    load();
  };

  // ---------- booked, not started ----------
  if (plan.status === 'booked') return (
    <>
      <div className="screen">
        <DemoBanner />
        <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <span className="brand">On a date</span>
          <h1 className="h1">You and {partner.name}, <i>{v.when}</i></h1>
          <span className="sub">When you meet, tap Start.{v.sq && plan.sidequest_paid ? ` Your ${v.sq.name.toLowerCase()} quests unlock when you get there.` : ''}</span>
        </div>
        <div className="body">
          <div className="card bold" style={{ position: 'relative', padding: '22px 16px 16px', display: 'flex', flexDirection: 'column', gap: 12, marginTop: 6 }}>
            <span className="sticker">TONIGHT'S QUEST</span>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <Avatar person={partner} size={44} />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: 16, fontWeight: 800 }}>{core.venue}</span>
                <span className="sub" style={{ fontSize: 12 }}>{v.when}–{v.endTime}</span>
              </div>
            </div>
            {v.sq && plan.sidequest_paid ? (
              <>
                <span className="label" style={{ marginTop: 4 }}>Sidequest · {v.sq.name}</span>
                {qs.quests.map((q, i) => (
                  <div key={q.id} style={{ display: 'flex', gap: 10, alignItems: 'center', opacity: 0.6 }}>
                    <span className="tile" style={{ width: 28, height: 28, background: '#D3EBFF' }}><Icon name="lock" size={13} /></span>
                    <span style={{ fontSize: 13 }}><b>Quest {i + 1}</b> · {q.title}</span>
                  </div>
                ))}
                <span className="sub" style={{ fontSize: 12 }}>🎁 Finish all {qs.quests.length} → {v.sq.reward.toLowerCase()}</span>
              </>
            ) : (
              <Link href={`/plan/${plan.id}`} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: 10, borderRadius: 8, background: '#FFF1D9' }}>
                <span className="tile" style={{ width: 30, height: 30, background: '#FFEB99' }}><Icon name="plus" size={14} /></span>
                <span style={{ flex: 1, fontSize: 13 }}><b>No sidequest yet.</b> Add one to get quest games and a reward.</span>
              </Link>
            )}
            <button className="btn primary" style={{ flex: 'none' }} onClick={start}><Icon name="bolt" color="#fff" />We met · start the date</button>
          </div>
        </div>
      </div>
      <TabBar />
    </>
  );

  // ---------- live ----------
  const startedAt = plan.started_at ? new Date(plan.started_at).getTime() : now;
  const left = Math.round(core.mins - (now - startedAt) / 60000);
  const undone = qs.quests.filter(q => !qs.done.has(q.id));
  const shown = undone.length ? undone[peek % undone.length] : null;
  const shownNo = shown ? qs.quests.indexOf(shown) + 1 : 0;
  const addons = addonsFor(core, profile.area, 4, { start: plan.start, day: plan.day });
  const chosen = v.sq ? [v.sq] : [];
  const clock = new Date(now).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  return (
    <>
      <div className="screen" style={{ position: 'relative' }}>
        <DemoBanner />
        <div style={{ position: 'relative' }}>
          <MapCanvas area={profile.area} height={300} showChrome={false} region={core.region}
            route={[core, ...chosen]}
            markers={[{ ...core, core: true }, ...addons.map(a => ({ x: a.x, y: a.y, on: chosen.includes(a) }))]} />
          <div style={{ position: 'absolute', top: 52, left: 16, right: 16, display: 'flex', justifyContent: 'space-between' }}>
            <span className="float" style={{ position: 'static', background: '#B8282A', color: '#FFFDF7', border: 'none', fontWeight: 800 }}>
              <span style={{ width: 8, height: 8, borderRadius: 4, background: '#FF8FB0' }} />LIVE · {clock}
            </span>
            <span className="float" style={{ position: 'static', fontWeight: 800 }}>★ {qs.stamps} stamp{qs.stamps === 1 ? '' : 's'}</span>
          </div>
        </div>

        <div className="card" style={{ margin: '-26px 0 0', borderRadius: '26px 26px 0 0', padding: '14px 16px 18px', display: 'flex', flexDirection: 'column', gap: 12, flex: 1, position: 'relative' }}>
          <span style={{ alignSelf: 'center', width: 40, height: 4, borderRadius: 2, background: '#F0DFC4' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="sub" style={{ fontSize: 12 }}>Core · {core.venue}</span>
              <span style={{ fontSize: 18, fontWeight: 800 }}>{left > 0 ? `${left} min left` : 'Core done · stay if it clicks'}</span>
            </div>
            <button className="btn ghost sm" style={{ flex: 'none', padding: '0 14px', border: '1.5px solid #E23B2A' }} onClick={() => router.push(`/rate/${plan.id}`)}>End date</button>
          </div>

          {!(v.sq && plan.sidequest_paid) ? (!addons[0] ? null :
            <Link href={`/plan/${plan.id}`} style={{ position: 'relative', borderRadius: 6, border: '1.5px solid #E23B2A', background: '#FFEB99', padding: '22px 14px 14px', display: 'flex', flexDirection: 'column', gap: 8, marginTop: 6 }}>
              <span className="sticker" style={{ background: '#FFFDF7' }}>GOING WELL? ADD A SIDEQUEST</span>
              <span style={{ fontSize: 16, fontWeight: 800 }}>{addons[0]?.name}</span>
              <span className="sub" style={{ fontSize: 12, color: '#6B4740' }}>{addons[0]?.walkText} · quest games free for a limited time · 🎁 {addons[0]?.reward.toLowerCase()}</span>
            </Link>
          ) : !qs.started ? (
            <div style={{ position: 'relative', borderRadius: 6, border: '1.5px solid #E23B2A', background: '#D3EBFF', padding: '22px 14px 14px', display: 'flex', flexDirection: 'column', gap: 10, marginTop: 6 }}>
              <span className="sticker" style={{ background: '#FFFDF7' }}>SIDEQUEST · QUESTS READY</span>
              <span style={{ fontSize: 16, fontWeight: 800 }}>{v.sq.name}</span>
              <span className="sub" style={{ fontSize: 12, color: '#6B4740' }}>{qs.quests.length} quest games inside · finish all → 🎁 {v.sq.reward.toLowerCase()}</span>
              <LevelPicker value={myPick} onPick={setPick} closeOk={closeOk} partnerName={partner.name} />
              <button className="btn dark sm" style={{ flex: 'none', height: 44 }} onClick={startSidequest} disabled={!myPick}><Icon name="pin" color="#fff" size={14} />{myPick ? 'We’re here · start sidequest' : 'Pick a level to start'}</button>
            </div>
          ) : shown ? (
            <div className="rise" key={shown.id} style={{ position: 'relative', borderRadius: 6, border: '1.5px solid #E23B2A', background: '#FFEB99', padding: '22px 14px 14px', display: 'flex', flexDirection: 'column', gap: 12, marginTop: 6 }}>
              <span className="sticker" style={{ background: '#FFFDF7' }}>QUEST {shownNo} OF {qs.quests.length} · {KIND_LABEL[shown.kind]}</span>
              <span style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.25 }}>{shown.prompt}</span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <Link href={`/quest/${plan.id}?q=${shown.id}`} className="btn dark sm" style={{ height: 44 }}><Icon name="star" color="#fff" size={14} />Play · +1 stamp</Link>
                <button className="btn ghost sm" style={{ height: 44 }} onClick={() => setPeek(p => p + 1)} disabled={undone.length < 2}>Another one</button>
              </div>
            </div>
          ) : qs.rewardUnlocked ? (
            <div className="ticket rise" style={{ gridTemplateColumns: '1fr 96px', background: '#FFD23F', marginTop: 6 }}>
              <span className="sticker" style={{ left: 12 }}>REWARD UNLOCKED · ★ {qs.stamps}</span>
              <div style={{ padding: '20px 14px 14px', display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ fontSize: 15, fontWeight: 800 }}>🎁 {v.sq.reward}</span>
                <span className="sub" style={{ fontSize: 12 }}>Show this code at {v.sq.name}</span>
              </div>
              <div className="stub"><b style={{ fontSize: 15 }}>{rewardCode(plan.id)}</b></div>
            </div>
          ) : (
            <div style={{ borderRadius: 6, background: '#FFF1D9', padding: 16, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 15, fontWeight: 800 }}>Quest pack done · ★ {qs.stamps}</span>
              <span className="sub" style={{ fontSize: 12 }}>You skipped some, so the reward stayed locked this time.</span>
            </div>
          )}

          {v.sq && plan.sidequest_paid && qs.started && !qs.rewardUnlocked && shown && (
            <span className="sub" style={{ fontSize: 12, textAlign: 'center' }}>
              {qs.toReward} more stamp{qs.toReward === 1 ? '' : 's'} unlock{qs.toReward === 1 ? 's' : ''} 🎁 {v.sq.reward.toLowerCase()}
            </span>
          )}

          {v.sq && plan.sidequest_paid && qs.started && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '10px 12px', borderRadius: 6, background: '#FFFDF7', border: '1px dashed #E8D2AE' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ flex: 1, fontSize: 12 }}>
                  <b>Tonight’s games: {levelName(qs.level.level)}</b>
                  {qs.level.waiting ? ` · Easy until ${partner.name} picks` : ' · the lower of your two picks'}
                </span>
                <button className="pill" style={{ background: '#FFF1D9' }} onClick={() => setChanging(c => !c)}>{changing ? 'Close' : 'Change'}</button>
              </div>
              {changing && <LevelPicker value={qs.level.mine} onPick={changeLevel} closeOk={closeOk} partnerName={partner.name} />}
            </div>
          )}

          {[core, v.sq].filter(it => it && qs.bonuses[it.id]?.[user.id]).map(it => (
            <div key={it.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 6, background: '#FFFBEA', border: '1px dashed #E0C36A' }}>
              <span style={{ fontSize: 20 }}>🍪</span>
              <span style={{ flex: 1, fontSize: 12, fontWeight: 700 }}>Free cookie for your {it.short ?? it.name} tickets — show the team</span>
              <span className="tag" style={{ background: '#FFFDF7' }}>{cookieCode(plan.id, it.id, user.id)}</span>
            </div>
          ))}

          <Link href={`/plan/${plan.id}`} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, borderRadius: 6, background: '#FFF1D9' }}>
            <span className="tile" style={{ background: '#FFD9E3' }}><Icon name="pin" size={15} /></span>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 14, fontWeight: 800 }}>{addons.length} sidequests nearby · quests free</span>
              <span className="sub" style={{ fontSize: 12 }}>{addons[0] ? `${addons[0].name} · ${addons[0].walkText}` : 'If it’s going well'}</span>
            </div>
            <span className="pill" style={{ background: '#E23B2A', color: '#FFFDF7' }}>See all</span>
          </Link>
        </div>
      </div>
      <TabBar />
    </>
  );
}
