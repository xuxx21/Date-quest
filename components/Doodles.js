// Hand-drawn bits that match the winter-break flyer: sparkles, bows, birds, cherries,
// and cream holiday silhouettes (skate, tree, cocoa, menorah, house, train, ornament, gift).
const CREAM = '#FBF3E1', YELLOW = '#FFD45C', PINK = '#FF8FB0', PINK_SOFT = '#FFC6D5', GREEN = '#5DB05A', SKY = '#8EC5F0', RED = '#D93A2B';

export function Sparkle({ size = 24, color = YELLOW, style }) {
  return (
    <svg aria-hidden="true" width={size} height={size * 1.5} viewBox="0 0 40 60" style={style}>
      <path d="M20 2 C22 24 25 27 38 30 C25 33 22 36 20 58 C18 36 15 33 2 30 C15 27 18 24 20 2 Z" fill={color} />
    </svg>
  );
}
export function Plus({ size = 16, color = PINK_SOFT, style }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" style={style}><path d="M12 2 V22 M2 12 H22" stroke={color} strokeWidth="3.5" strokeLinecap="round" /></svg>;
}
export function Bow({ size = 56, color = PINK, style }) {
  return (
    <svg aria-hidden="true" width={size} height={size * 0.66} viewBox="0 0 70 46" style={style}>
      <path d="M35 20 C22 4 4 4 6 16 C8 26 26 24 35 20 C44 24 62 26 64 16 C66 4 48 4 35 20 Z M35 20 L24 44 M35 20 L48 42" stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function Birds({ size = 90, color = SKY, style }) {
  return (
    <svg aria-hidden="true" width={size} height={size * 0.53} viewBox="0 0 150 80" style={style}>
      <g fill={color}>
        <path d="M10 40 C24 22 36 22 44 34 C54 20 70 18 82 26 C66 30 58 40 52 52 L46 46 L36 58 C34 46 22 40 10 40 Z" />
        <path d="M96 14 C104 4 112 4 118 12 C124 4 134 2 142 8 C132 10 128 16 124 24 L120 20 L114 28 C112 20 104 16 96 14 Z" />
      </g>
    </svg>
  );
}
export function Cherries({ size = 34, style }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 40 40" style={style}>
      <path d="M14 10 C12 18 10 24 12 30 M26 6 C24 16 26 22 28 30 M14 10 C18 4 22 4 26 6" stroke={GREEN} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="12" cy="31" r="6" fill={RED} /><circle cx="28" cy="31" r="6" fill={RED} />
    </svg>
  );
}

// ---- silhouettes (cream shapes with little colored details) ----
const ART = {
  skate: (
    <svg viewBox="0 0 180 230"><path d="M30 0 H100 V120 C140 122 172 140 176 176 V196 H14 V20 Z" fill={CREAM} /><path d="M70 40 L96 52 M70 60 L96 72 M70 80 L96 92 M96 40 L70 52 M96 60 L70 72 M96 80 L70 92" stroke={PINK} strokeWidth="5" strokeLinecap="round" /><rect x="8" y="208" width="168" height="10" rx="5" fill={YELLOW} /><rect x="40" y="196" width="10" height="16" fill={YELLOW} /><rect x="140" y="196" width="10" height="16" fill={YELLOW} /></svg>
  ),
  tree: (
    <svg viewBox="0 0 200 270"><path d="M100 0 L105 15 L121 15 L108 24 L113 39 L100 30 L87 39 L92 24 L79 15 L95 15 Z" fill={YELLOW} /><path d="M100 40 L150 110 H128 L172 170 H146 L196 236 H4 L54 170 H28 L72 110 H50 Z" fill={CREAM} /><rect x="86" y="236" width="28" height="30" fill={CREAM} /><circle cx="80" cy="120" r="7" fill={PINK} /><circle cx="128" cy="140" r="7" fill={GREEN} /><circle cx="62" cy="200" r="7" fill={YELLOW} /><circle cx="150" cy="210" r="7" fill={PINK} /><circle cx="104" cy="90" r="6" fill={GREEN} /></svg>
  ),
  cocoa: (
    <svg viewBox="0 0 170 170"><path d="M44 4 C34 20 54 26 44 42 M74 4 C64 20 84 26 74 42 M104 4 C94 20 114 26 104 42" stroke={PINK_SOFT} strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M14 56 H134 V140 C134 156 122 166 106 166 H42 C26 166 14 156 14 140 Z" fill={CREAM} /><path d="M134 76 C170 76 170 132 134 132" stroke={CREAM} strokeWidth="14" fill="none" /><path d="M14 74 H134" stroke={GREEN} strokeWidth="6" /></svg>
  ),
  menorah: (
    <svg viewBox="0 0 250 200"><g fill={YELLOW}>{[27, 56, 86, 164, 194, 223].map(x => <path key={x} d={`M${x} 44 C${x + 6} 54 ${x + 5} 62 ${x} 66 C${x - 5} 62 ${x - 6} 54 ${x} 44 Z`} />)}<path d="M125 0 C133 12 131 22 125 26 C119 22 117 12 125 0 Z" /></g><g fill={CREAM}><rect x="113" y="30" width="24" height="120" /><path d="M20 70 V96 C20 128 50 140 113 140 V126 C60 126 34 118 34 96 V70 Z" /><path d="M230 70 V96 C230 128 200 140 137 140 V126 C190 126 216 118 216 96 V70 Z" /><path d="M50 70 V96 C50 112 74 118 113 118 V108 C82 108 62 104 62 94 V70 Z" /><path d="M200 70 V96 C200 112 176 118 137 118 V108 C168 108 188 104 188 94 V70 Z" /><path d="M80 70 V92 C80 100 96 102 113 102 V94 C100 94 92 92 92 88 V70 Z" /><path d="M170 70 V92 C170 100 154 102 137 102 V94 C150 94 158 92 158 88 V70 Z" /><rect x="70" y="150" width="110" height="16" rx="4" /><rect x="50" y="170" width="150" height="20" rx="4" /></g></svg>
  ),
  house: (
    <svg viewBox="0 0 240 190"><path d="M120 0 L236 92 H210 V188 H30 V92 H4 Z" fill={CREAM} />{[[40, 100, YELLOW], [70, 76, PINK], [100, 52, GREEN], [140, 52, YELLOW], [170, 76, PINK], [200, 100, GREEN]].map(([x, y, c]) => <circle key={x} cx={x} cy={y} r="7" fill={c} />)}<rect x="150" y="120" width="34" height="34" fill={YELLOW} /></svg>
  ),
  train: (
    <svg viewBox="-6 0 266 150"><g fill={CREAM}><rect x="20" y="0" width="36" height="40" /><rect x="4" y="34" width="168" height="80" rx="10" /><rect x="150" y="10" width="96" height="104" rx="8" /><path d="M4 114 L-4 136 H40 Z" /></g><g fill={GREEN}><circle cx="56" cy="128" r="18" /><circle cx="118" cy="128" r="18" /><circle cx="200" cy="128" r="18" /></g><rect x="170" y="26" width="56" height="34" rx="4" fill={SKY} /><circle cx="12" cy="56" r="8" fill={YELLOW} /></svg>
  ),
  ornament: (
    <svg viewBox="0 -4 150 184"><rect x="56" y="16" width="38" height="20" rx="4" fill={YELLOW} /><circle cx="75" cy="106" r="70" fill={CREAM} /><path d="M8 100 C40 86 110 86 142 100" stroke={PINK} strokeWidth="8" fill="none" /><path d="M75 16 C50 -6 34 10 50 16 C58 19 70 17 75 16 C80 17 92 19 100 16 C116 10 100 -6 75 16 Z" fill={PINK} /></svg>
  ),
  gift: (
    <svg viewBox="0 0 180 170"><g fill={CREAM}><rect x="6" y="56" width="168" height="110" rx="4" /><rect x="0" y="40" width="180" height="28" rx="4" /></g><rect x="80" y="40" width="20" height="126" fill={PINK} /><path d="M90 40 C60 0 30 10 44 34 C52 44 80 42 90 40 C100 42 128 44 136 34 C150 10 120 0 90 40" fill={PINK} /></svg>
  ),
};
export const ART_KINDS = Object.keys(ART);

export function Art({ kind = 'gift', size = 80, style }) {
  return <span aria-hidden="true" style={{ display: 'inline-flex', width: size, height: size, ...style }}>{ART[kind] && <span style={{ width: '100%', height: '100%', display: 'flex' }}>{ART[kind]}</span>}</span>;
}

// Which drawing fits a date or sidequest. Falls back by interest tags.
export function artFor(item) {
  if (!item) return 'gift';
  const id = item.id || '';
  if (/rink|skate/.test(id) || item.tags?.includes('skating')) return 'skate';
  if (/tree|rock/.test(id)) return 'tree';
  if (/menorah/.test(id)) return 'menorah';
  if (/train|gct/.test(id)) return 'train';
  if (/lights|dyker|lightscape/.test(id)) return 'house';
  if (/window|macys|fifth/.test(id)) return 'ornament';
  if (/cocoa|columbus|dessert|coffee/.test(id) || item.tags?.includes('dessert')) return 'cocoa';
  return 'gift';
}

// A red panel with cream silhouettes, like the flyer. Used on login and empty states.
export function HolidayPanel({ height = 230, kinds = ['skate', 'tree', 'cocoa', 'gift', 'ornament'], children, style }) {
  const spots = [
    { l: '6%', t: '30%', s: 0.34, r: -6 }, { l: '30%', t: '14%', s: 0.42, r: 0 }, { l: '56%', t: '40%', s: 0.28, r: 4 },
    { l: '76%', t: '16%', s: 0.3, r: -5 }, { l: '78%', t: '58%', s: 0.26, r: 8 },
  ];
  return (
    <div style={{ position: 'relative', height, borderRadius: 26, background: RED, overflow: 'hidden', boxShadow: '0 5px 0 #A8261A', ...style }}>
      {kinds.slice(0, 5).map((k, i) => (
        <Art key={k} kind={k} size={height * spots[i].s} style={{ position: 'absolute', left: spots[i].l, top: spots[i].t, transform: `rotate(${spots[i].r}deg)` }} />
      ))}
      <Sparkle size={18} style={{ position: 'absolute', left: '50%', top: '10%' }} />
      <Sparkle size={12} style={{ position: 'absolute', left: '22%', top: '72%' }} />
      <Plus size={14} style={{ position: 'absolute', left: '68%', top: '82%' }} />
      <Birds size={60} style={{ position: 'absolute', right: '4%', top: '4%' }} />
      {children}
    </div>
  );
}

// Small red badge with a cream drawing inside — replaces plain icons on tickets and sidequests.
export function ArtBadge({ item, kind, size = 44, style }) {
  const k = kind || artFor(item);
  return (
    <span aria-hidden="true" style={{ flex: 'none', width: size, height: size, borderRadius: size * 0.3, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 0 #A8261A', ...style }}>
      <Art kind={k} size={size * 0.68} />
    </span>
  );
}
