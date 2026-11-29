'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { INTEREST_GROUPS } from '@/data/catalog';
import { saveProfile } from '@/lib/db';
import { Icon, Steps, useMe, DemoBanner, Avatar } from '@/components/ui';

const GROUP_ICON = { food: 'gift', music: 'target', art: 'star', drinks: 'bolt', games: 'split', shows: 'heart', active: 'user', wander: 'pin' };
const MIN = 3, MAX = 10;

export default function Interests() {
  const router = useRouter();
  const { loading, user, profile } = useMe({ needProfile: false });
  const [picked, setPicked] = useState([]);
  useEffect(() => { if (profile?.interests) setPicked(profile.interests); }, [profile]);
  if (loading) return <div className="screen" />;

  const toggle = id => setPicked(p => p.includes(id) ? p.filter(x => x !== id) : p.length >= MAX ? p : [...p, id]);
  const next = async () => {
    await saveProfile({ id: user.id, name: user.name, avatar: user.avatar, interests: picked });
    router.push('/onboarding/when');
  };

  return (
    <>
      <div className="screen">
        <DemoBanner />
        <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="topbar">
            <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Avatar person={user} size={36} />
              <span style={{ fontSize: 14, fontWeight: 700 }}>Hi {user.name} 👋</span>
            </span>
            <Steps n={1} of={3} />
          </div>
          <h1 className="h1">What would you <i>actually</i> do?</h1>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="sub">Pick 3–10. The more you pick, the better we match.</span>
            <span className="tag" style={{ background: '#FFC93C' }}>{picked.length} OF {MAX}</span>
          </div>
        </div>
        <div className="body" style={{ paddingBottom: 16 }}>
          <div className="card" style={{ padding: '6px 14px' }}>
            {INTEREST_GROUPS.map((g, gi) => (
              <div key={g.id} style={{ display: 'flex', gap: 12, padding: '12px 0', borderTop: gi ? '1px solid #ECEAF2' : 'none' }}>
                <div style={{ width: 52, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <span className="tile" style={{ background: g.tile }}><Icon name={GROUP_ICON[g.id]} size={15} /></span>
                  <span style={{ fontSize: 11, fontWeight: 700 }}>{g.label}</span>
                </div>
                <div style={{ flex: 1, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {g.items.map(it => {
                    const on = picked.includes(it.id);
                    return (
                      <button key={it.id} className={'chip' + (on ? ' on' : '')} onClick={() => toggle(it.id)}>
                        {on && <Icon name="check" size={12} width={2.4} />}{it.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bottom">
        <button className="btn primary" disabled={picked.length < MIN} onClick={next}>Next: where &amp; when</button>
      </div>
    </>
  );
}
