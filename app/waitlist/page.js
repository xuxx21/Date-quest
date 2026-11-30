'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getAccess, redeemInvite, joinWaitlist } from '@/lib/db';
import { fmtHour } from '@/lib/match';
import { summarizeInterests, dayLabel } from '@/lib/plan';
import { regionOf } from '@/data/catalog';
import { Icon, Avatar, useMe, DemoBanner } from '@/components/ui';

// Where new sign-ups wait until the team turns matching on (after Dec 8).
// Pilot testers skip this with an invite code.
const OPENS = 'after Dec 8';
const WINDOW = 'Dec 20 – Jan 24';

export default function Waitlist() {
  const router = useRouter();
  const { loading, user, profile } = useMe({ gate: false });
  const [code, setCode] = useState('');
  const [status, setStatus] = useState(null); // null | 'checking' | 'bad'
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!user) return;
    getAccess(user.id).then(a => { if (a.open || a.pilot) router.replace('/home'); });
    joinWaitlist({ user_id: user.id, email: user.email, name: user.name, region: profile?.region || 'brooklyn', source: sessionStorage.getItem('dq:src') || undefined }).catch(() => {});
  }, [user]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) return <div className="screen" />;

  const redeem = async () => {
    setStatus('checking');
    try { if (await redeemInvite(code)) return router.replace('/home'); } catch { /* falls through */ }
    setStatus('bad');
  };
  const share = async () => {
    const url = `${window.location.origin}/?src=friend`;
    try {
      if (navigator.share) await navigator.share({ title: 'Date Quest — winter break dates in NYC', url });
      else { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    } catch { /* closed */ }
  };
  const days = profile.days.map(dayLabel);
  const region = regionOf(profile.region);

  return (
    <div className="screen" style={{ background: 'radial-gradient(120% 50% at 10% 0%, #FFE1DC 0%, transparent 60%), radial-gradient(90% 40% at 100% 30%, #E9E1FF 0%, transparent 60%), #F5F5F7' }}>
      <DemoBanner />
      <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="topbar">
          <span className="brand">Date Quest</span>
          <Link href="/me" aria-label="Me"><Avatar person={user} size={36} /></Link>
        </div>
        <span className="tag" style={{ alignSelf: 'flex-start', background: '#FFE1DC', transform: 'rotate(-2deg)' }}>🎄 WINTER BREAK IN NYC · {WINDOW.toUpperCase()}</span>
        <h1 className="h1">You’re on the list, <i>{user.name}</i>.</h1>
        <span className="sub" style={{ fontSize: 14 }}>
          Matching isn’t open in your area yet. We’re collecting sign-ups first, then opening {OPENS} for dates during winter break.
        </span>
      </div>

      <div className="body" style={{ gap: 12, paddingBottom: 24 }}>
        <div className="card bold" style={{ position: 'relative', padding: '20px 16px 16px', display: 'flex', flexDirection: 'column', gap: 10, marginTop: 6 }}>
          <span className="sticker">WE’LL EMAIL YOU</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="tile" style={{ background: '#DCEEFF' }}><Icon name="send" size={15} /></span>
            <span style={{ fontSize: 14, fontWeight: 700, wordBreak: 'break-all' }}>{user.email}</span>
          </span>
          <span className="sub" style={{ fontSize: 12 }}>When matching opens, you’ll get one email with your first match. Nothing else.</span>
        </div>

        <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span className="label">Your date vibe</span>
          <span style={{ fontSize: 13 }}>{region.holiday ? '🎄 ' : ''}{region.short}</span>
          <span style={{ fontSize: 13 }}>{days.join(' · ')} · {fmtHour(profile.start)}–{fmtHour(profile.end)}</span>
          <span style={{ fontSize: 13 }}>{summarizeInterests(profile.interests)}</span>
          <Link href="/onboarding/when" className="btn ghost sm" style={{ flex: 'none' }}>Edit</Link>
        </div>

        <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 800 }}>Have an invite code?</span>
          <span className="sub" style={{ fontSize: 12 }}>Pilot testers can try everything now.</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <input value={code} onChange={e => { setCode(e.target.value.toUpperCase()); setStatus(null); }} onKeyDown={e => e.key === 'Enter' && code && redeem()}
              placeholder="XMAS-XXXX" autoCapitalize="characters"
              style={{ flex: 1, height: 44, borderRadius: 14, border: `1.5px solid ${status === 'bad' ? '#E2483D' : '#24203A'}`, padding: '0 14px', fontSize: 15, fontWeight: 700, letterSpacing: '.04em', outline: 'none', background: '#fff' }} />
            <button className="btn dark sm" style={{ flex: 'none', height: 44, padding: '0 16px' }} disabled={!code || status === 'checking'} onClick={redeem}>
              {status === 'checking' ? '…' : 'Unlock'}
            </button>
          </div>
          {status === 'bad' && <span style={{ fontSize: 12, fontWeight: 700, color: '#E2483D' }}>That code isn’t valid or has been used up.</span>}
        </div>

        <button onClick={share} className="card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left' }}>
          <span className="tile" style={{ background: '#FFEFA8' }}><Icon name="heart" size={15} /></span>
          <span style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 14, fontWeight: 800 }}>{copied ? 'Link copied ✓' : 'Bring a friend'}</span>
            <span className="sub" style={{ fontSize: 12 }}>The more people near you sign up, the better your first match.</span>
          </span>
        </button>
      </div>
    </div>
  );
}
