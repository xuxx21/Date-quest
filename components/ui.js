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
  return (
    <span style={{ flex: 'none', width: size, height: size, borderRadius: size / 2, background: look.bg, overflow: 'hidden', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
        {!look.short && <path d="M24 60 C20 32 33 16 50 16 C67 16 80 32 76 60 C75 72 70 78 63 78 L37 78 C30 78 25 72 24 60Z" fill={look.hair} />}
        <rect x="44" y="66" width="12" height="18" fill="#FFF4EC" />
        <path d="M24 104 C24 88 35 82 50 82 C65 82 76 88 76 104Z" fill="#FFFFFF" stroke="#3A1F1C" strokeWidth="3" />
        <ellipse cx="50" cy="50" rx="19" ry="22" fill="#FFF4EC" stroke="#3A1F1C" strokeWidth="3" />
        <path d={look.short ? 'M31 44 C31 30 42 26 50 27 C60 26 69 31 69 44 C64 38 57 36 50 37 C44 36 37 38 31 44Z' : 'M31 46 C32 33 41 27 50 28 C59 27 68 33 69 46 C63 41 57 37 50 39 C46 37 38 41 31 46Z'} fill={look.hair} />
        <path d="M40 53 q3.5 -3.5 7 0 M53 53 q3.5 -3.5 7 0 M45 62 q5 5 10 0" stroke="#3A1F1C" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="39" cy="60" r="3.5" fill="#FF8FB0" opacity="0.45" /><circle cx="61" cy="60" r="3.5" fill="#FF8FB0" opacity="0.45" />
      </svg>
    </span>
  );
}

// ---------- tab bar ----------
const TABS = [
  { href: '/home', label: 'Set a date', icon: 'heart' },
  { href: '/on-a-date', label: 'On a date', icon: 'pin' },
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
      if (needProfile && !profile?.days?.length) return router.replace(profile?.interests?.length ? '/onboarding/when' : '/onboarding/interests');
      const access = await getAccess(user.id);
      if (needProfile && gate && !access.open && !access.pilot) return router.replace('/waitlist');
      setState({ loading: false, user, profile, access });
    })();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return state;
}
