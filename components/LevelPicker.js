'use client';
import { LEVELS } from '@/data/levels';
import { Icon } from '@/components/ui';
import { DEMO } from '@/lib/db';

// Close opens on a second date with the same person, or for a linked couple (couple / friend mode).
// Demo mode (no Supabase keys) opens it too, so Close can be shown in a demo.
export function closeUnlocked({ plans, planId, partnerId, profile, partner }) {
  if (DEMO) return true;
  const couple = (profile?.partnerId && profile.partnerId === partnerId) || (partner?.partnerId && partner.partnerId === profile?.id);
  const metBefore = (plans || []).some(p => p.id !== planId && p.status === 'ended' && [p.user_a, p.user_b].includes(partnerId));
  return !!(couple || metBefore);
}

// Secret level pick for tonight's quest games. Neither person sees the other's pick.
export default function LevelPicker({ value, onPick, closeOk, partnerName }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span style={{ fontSize: 14, fontWeight: 800 }}>How warm should tonight’s games be?</span>
      <span className="sub" style={{ fontSize: 12, display: 'flex', gap: 6, alignItems: 'center' }}>
        <Icon name="lock" size={11} />Pick in secret. You’ll play the lower of your two picks, and {partnerName ?? 'your date'} never sees yours.
      </span>
      {LEVELS.map(l => {
        const locked = l.id === 'close' && !closeOk;
        const on = value === l.id;
        return (
          <button key={l.id} type="button" disabled={locked} onClick={() => onPick(l.id)} aria-pressed={on}
            style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 2, padding: '10px 12px', borderRadius: 8, font: 'inherit', cursor: locked ? 'default' : 'pointer',
              background: on ? '#FFD9E3' : '#FFFDF7', border: on ? '1.5px solid #E23B2A' : '1.5px solid #F0DFC4', opacity: locked ? 0.55 : 1, color: '#3A1F1C' }}>
            <span style={{ fontSize: 15, fontWeight: 800 }}>{on ? '✓ ' : ''}{l.name}</span>
            <span style={{ fontSize: 12, color: '#6B4740' }}>{locked ? 'Opens on a second date together, or when you come as a couple' : l.line}</span>
          </button>
        );
      })}
    </div>
  );
}
