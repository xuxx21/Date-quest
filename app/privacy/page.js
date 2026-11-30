import Link from 'next/link';

export const metadata = { title: 'Privacy · Date Quest' };

// Needed by Google sign-in to publish the app. Keep it short and true.
export default function Privacy() {
  return (
    <div className="screen" style={{ padding: '54px 22px 40px', gap: 14 }}>
      <Link href="/" className="brand">Date Quest</Link>
      <h1 className="h1" style={{ fontSize: 34 }}>Privacy</h1>
      <p className="sub" style={{ fontSize: 14, lineHeight: 1.55 }}>
        Date Quest is a student prototype built for the Product Studio course at Cornell Tech. It is not a commercial service.
      </p>
      <p className="sub" style={{ fontSize: 14, lineHeight: 1.55 }}>
        <b>What we collect.</b> When you sign in with Google we receive your name, email address and profile photo. In the app you choose interests, the days and hours you are free, an area on a map and a pay preference. Plans and chat messages you create are stored so both people in a plan can see them.
      </p>
      <p className="sub" style={{ fontSize: 14, lineHeight: 1.55 }}>
        <b>How it is used.</b> Only to match you with other people in the prototype and show your plans. Your pay preference is never shown to other users. Nothing is sold or shared with advertisers. No real payments are taken.
      </p>
      <p className="sub" style={{ fontSize: 14, lineHeight: 1.55 }}>
        <b>Where it is stored.</b> In a Supabase database. Data is deleted when the course project ends, or sooner if you ask.
      </p>
      <p className="sub" style={{ fontSize: 14, lineHeight: 1.55 }}>
        <b>Contact.</b> ceciliaxu02@gmail.com
      </p>
    </div>
  );
}
