'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { getPlan, updatePlan, subscribePlan, isSeed } from '@/lib/db';
import { addonsFor, fmtTime } from '@/lib/match';
import { loadPlanView } from '@/lib/plan';
import MapCanvas from '@/components/MapCanvas';
import { Icon, Avatar, Back, useMe, DemoBanner } from '@/components/ui';

export default function Plan() {
  const { id } = useParams();
  const { loading, user, profile } = useMe();
  const [v, setV] = useState(null);

  const refresh = useCallback(async () => {
    const p = await getPlan(id);
    if (p && user) setV(await loadPlanView(p, user.id));
  }, [id, user]);

  useEffect(() => { if (user) { refresh(); return subscribePlan(id, refresh); } }, [user, id, refresh]);

  // A pre-made match "plans with you": after a moment they add a stop they'd like.
  useEffect(() => {
    if (!v || !isSeed(v.partnerId) || v.theirAddons.length || v.plan.status === 'booked') return;
    const pick = addonsFor(v.core, profile.area).find(a => a.tags.some(t => v.partner.interests.includes(t))) ?? addonsFor(v.core, profile.area)[1];
    if (!pick) return;
    const t = setTimeout(async () => { await updatePlan(id, { [v.iAmA ? 'addons_b' : 'addons_a']: [pick.id] }); refresh(); }, 2500);
    return () => clearTimeout(t);
  }, [v?.plan?.id, v?.theirAddons?.length]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading || !v) return <div className="screen" />;
  const { core, partner, plan } = v;
  const addons = addonsFor(core, profile.area);
  const chosen = addons.filter(a => v.myAddons.includes(a.id) || v.theirAddons.includes(a.id));

  const toggle = async a => {
    const mine = v.myAddons.includes(a.id) ? v.myAddons.filter(x => x !== a.id) : [...v.myAddons, a.id];
    setV({ ...v, myAddons: mine });
    await updatePlan(id, { [v.myKey]: mine });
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
            <MapCanvas area={profile.area} height={130}
              route={[core, ...chosen]}
              markers={[{ ...core, core: true }, ...addons.map(a => ({ x: a.x, y: a.y, on: chosen.includes(a) }))]} />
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
            <div className="stub"><b>${core.price}</b><span className="label" style={{ color: '#24203A', fontSize: 10 }}>Admit 2</span></div>
          </div>
          <span className="sub" style={{ fontSize: 12, lineHeight: 1.4 }}>{core.blurb}</span>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '2px 0' }}>
            <span style={{ flex: 1, borderTop: '1px dashed #C9C5D6' }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: '#6F6A80' }}>If it's going well · optional</span>
            <span style={{ flex: 1, borderTop: '1px dashed #C9C5D6' }} />
          </div>

          <div className="card" style={{ padding: '4px 14px' }}>
            {addons.map((a, i) => {
              const mine = v.myAddons.includes(a.id), theirs = v.theirAddons.includes(a.id);
              return (
                <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderTop: i ? '1px solid #ECEAF2' : 'none' }}>
                  <span className="tile" style={{ background: a.tile }}><Icon name="star" size={15} /></span>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 14, fontWeight: 800 }}>{a.name}</span>
                      <span className="tag" style={{ height: 20, fontSize: 9.5, background: a.perk === 'FREE' ? '#DDF5E6' : '#FFC93C' }}>{a.perk.toUpperCase()}</span>
                    </span>
                    <span className="sub" style={{ fontSize: 12 }}>{a.until} · {a.walk} min walk · {a.price}</span>
                    {theirs && <span className="rise" style={{ fontSize: 11, fontWeight: 800, color: '#6B4DE0' }}>♥ {partner.name} added this</span>}
                  </div>
                  <button onClick={() => toggle(a)} style={{ height: 34, padding: '0 12px', borderRadius: 999, fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 4, background: mine ? '#24203A' : '#fff', color: mine ? '#fff' : '#24203A', border: mine ? 'none' : '1px solid #ECEAF2' }}>
                    {mine ? <><Icon name="check" size={12} width={2.4} />Added</> : <><Icon name="plus" size={12} width={2.4} />Add</>}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="bottom">
        <Link href={`/chat/${id}`} className="btn primary"><Icon name="bolt" color="#fff" />Chat with {partner.name} · book core</Link>
      </div>
    </>
  );
}
