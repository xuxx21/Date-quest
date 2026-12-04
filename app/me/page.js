'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { signOut, DEMO, listMyPlans, listMessages, getPartner, saveProfile } from '@/lib/db';
import { loadPlanView } from '@/lib/plan';
import { questState } from '@/lib/quest';
import { summarizeInterests } from '@/lib/plan';
import { INTEREST_GROUPS } from '@/data/catalog';
import { TabBar, Avatar, Icon, useMe, DemoBanner } from '@/components/ui';

const LABEL = Object.fromEntries(INTEREST_GROUPS.flatMap(g => g.items.map(i => [i.id, i.label])));
const PAY = { treat: "I'll treat", split: 'Split it', either: "Either's fine" };

export default function Me() {
  const router = useRouter();
  const { loading, user, profile } = useMe({ gate: false });
  const [nights, setNights] = useState([]);
  useEffect(() => {
    if (!user) return;
    (async () => {
      const ended = (await listMyPlans(user.id)).filter(p => p.status === 'ended');
      setNights(await Promise.all(ended.map(async p => {
        const v = await loadPlanView(p, user.id);
        return { v, qs: questState(p, await listMessages(p.id), user.id, v.partnerId) };
      })));
    })();
  }, [user]);
  if (loading) return <><div className="screen" /><TabBar /></>;
  return (
    <>
      <div className="screen">
        <DemoBanner />
        <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center', textAlign: 'center' }}>
          <Avatar person={{ ...user, name: profile.name || user.name, avatar: profile.avatar || user.avatar }} size={84} />
          <h1 className="h1" style={{ fontSize: 32 }}>{profile.name || user.name}{profile.age ? `, ${profile.age}` : ''}</h1>
          <span className="sub">{profile.bio ? `“${profile.bio}”` : summarizeInterests(profile.interests)}</span>
          <div style={{ display: 'flex', gap: 8, width: '100%' }}>
            <Link href={`/profile/${encodeURIComponent(user.id)}`} className="btn ghost sm">View my profile</Link>
            <Link href="/profile/edit" className="btn dark sm">Edit profile</Link>
          </div>
        </div>
        <div className="body" style={{ paddingBottom: 18 }}>
          <InviteCard userId={user.id} profile={profile} />
          <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 800 }}>What I'd actually do</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{profile.interests.map(i => <span key={i} className="pill">{LABEL[i]}</span>)}</div>
            <Link href="/onboarding/interests" className="btn ghost sm" style={{ flex: 'none' }}>Edit interests</Link>
          </div>
          <div className="card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="tile" style={{ background: '#D3EBFF' }}><Icon name="lock" size={15} /></span>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 14, fontWeight: 800 }}>Pay style · private</span>
              <span className="sub" style={{ fontSize: 12 }}>{PAY[profile.pay]} — never shown on your profile</span>
            </div>
            <Link href="/onboarding/when" className="pill">Edit</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {[[nights.length, 'dates'], [nights.reduce((n, x) => n + x.qs.stamps, 0) + ' ★', 'stamps'], [nights.filter(x => x.qs.rewardUnlocked).length, 'rewards']].map(([n, l]) => (
              <div key={l} className="card" style={{ padding: 12, borderRadius: 6, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: 20, fontWeight: 800 }}>{n}</span><span className="sub" style={{ fontSize: 11 }}>{l}</span>
              </div>
            ))}
          </div>
          <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 800 }}>Date journal <span className="sub" style={{ fontSize: 11, fontWeight: 500 }}>· only you can see this</span></span>
            {nights.length === 0 && <span className="sub" style={{ fontSize: 12 }}>Your quests and rewards land here after each date.</span>}
            {nights.map(({ v, qs }) => (
              <Link key={v.plan.id} href={`/journal/${v.plan.id}`} style={{ display: 'flex', gap: 10, alignItems: 'center', paddingTop: 8, borderTop: '1px solid #F0DFC4' }}>
                <Avatar person={v.partner} size={36} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: 14, fontWeight: 800 }}>{v.partner.name} · {v.when}</span>
                  <span className="sub" style={{ fontSize: 12 }}>{v.core.short.replace(/^an? /, '')}{v.sq ? ' → ' + v.sq.name.toLowerCase() : ''}</span>
                </div>
                {qs.stamps > 0 && <span className="tag" style={{ background: '#FFD23F', fontSize: 10 }}>{qs.stamps} ★</span>}
                {qs.rewardUnlocked && <span className="tag" style={{ background: '#D3F0C6', fontSize: 10 }}>🎁</span>}
              </Link>
            ))}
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

// "Plan with someone you know": share a link that pairs the other person directly with you.
function InviteCard({ userId, profile }) {
  const [copied, setCopied] = useState(false);
  const [partner, setPartner] = useState(undefined);
  useEffect(() => { getPartner({ ...profile, id: userId }).then(setPartner); }, [userId, profile]);
  const unlink = async () => { await saveProfile({ id: userId, partnerId: 'none' }); setPartner(null); };
  const link = typeof window !== 'undefined' ? `${window.location.origin}/pair/${userId}` : '';
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: 'Plan a Date Quest with me', url: link });
      else { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    } catch { /* user closed the share sheet */ }
  };
  return (
    <div className="card bold" style={{ position: 'relative', padding: '20px 14px 14px', display: 'flex', flexDirection: 'column', gap: 8, marginTop: 6 }}>
      <span className="sticker" style={{ background: '#D3EBFF' }}>PLAN WITH SOMEONE YOU KNOW</span>
      {partner ? (
        <>
          <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Avatar person={partner} size={32} />
            <span style={{ flex: 1, fontSize: 14, fontWeight: 800 }}>Linked with {partner.name}</span>
            <button className="pill" style={{ background: '#FFF1D9' }} onClick={unlink}>Unlink</button>
          </span>
          <span className="sub" style={{ fontSize: 12 }}>Plan as many dates as you like from Set a date. Each one picks a new plan.</span>
        </>
      ) : (
        <>
          <span style={{ fontSize: 14, fontWeight: 800 }}>Skip matching — link your person</span>
          <span className="sub" style={{ fontSize: 12 }}>Send them this link. Whether they’re new or already signed up, opening it links your accounts.</span>
          <button className="btn dark sm" style={{ flex: 'none' }} onClick={share}>{copied ? 'Link copied ✓' : 'Share invite link'}</button>
        </>
      )}
    </div>
  );
}
