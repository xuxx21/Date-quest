'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { listMyPlans, listRemovedDates, removeDateChat } from '@/lib/db';
import { loadPlanView } from '@/lib/plan';
import { Avatar, DemoBanner, TabBar, useMe } from '@/components/ui';

export default function AfterADate() {
  const { user } = useMe();
  const [dates, setDates] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    let active = true;
    (async () => {
      const [plans, removed] = await Promise.all([listMyPlans(user.id), listRemovedDates(user.id)]);
      const completed = plans.filter(plan => plan.status === 'ended' && !removed.includes(plan.id));
      completed.sort((a, b) => new Date(b.ended_at ?? b.created_at) - new Date(a.ended_at ?? a.created_at));
      const views = await Promise.all(completed.map(plan => loadPlanView(plan, user.id)));
      if (active) setDates(views);
    })().catch(() => { if (active) setError('Could not load your conversations. Refresh to retry.'); });
    return () => { active = false; };
  }, [user]);

  async function remove(planId) {
    setSaving(true);
    setError('');
    try {
      await removeDateChat(planId, user.id);
      setDates(current => current.filter(date => date.plan.id !== planId));
      setConfirm(null);
    } catch {
      setError('Could not remove this conversation. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return <>
    <main className="screen">
      <DemoBanner />
      <header className="pad" style={{ display: 'grid', gap: 8 }}>
        <span className="brand">Date Quest</span>
        <h1 className="h1">After <i>a date</i>.</h1>
        <span className="sub">Continue a conversation with someone you met.</span>
      </header>
      <div className="body" style={{ gap: 12 }}>
        {error && <p role="alert">{error}</p>}
        {!dates && !error && <p role="status">Loading your conversations…</p>}
        {dates?.length === 0 && <div className="card" style={{ padding: 16, display: 'grid', gap: 10 }}>
          <strong>No conversations here yet.</strong>
          <span className="sub">When you finish a date, their conversation will appear here.</span>
          <Link href="/on-a-date" className="btn ghost">Go to On a date</Link>
        </div>}
        {dates?.map(({ plan, partner, core }) => <article className="card" key={plan.id} style={{ padding: 14, display: 'grid', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {partner && <Avatar person={partner} size={42} />}
            <div><strong>{partner?.name ?? 'Date partner'}</strong><div className="sub">{core.venue}</div></div>
          </div>
          {confirm === plan.id ? <>
            <p className="sub">This hides the conversation from your list and ends messaging for both people.</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn ghost sm" disabled={saving} onClick={() => setConfirm(null)}>Cancel</button>
              <button type="button" className="btn primary sm" disabled={saving} onClick={() => remove(plan.id)}>{saving ? 'Removing…' : 'Confirm remove'}</button>
            </div>
          </> : <div className="after-date-actions">
            <Link href={`/chat/${plan.id}`} className="btn primary sm">Chat</Link>
            <Link href={`/match?fromDate=${encodeURIComponent(plan.id)}`} className="btn ghost sm" aria-label="Plan another date">Plan again</Link>
            <Link href={`/journal/${plan.id}`} className="btn ghost sm">Journal</Link>
            <button type="button" className="btn ghost sm" onClick={() => setConfirm(plan.id)} aria-label={`Remove conversation with ${partner?.name ?? 'date partner'}`}>Remove</button>
          </div>}
        </article>)}
      </div>
    </main>
    <TabBar />
  </>;
}
