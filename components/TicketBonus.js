'use client';
import { useState } from 'react';
import { sendMessage } from '@/lib/db';
import { cookieCode } from '@/lib/quest';
import { Icon } from './ui';

// For events with an official ticket page: link out, and once they say they bought, show a free-cookie code.
// The cookie is handed out by the Date Quest team; there is no venue partnership.
export default function TicketBonus({ item, planId, userId, claimed, onChange }) {
  const [opened, setOpened] = useState(false);
  if (!item?.ticketUrl) return null;
  const url = (() => { try { const u = new URL(item.ticketUrl); u.searchParams.set('utm_source', 'datequest'); return u.toString(); } catch { return item.ticketUrl; } })();

  const open = async () => {
    setOpened(true);
    window.open(url, '_blank', 'noopener');
    await sendMessage(planId, { sender: userId, kind: 'ticket_click', body: item.id });
  };
  const claim = async () => {
    await sendMessage(planId, { sender: userId, kind: 'bonus', body: JSON.stringify({ item: item.id }) });
    onChange?.();
  };

  if (claimed) return (
    <div className="rise" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 18, background: 'linear-gradient(135deg, #FFEFA8, #FFE1DC)', border: '1.5px solid #24203A' }}>
      <span style={{ fontSize: 26 }}>🍪</span>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontSize: 14, fontWeight: 800 }}>Free cookie unlocked</span>
        <span className="sub" style={{ fontSize: 11 }}>Show this code to the Date Quest team at your date</span>
      </div>
      <span className="tag" style={{ background: '#fff', fontSize: 12 }}>{cookieCode(planId, item.id, userId)}</span>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '12px 14px', borderRadius: 18, background: '#FFFBEA', border: '1px dashed #E0C36A' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 22 }}>🍪</span>
        <span style={{ flex: 1, fontSize: 13, fontWeight: 700, lineHeight: 1.3 }}>Buy tickets on the official site through Date Quest → get a free cookie from us</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: opened ? '1fr 1fr' : '1fr', gap: 8 }}>
        <button className="btn dark sm" onClick={open}>Get tickets <Icon name="send" color="#fff" size={13} /></button>
        {opened && <button className="btn ghost sm" onClick={claim}>I bought tickets</button>}
      </div>
    </div>
  );
}
