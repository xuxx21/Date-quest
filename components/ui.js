'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { DEMO, getUser, getProfile, getAccess } from '@/lib/db';

// ---------- icons (stroke icons from the mockup) ----------
const P = {
  back: 'M15 18l-6-6 6-6',
  close: 'M6 6l12 12 M18 6L6 18',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z',
  pin: 'M12 21s-6-6-6-11a6 6 0 0112 0c0 5-6 11-6 11z M12 10h.01',
  clock: 'M12 9v4l2.5 2 M12 5a8 8 0 100 16 8 8 0 000-16z',
  target: 'M12 4a8 8 0 100 16 8 8 0 000-16z M12 10a2 2 0 100 4 2 2 0 000-4z',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8z M5 20c1-4 4-6 7-6s6 2 7 6',
  pen: 'M4 20l4-1L19 8a2.1 2.1 0 00-3-3L5 16z',
  lock: 'M7 11V8a5 5 0 0110 0v3 M5 11h14v9H5z',
  gift: 'M4 11h16v9H4z M3 7h18v4H3z M12 7v13 M12 7c-2-4-6-3-5 0 M12 7c2-4 6-3 5 0',
  split: 'M12 4v6 M12 10l-5 8 M12 10l5 8',
  check: 'M5 12l5 5 9-10',
  send: 'M5 12h14 M13 6l6 6-6 6',
  bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
  chat: 'M5 5h14v10H9l-4 4z',
  plus: 'M12 5v14 M5 12h14',
  star: 'M12 4l2.4 5 5.6.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.6-.8z',
  google: '',
};
export function Icon({ name, size = 16, color = 'currentColor', width = 1.8 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={width}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[name]} /></svg>
  );
}

// ---------- avatars ----------
const LOOKS = {
  maya: { hair: '#3A1F1C', bg: '#FFD9E3' }, jordan: { hair: '#7A4B2A', bg: '#D3F0C6' }, priya: { hair: '#2A1513', bg: '#D3EBFF' },
  theo: { hair: '#C98A3B', bg: '#D3EBFF', short: true }, sofia: { hair: '#5B3A29', bg: '#FFEB99' }, ben: { hair: '#3A2C22', bg: '#D3EBFF', short: true },
  luna: { hair: '#E23B2A', bg: '#D3EBFF' }, sam: { hair: '#3A1F1C', bg: '#D3F0C6', short: true },
  nina: { hair: '#8B5A3C', bg: '#FFEB99' }, kai: { hair: '#2A1513', bg: '#D3EBFF', short: true }, rosa: { hair: '#4A2A1E', bg: '#FFD9E3' },
  eli: { hair: '#6B4A2E', bg: '#D3EBFF', short: true }, june: { hair: '#3A1F1C', bg: '#D3F0C6' }, marco: { hair: '#2A1513', bg: '#FFD9E3', short: true },
};
export function Avatar({ person, size = 56 }) {
  if (!person) return null;
  if (person.avatar && person.avatar.startsWith('http'))
    return <img src={person.avatar} alt="" width={size} height={size} style={{ borderRadius: size / 2, objectFit: 'cover', border: '2px solid #fff', flex: 'none' }} referrerPolicy="no-referrer" />;
  const look = LOOKS[person.avatar];
  if (!look)
    return <span style={{ flex: 'none', width: size, height: size, borderRadius: size / 2, background: '#FFE98F', border: '2px solid #fff', fontSize: size * 0.42, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{(person.name || '?')[0]}</span>;
  // Storybook-style portrait: brown ink outlines, soft fills, knit sweater, rosy cheeks.
  const INK = '#4A2E2A', SKIN = '#FFEBDD';
  const sweaters = { '#FFD9E3': '#FF8FB0', '#D3F0C6': '#8FD07A', '#D3EBFF': '#8EC5F0', '#FFEB99': '#FFC93C' };
  const sw = sweaters[look.bg] || '#FFB8CB';
  return (
    <span style={{ flex: 'none', width: size, height: size, borderRadius: size / 2, background: look.bg, overflow: 'hidden', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', boxShadow: `inset 0 0 0 ${Math.max(1, size / 40)}px ${INK}33` }}>
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
        <g strokeLinecap="round" strokeLinejoin="round">
          {!look.short && <path d="M25 60 C20 32 33 15 50 15 C67 15 80 32 75 60 C74 72 69 79 62 79 L38 79 C31 79 26 72 25 60Z" fill={look.hair} stroke={INK} strokeWidth="2.4" />}
          <path d="M44 66 h12 v18 h-12 Z" fill={SKIN} stroke={INK} strokeWidth="2.4" />
          <path d="M20 106 C20 89 33 81 50 81 C67 81 80 89 80 106Z" fill={sw} stroke={INK} strokeWidth="2.6" />
          <path d="M40 82 C43 88 57 88 60 82" fill="none" stroke={INK} strokeWidth="2" />
          {[30, 42, 54, 66].map(x => <path key={x} d={`M${x} 95 l3 -3 l3 3`} fill="none" stroke="#FFFDF7" strokeWidth="2" />)}
          <ellipse cx="50" cy="50" rx="19" ry="21.5" fill={SKIN} stroke={INK} strokeWidth="2.6" />
          <path d={look.short ? 'M30 45 C29 30 41 25 50 26 C61 25 71 31 70 45 C65 38 58 35 50 37 C43 35 35 38 30 45Z' : 'M30 47 C31 33 40 26 50 27 C60 26 69 33 70 47 C64 41 58 36 50 38 C45 36 37 40 30 47Z'} fill={look.hair} stroke={INK} strokeWidth="2.4" />
          <path d="M40 53 q3.5 -3.5 7 0 M53 53 q3.5 -3.5 7 0" stroke={INK} strokeWidth="2.6" fill="none" />
          <path d="M45 61 q5 5 10 0" stroke={INK} strokeWidth="2.4" fill="none" />
          <circle cx="38.5" cy="60" r="4" fill="#FF8FB0" opacity="0.6" /><circle cx="61.5" cy="60" r="4" fill="#FF8FB0" opacity="0.6" />
          <path d="M84 12 C84.6 18 85.4 18.8 91 19.5 C85.4 20.2 84.6 21 84 27 C83.4 21 82.6 20.2 77 19.5 C82.6 18.8 83.4 18 84 12 Z" fill="#FFD23F" stroke={INK} strokeWidth="1.4" />
        </g>
      </svg>
    </span>
  );
}

// ---------- tab bar ----------
const TABS = [
  { href: '/home', label: 'Set a date', icon: 'heart' },
  { href: '/on-a-date', label: 'On a date', icon: 'pin' },
  { href: '/after-a-date', label: 'After a date', icon: 'chat' },
  { href: '/me', label: 'Me', icon: 'user' },
];
export function TabBar() {
  const path = usePathname();
  return (
    <nav className="tabbar">
      {TABS.map(t => (
        <Link key={t.href} href={t.href} className={path.startsWith(t.href) ? 'on' : ''}>
          <Icon name={t.icon} size={20} />{t.label}
        </Link>
      ))}
    </nav>
  );
}

export function DemoBanner() {
  return DEMO ? <span className="demo-banner">DEMO MODE</span> : null;
}

export function Back({ href }) {
  const router = useRouter();
  return <button className="iconbtn" aria-label="Back" onClick={() => (href ? router.push(href) : router.back())}><Icon name="back" /></button>;
}

export function Steps({ n, of }) {
  return <span className="steps">{Array.from({ length: of }, (_, i) => <span key={i} className={i < n ? 'on' : ''} />)}</span>;
}

// Loads the signed-in user + profile; sends them to login / onboarding if needed.
// gate: send people to the waitlist until matching opens (unless they're in the pilot).
export function useMe({ needProfile = true, gate = true } = {}) {
  const router = useRouter();
  const [state, setState] = useState({ loading: true, user: null, profile: null });
  useEffect(() => {
    (async () => {
      const user = await getUser();
      const inv = window.location.pathname.match(/^\/pair\/([^/]+)/);
      if (inv) sessionStorage.setItem('dq:invite', inv[1]);
      if (!user) return router.replace('/login');
      const profile = await getProfile(user.id);
      if (needProfile && (!profile?.gender || !profile?.seeking?.length || !profile?.interests?.length)) return router.replace('/onboarding/interests');
      if (needProfile && !profile?.days?.length) return router.replace('/onboarding/when');
      const access = await getAccess(user.id);
      if (needProfile && gate && !access.open && !access.pilot) return router.replace('/waitlist');
      setState({ loading: false, user, profile, access });
    })();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return state;
}
