'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getUser, getProfile } from '@/lib/db';

// Entry: decide where to send the user.
export default function Index() {
  const router = useRouter();
  useEffect(() => {
    (async () => {
      const user = await getUser();
      if (!user) return router.replace('/login');
      const p = await getProfile(user.id);
      const invite = sessionStorage.getItem('dq:invite');
      if (invite && p?.days?.length) { sessionStorage.removeItem('dq:invite'); return router.replace(`/pair/${invite}`); }
      router.replace(!p?.interests?.length ? '/onboarding/interests' : !p?.days?.length ? '/onboarding/when' : '/home');
    })();
  }, [router]);
  return <div className="screen" />;
}
