'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getUser, getProfile } from '@/lib/db';

// Entry: decide where to send the user.
export default function Index() {
  const router = useRouter();
  useEffect(() => {
    (async () => {
      const src = new URLSearchParams(window.location.search).get('src');
      if (src) sessionStorage.setItem('dq:src', src);
      const user = await getUser();
      if (!user) return router.replace('/login');
      const p = await getProfile(user.id);
      const invite = sessionStorage.getItem('dq:invite');
      if (invite && p?.days?.length) { sessionStorage.removeItem('dq:invite'); return router.replace(`/pair/${invite}`); }
      router.replace(!p?.interests?.length || !p?.gender || !p?.seeking?.length ? '/onboarding/interests' : !p?.days?.length ? '/onboarding/when' : '/home');
    })();
  }, [router]);
  return <div className="screen" />;
}
