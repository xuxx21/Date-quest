'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { signInWithGoogle, DEMO } from '@/lib/db';
import { DemoBanner } from '@/components/ui';

function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.2l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z" />
      <path fill="#FBBC05" d="M10.6 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.3.8-4.7l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.8l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.2 0-11.5-4.1-13.4-9.8l-7.9 6.1C6.6 42.6 14.6 48 24 48z" />
    </svg>
  );
}

export default function Login() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const go = async () => {
    setBusy(true);
    const r = await signInWithGoogle();
    if (r?.demo) router.replace('/onboarding/interests');
  };
  return (
    <div className="screen" style={{ background: 'radial-gradient(120% 60% at 20% 10%, #FFE1DC 0%, transparent 60%), radial-gradient(90% 50% at 90% 40%, #E9E1FF 0%, transparent 60%), radial-gradient(80% 40% at 30% 80%, #FFEFA8 0%, transparent 60%), #F5F5F7' }}>
      <DemoBanner />
      <div className="pad" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18 }}>
        <svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true" className="rise">
          <rect width="84" height="84" rx="22" fill="#fff" stroke="#ECEAF2" />
          <path d="M22 58 C30 40 46 52 54 34 C58 26 62 24 64 22" stroke="#24203A" strokeWidth="2.4" strokeDasharray="1 6" strokeLinecap="round" fill="none" />
          <path d="M22 62s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0129 52c0 5.6-7 10-7 10z" fill="#FF7A68" />
          <text x="64" y="27" textAnchor="middle" fontSize="16" fill="#FFC93C" stroke="#24203A" strokeWidth=".8">★</text>
        </svg>
        <h1 className="h1 rise" style={{ fontSize: 48, animationDelay: '.05s' }}>The best person,<br /><i>the best plan</i>.</h1>
        <p className="sub rise" style={{ fontSize: 15, margin: 0, animationDelay: '.1s' }}>
          NYC has too many options. Tell us what you'd actually do and when you're free — we find who and where fits you best.
        </p>
      </div>
      <div className="bottom" style={{ flexDirection: 'column', background: 'none' }}>
        <button className="btn ghost" style={{ flex: 'none', border: '1.5px solid #24203A' }} onClick={go} disabled={busy}>
          <GoogleG />{busy ? 'Opening Google…' : 'Continue with Google'}
        </button>
        <span className="sub" style={{ textAlign: 'center', fontSize: 11 }}>
          {DEMO ? 'Demo mode: signs in as “Alex”. Add Supabase keys for real Google login.' : 'We only use your name and photo. Your pay style stays private.'}
        </span>
      </div>
    </div>
  );
}
