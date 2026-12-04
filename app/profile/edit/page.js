'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { saveProfile } from '@/lib/db';
import { GENDERS, SEEKING_OPTIONS } from '@/data/catalog';
import { Avatar, Back, Icon, useMe, DemoBanner } from '@/components/ui';

const BIO_MAX = 160;
const field = { height: 46, padding: '0 14px', borderRadius: 10, border: '1.5px solid #F0DFC4', background: '#FFFDF7', fontSize: 15, width: '100%', outline: 'none' };

export default function EditProfile() {
  const router = useRouter();
  const { loading, user, profile } = useMe({ gate: false });
  const [f, setF] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (!profile) return;
    const seek = SEEKING_OPTIONS.find(o => o.value.length === profile.seeking?.length && o.value.every(v => profile.seeking.includes(v)));
    setF({
      name: profile.name || user.name || '',
      age: profile.age ?? '',
      home: profile.home || '',
      bio: profile.bio || '',
      gender: profile.gender,
      seeking: seek?.id ?? null,
    });
  }, [profile]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading || !f) return <div className="screen" />;
  const set = (k, v) => setF(x => ({ ...x, [k]: v }));
  const age = f.age === '' ? null : Number(f.age);
  const ageBad = age !== null && (!Number.isInteger(age) || age < 18 || age > 99);
  const ok = f.name.trim() && !ageBad && f.gender && f.seeking;

  const save = async () => {
    setBusy(true); setErr('');
    try {
      await saveProfile({
        id: user.id,
        name: f.name.trim(),
        age,
        home: f.home.trim() || null,
        bio: f.bio.trim() || null,
        gender: f.gender,
        seeking: SEEKING_OPTIONS.find(o => o.id === f.seeking).value,
      });
      router.replace(`/profile/${encodeURIComponent(user.id)}`);
    } catch (e) {
      setErr('Could not save. Try again.');
      setBusy(false);
    }
  };

  return (
    <>
      <div className="screen">
        <DemoBanner />
        <div className="pad" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="topbar"><Back /></div>
          <h1 className="h1">Edit your <i>profile</i></h1>
          <span className="sub">This is what your match sees. Pay style and who you want to meet stay private.</span>
        </div>

        <div className="body" style={{ paddingBottom: 16 }}>
          <div className="card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
            <Avatar person={{ ...profile, name: f.name || '?', avatar: profile.avatar || user.avatar }} size={56} />
            <span className="sub" style={{ fontSize: 12 }}>Your photo comes from your Google account.</span>
          </div>

          <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Label text="Name">
              <input style={field} value={f.name} maxLength={30} onChange={e => set('name', e.target.value)} />
            </Label>
            <div style={{ display: 'flex', gap: 10 }}>
              <Label text="Age" style={{ width: 90, flex: 'none' }}>
                <input style={{ ...field, borderColor: ageBad ? '#E23B2A' : '#F0DFC4' }} inputMode="numeric" value={f.age}
                  onChange={e => set('age', e.target.value.replace(/\D/g, '').slice(0, 2))} placeholder="18+" />
              </Label>
              <Label text="Neighborhood" style={{ flex: 1 }}>
                <input style={field} value={f.home} maxLength={30} onChange={e => set('home', e.target.value)} placeholder="e.g. Greenpoint" />
              </Label>
            </div>
            {ageBad && <span style={{ fontSize: 12, color: '#E23B2A', marginTop: -6 }}>Date Quest is for people 18 and over.</span>}
            <Label text={<>About me <span className="sub" style={{ fontSize: 11, fontWeight: 500 }}>{f.bio.length}/{BIO_MAX}</span></>}>
              <textarea style={{ ...field, height: 92, padding: 12, resize: 'none', lineHeight: 1.4, font: 'inherit' }} value={f.bio} maxLength={BIO_MAX}
                onChange={e => set('bio', e.target.value)} placeholder="One or two lines. What would make a first date fun for you?" />
            </Label>
          </div>

          <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Choice label="I am a" options={GENDERS} value={f.gender} onPick={v => set('gender', v)} />
            <div style={{ borderTop: '1px solid #F0DFC4' }} />
            <Choice label={<>Match me with <span className="sub" style={{ fontSize: 11, fontWeight: 500 }}>· private</span></>} options={SEEKING_OPTIONS} value={f.seeking} onPick={v => set('seeking', v)} />
          </div>
          {err && <span style={{ fontSize: 13, color: '#E23B2A', textAlign: 'center' }}>{err}</span>}
        </div>
      </div>
      <div className="bottom">
        <button className="btn primary" disabled={!ok || busy} onClick={save}>{busy ? 'Saving…' : 'Save profile'}</button>
      </div>
    </>
  );
}

function Label({ text, children, style }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      <span style={{ fontSize: 13, fontWeight: 700 }}>{text}</span>
      {children}
    </label>
  );
}

function Choice({ label, options, value, onPick }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span style={{ fontSize: 13, fontWeight: 700 }}>{label}</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {options.map(o => (
          <button key={o.id} className={'chip' + (value === o.id ? ' on' : '')} onClick={() => onPick(o.id)}>
            {value === o.id && <Icon name="check" size={12} width={2.4} />}{o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
