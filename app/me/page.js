'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signOut, DEMO } from '@/lib/db';
import { summarizeInterests } from '@/lib/plan';
import { INTEREST_GROUPS } from '@/data/catalog';
import { TabBar, Avatar, Icon, useMe, DemoBanner } from '@/components/ui';

const LABEL = Object.fromEntries(INTEREST_GROUPS.flatMap(g => g.items.map(i => [i.id, i.label])));
const PAY = { treat: "I'll treat", split: 'Split it', either: "Either's fine" };

export default function Me() {
  const router = useRouter();
  const { loading, user, profile } = useMe();
  if (loading) return <><div className="screen" /><TabBar /></>;
  return (
    <>
      <div className="screen">
        <DemoBanner />
        <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center', textAlign: 'center' }}>
          <Avatar person={user} size={84} />
          <h1 className="h1" style={{ fontSize: 32 }}>{user.name}</h1>
          <span className="sub">{summarizeInterests(profile.interests)}</span>
        </div>
        <div className="body" style={{ paddingBottom: 18 }}>
          <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 800 }}>What I'd actually do</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{profile.interests.map(i => <span key={i} className="pill">{LABEL[i]}</span>)}</div>
            <Link href="/onboarding/interests" className="btn ghost sm" style={{ flex: 'none' }}>Edit interests</Link>
          </div>
          <div className="card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="tile" style={{ background: '#E9E1FF' }}><Icon name="lock" size={15} /></span>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 14, fontWeight: 800 }}>Pay style · private</span>
              <span className="sub" style={{ fontSize: 12 }}>{PAY[profile.pay]} — never shown on your profile</span>
            </div>
            <Link href="/onboarding/when" className="pill">Edit</Link>
          </div>
          <div className="card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 10, opacity: .6 }}>
            <span className="tile" style={{ background: '#FFEFA8' }}><Icon name="star" size={15} /></span>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 14, fontWeight: 800 }}>Date journal</span>
              <span className="sub" style={{ fontSize: 12 }}>Your quests and photos land here after each date</span>
            </div>
          </div>
          <button className="btn ghost" style={{ flex: 'none' }} onClick={async () => { await signOut(); router.replace('/login'); }}>
            {DEMO ? 'Reset demo' : 'Sign out'}
          </button>
        </div>
      </div>
      <TabBar />
    </>
  );
}
