'use client';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getProfile, saveProfile, joinPartnerPilot } from '@/lib/db';
import { Avatar, useMe, DemoBanner } from '@/components/ui';

// Invite link: /pair/<inviter's user id>. Opening it links the two accounts (couple / friend mode).
// After that, either person can plan unlimited dates together from Home, no random matching.
export default function Pair() {
  const { id } = useParams();
  const router = useRouter();
  const { loading, user, profile } = useMe({ gate: false });
  const [state, setState] = useState({ status: 'loading' });

  useEffect(() => {
    if (!user) return;
    (async () => {
      if (id === user.id) return setState({ status: 'self' });
      const inviter = await getProfile(id);
      if (!inviter?.interests?.length || !inviter?.days?.length) return setState({ status: 'missing' });
      // Link the two accounts (works whether or not this person was already signed up), then plan the first date.
      await saveProfile({ id: user.id, partnerId: id });
      await joinPartnerPilot(id).catch(() => {});
      router.replace(`/match?with=${id}`);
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
  }[state.status];

  return (
    <div className="screen" style={{ justifyContent: 'center', alignItems: 'center', gap: 14, padding: 32, textAlign: 'center' }}>
      <DemoBanner />
      {state.inviter && <Avatar person={state.inviter} size={64} />}
      <h1 className="h1" style={{ fontSize: 28 }}>{msg[0]}</h1>
      <span className="sub">{msg[1]}</span>
      <button className="btn ghost" style={{ flex: 'none', width: '100%' }} onClick={() => router.push('/home')}>Go home</button>
    </div>
  );
}
