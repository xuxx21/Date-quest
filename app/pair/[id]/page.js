'use client';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getProfile, createPlan, sendMessage } from '@/lib/db';
import { findBestFit } from '@/lib/match';
import { Avatar, useMe, DemoBanner } from '@/components/ui';

// Invite link: /pair/<inviter's user id>. The person who opens it is paired directly with the inviter
// (no random matching) — for testing with friends or couples who already know each other.
export default function Pair() {
  const { id } = useParams();
  const router = useRouter();
  const { loading, user, profile } = useMe();
  const [state, setState] = useState({ status: 'loading' });

  useEffect(() => {
    if (!user) return;
    (async () => {
      if (id === user.id) return setState({ status: 'self' });
      const inviter = await getProfile(id);
      if (!inviter?.interests?.length || !inviter?.days?.length) return setState({ status: 'missing' });
      const r = findBestFit({ ...profile, id: user.id }, [{ ...inviter, x: inviter.x ?? 180, y: inviter.y ?? 130 }]);
      if (!r.match) return setState({ status: 'nofit', inviter });
      const m = r.match;
      const plan = await createPlan({ user_a: user.id, user_b: id, core_id: m.coreId, day: m.day, start: m.start, percent: m.percent });
      await sendMessage(plan.id, { sender: 'system', kind: 'system', body: `${user.name} joined from ${inviter.name}’s invite` });
      router.replace(`/plan/${plan.id}`);
    })();
  }, [user]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading || state.status === 'loading') return (
    <div className="screen" style={{ justifyContent: 'center', alignItems: 'center', gap: 12, padding: 32, textAlign: 'center' }}>
      <DemoBanner />
      <h1 className="h1" style={{ fontSize: 30 }}>Planning with <i>your person</i>…</h1>
    </div>
  );

  const msg = {
    self: ['This is your own invite link.', 'Send it to the person you want to plan with.'],
    missing: ['They haven’t finished setting up yet.', 'Ask them to finish their interests and free time, then open this link again.'],
    nofit: ['No shared window yet.', 'Your free days or hours don’t overlap, or nothing fits your area. Edit Where & when and try the link again.'],
  }[state.status];

  return (
    <div className="screen" style={{ justifyContent: 'center', alignItems: 'center', gap: 14, padding: 32, textAlign: 'center' }}>
      <DemoBanner />
      {state.inviter && <Avatar person={state.inviter} size={64} />}
      <h1 className="h1" style={{ fontSize: 28 }}>{msg[0]}</h1>
      <span className="sub">{msg[1]}</span>
      {state.status === 'nofit' && <button className="btn primary" style={{ flex: 'none', width: '100%' }} onClick={() => router.push('/onboarding/when')}>Edit where &amp; when</button>}
      <button className="btn ghost" style={{ flex: 'none', width: '100%' }} onClick={() => router.push('/home')}>Go home</button>
    </div>
  );
}
