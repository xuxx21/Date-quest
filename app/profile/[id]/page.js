'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getProfile } from '@/lib/db';
import { INTEREST_GROUPS, GENDERS, DAYS } from '@/data/catalog';
import { Avatar, Back, Icon, useMe, DemoBanner } from '@/components/ui';

const GENDER_LABEL = Object.fromEntries(GENDERS.map(g => [g.id, g.label]));

// Anyone's profile. What other people see: photo, name, age, neighborhood, about, interests, free days.
// Pay style and who you want to match with stay private.
export default function Profile() {
  const id = decodeURIComponent(useParams().id);
  const { loading, user, profile: mine } = useMe({ gate: false });
  const [p, setP] = useState(undefined);

  useEffect(() => {
    if (!user) return;
    if (id === user.id) setP({ ...mine, avatar: mine.avatar || user.avatar, name: mine.name || user.name });
    else getProfile(id).then(x => setP(x ?? null));
  }, [user, id, mine]);

  if (loading || p === undefined) return <div className="screen" />;
  if (p === null) return (
    <div className="screen" style={{ justifyContent: 'center', alignItems: 'center', padding: 32, gap: 14, textAlign: 'center' }}>
      <h1 className="h1" style={{ fontSize: 30 }}>Profile <i>not found</i></h1>
      <Back />
    </div>
  );

  const isMe = id === user.id;
  const mineSet = new Set(isMe ? [] : mine?.interests || []);
  const groups = INTEREST_GROUPS
    .map(g => ({ ...g, items: g.items.filter(it => p.interests?.includes(it.id)) }))
    .filter(g => g.items.length);
  const facts = [p.age, p.home, GENDER_LABEL[p.gender]].filter(Boolean);
  const days = DAYS.filter(d => p.days?.includes(d.id)).map(d => d.label);

  return (
    <>
      <div className="screen">
        <DemoBanner />
        <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="topbar">
            <Back />
            {isMe && <Link href="/profile/edit" className="pill" style={{ background: '#FFEB99' }}>Edit profile</Link>}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, textAlign: 'center' }}>
            <Avatar person={p} size={104} />
            <h1 className="h1" style={{ fontSize: 34 }}>{p.name}</h1>
            {facts.length > 0 && <span className="sub" style={{ fontSize: 14 }}>{facts.join(' · ')}</span>}
            {isMe && <span className="tag" style={{ background: '#D3EBFF' }}>THIS IS HOW OTHERS SEE YOU</span>}
          </div>
        </div>

        <div className="body" style={{ paddingBottom: 24 }}>
          <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={{ fontSize: 14, fontWeight: 800 }}>About {isMe ? 'me' : p.name}</span>
            {p.bio
              ? <span style={{ fontSize: 14, color: '#6B4740', lineHeight: 1.45 }}>“{p.bio}”</span>
              : <span className="sub">{isMe ? 'Add a line about yourself so your match knows who to look for.' : 'No bio yet.'}</span>}
            {isMe && !p.bio && <Link href="/profile/edit" className="btn ghost sm" style={{ flex: 'none' }}>Write my bio</Link>}
          </div>

          {groups.length > 0 && (
            <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontSize: 14, fontWeight: 800 }}>What {isMe ? "I'd" : `${p.name}'d`} actually do</span>
              {!isMe && mineSet.size > 0 && <span className="sub" style={{ fontSize: 12 }}>Pink ones you both picked.</span>}
              {groups.map(g => (
                <div key={g.id} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <span style={{ width: 64, flex: 'none', fontSize: 12, fontWeight: 700, paddingTop: 5 }}>{g.label}</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {g.items.map(it => (
                      <span key={it.id} className="pill" style={mineSet.has(it.id) ? { background: '#FFD9E3', color: '#B8282A' } : undefined}>
                        {mineSet.has(it.id) && '♥ '}{it.label}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {days.length > 0 && (
            <div className="card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="tile" style={{ background: '#D3F0C6' }}><Icon name="clock" size={15} /></span>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: 14, fontWeight: 800 }}>Usually free</span>
                <span className="sub" style={{ fontSize: 12 }}>{days.join(', ')}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
