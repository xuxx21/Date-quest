'use client';
import { useState } from 'react';
import { cancelPlan, CANCELLABLE } from '@/lib/db';

const REASONS = ['Something came up', 'I’d like to reschedule', 'I’d rather not go'];

// "Cancel this date" link + a confirm sheet. Only shown before the date starts.
export default function CancelDate({ plan, me, partnerName, onDone, style }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  if (!plan || !CANCELLABLE.includes(plan.status)) return null;

  const confirm = async () => {
    setBusy(true); setErr('');
    try {
      await cancelPlan(plan.id, me, reason);
      setOpen(false);
      onDone?.(reason);
    } catch (e) {
      setErr(e.message || 'Could not cancel. Try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button onClick={() => setOpen(true)} style={{ alignSelf: 'center', fontSize: 12, fontWeight: 700, color: '#8A665C', textDecoration: 'underline', padding: '4px 8px', ...style }}>
        Cancel this date
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Cancel date" onClick={() => !busy && setOpen(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(58,31,28,.45)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
          <div onClick={e => e.stopPropagation()} className="card bold"
            style={{ width: '100%', maxWidth: 460, borderRadius: '14px 14px 0 0', padding: '20px 18px 30px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span style={{ fontSize: 18, fontWeight: 800 }}>Cancel your date with {partnerName}?</span>
            <span className="sub">{partnerName} will see a note in your chat. This can’t be undone, but you can always plan a new date.</span>
            {plan.status === 'booked' && (
              <span className="sub" style={{ fontSize: 12 }}>Already bought tickets or booked a table? Sort out refunds with the venue directly.</span>
            )}
            <span style={{ fontSize: 13, fontWeight: 700, marginTop: 4 }}>Want to say why? <span className="sub" style={{ fontSize: 12, fontWeight: 500 }}>Optional</span></span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {REASONS.map(r => (
                <button key={r} className={'chip' + (reason === r ? ' on' : '')} onClick={() => setReason(reason === r ? null : r)}>{r}</button>
              ))}
            </div>
            {err && <span role="alert" style={{ fontSize: 13, color: '#E23B2A' }}>{err}</span>}
            <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
              <button className="btn ghost sm" onClick={() => setOpen(false)} disabled={busy}>Keep the date</button>
              <button className="btn dark sm" onClick={confirm} disabled={busy}>{busy ? 'Cancelling…' : 'Cancel date'}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
