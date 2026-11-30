'use client';
import { useRef, useState } from 'react';
import { NEIGHBORHOODS } from '@/data/catalog';

const CITY_LABELS = [
  { name: 'BRONX', x: 230, y: 62 }, { name: 'MANHATTAN', x: 70, y: 118 }, { name: 'QUEENS', x: 270, y: 120 }, { name: 'BROOKLYN', x: 210, y: 214 },
];
const MIDTOWN_LABELS = [
  { name: 'CENTRAL PARK', x: 150, y: 46 }, { name: 'ROCKEFELLER CTR', x: 150, y: 138 },
  { name: 'BRYANT PARK', x: 120, y: 184 }, { name: 'GRAND CENTRAL', x: 238, y: 192 }, { name: 'HERALD SQ', x: 96, y: 216 },
];
import { Icon } from './ui';

// Stylized map of Greenpoint + Williamsburg. Coordinates match data/catalog.js.
// If `onChange` is given, the user can draw their range with a finger or mouse.
const VB = { x: 0, y: 28, w: 358, h: 206 };

function toPath(pts) {
  if (!pts?.length) return '';
  return 'M' + pts.map(p => p.join(' ')).join(' L') + ' Z';
}

// Light smoothing + thinning so a scribble becomes a clean blob
function simplify(pts) {
  const out = [];
  for (const p of pts) { const l = out[out.length - 1]; if (!l || Math.hypot(p[0] - l[0], p[1] - l[1]) > 9) out.push(p); }
  return out.map((p, i) => {
    const a = out[(i - 1 + out.length) % out.length], c = out[(i + 1) % out.length];
    return [Math.round((a[0] + p[0] * 2 + c[0]) / 4), Math.round((a[1] + p[1] * 2 + c[1]) / 4)];
  });
}

export default function MapCanvas({ area, onChange, markers = [], route, height = 206, showChrome = true, region = 'brooklyn' }) {
  const midtown = region === 'midtown';
  const city = region === 'citywide';
  const svg = useRef(null);
  const [draft, setDraft] = useState(null);
  const drawing = useRef(false);

  const toSvg = e => {
    const r = svg.current.getBoundingClientRect();
    return [Math.round(VB.x + ((e.clientX - r.left) / r.width) * VB.w), Math.round(VB.y + ((e.clientY - r.top) / r.height) * VB.h)];
  };
  const handlers = onChange ? {
    onPointerDown: e => { drawing.current = true; e.currentTarget.setPointerCapture(e.pointerId); setDraft([toSvg(e)]); },
    onPointerMove: e => { if (drawing.current) setDraft(d => [...d, toSvg(e)]); },
    onPointerUp: () => {
      drawing.current = false;
      if (draft && draft.length > 8) onChange(simplify(draft));
      setDraft(null);
    },
  } : {};

  const shown = draft ?? area;
  const mi2 = area?.length > 2 ? (Math.abs(area.reduce((s, p, i) => { const q = area[(i + 1) % area.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2) / 15000).toFixed(1) : '—';

  return (
    <div className="map" style={{ height }}>
      <svg ref={svg} viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} preserveAspectRatio="xMidYMid slice"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', cursor: onChange ? 'crosshair' : 'default' }} {...handlers}>
        {city ? (
          <>
            <rect x="-10" y="0" width="380" height="260" fill="#CFE6F8" />
            <path d="M150 28 L330 28 L330 78 L200 82 L170 74 Z" fill="#F5EAD2" />
            <path d="M152 72 L176 76 L140 168 L122 160 Z" fill="#F5EAD2" />
            <path d="M200 86 L350 84 L350 172 L230 176 L190 150 Z" fill="#F5EAD2" />
            <path d="M120 170 L190 160 L240 180 L300 176 L320 240 L110 240 Z" fill="#F5EAD2" />
            <path d="M130 238 L160 170 M180 166 L300 236" stroke="#FFFFFF" strokeWidth="4" />
          </>
        ) : midtown ? (
          <>
            <rect x="70" y="0" width="236" height="70" rx="6" fill="#DFF2D8" />
            <path d="M80 28 L80 240 M120 28 L120 240 M165 28 L165 240 M225 28 L225 240 M262 28 L262 240 M300 70 L300 240" stroke="#FFFFFF" strokeWidth="6" />
            <path d="M40 74 L340 74 M40 122 L340 122 M40 168 L340 168 M40 210 L340 210" stroke="#FFFFFF" strokeWidth="7" />
            <path d="M150 74 L118 240" stroke="#FFFFFF" strokeWidth="5" />
            <circle cx="212" cy="52" r="9" fill="#CFE6F8" />
          </>
        ) : (
          <>
            <path d="M-10 40 C40 70 30 170 60 280 L-10 280Z" fill="#CFE6F8" />
            <path d="M150 -10 L140 280 M230 -10 L250 280 M60 110 L360 96 M70 190 L360 180" stroke="#FFFFFF" strokeWidth="7" />
          </>
        )}
        {shown?.length > 1 && (
          <path d={draft ? 'M' + draft.map(p => p.join(' ')).join(' L') : toPath(shown)} fill={draft ? 'none' : 'rgba(255,122,104,0.16)'}
            stroke="#D93A2B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="7 5" />
        )}
        {route?.length > 1 && (
          <path d={'M' + route.map(p => `${p.x} ${p.y}`).join(' L')} stroke="#3B1F1B" strokeWidth="1.8" strokeDasharray="1 6" strokeLinecap="round" fill="none" style={{ animation: 'dash 2s linear infinite' }} />
        )}
        {markers.map((m, i) => (
          <g key={i}>
            <circle cx={m.x} cy={m.y} r={m.core ? 12 : 7} fill={m.core ? '#DCEEFB' : m.on ? '#FFD45C' : '#FFFFFF'} stroke="#3B1F1B" strokeWidth="1.6" />
            {m.core && <text x={m.x} y={m.y + 4.5} textAnchor="middle" fontSize="12" fontWeight="800" fill="#3B1F1B">★</text>}
          </g>
        ))}
      </svg>
      {(city ? CITY_LABELS : midtown ? MIDTOWN_LABELS : NEIGHBORHOODS).map(n => <span key={n.name} className="lbl" style={{ left: n.x, top: n.y - VB.y, fontSize: midtown || city ? 9.5 : 11 }}>{n.name}</span>)}
      {!midtown && !city && <span className="lbl" style={{ right: 22, top: 26, color: '#A08878', fontWeight: 700 }}>BUSHWICK</span>}
      {midtown && <span className="lbl" style={{ right: 10, bottom: 8, color: '#A08878', fontWeight: 700, fontSize: 9 }}>↓ UNION SQ</span>}
      {onChange && showChrome && (
        <>
          <span className="float" style={{ left: 12, top: 12 }}><Icon name="pen" size={14} />Draw with your finger</span>
          <span className="float" style={{ right: 12, bottom: 12, fontWeight: 800 }}>~{mi2} MI²</span>
        </>
      )}
    </div>
  );
}
