// Hand-drawn activity illustrations in a storybook style: brown ink outlines,
// bright soft fills, little sparkles and cherries. Used on the journal "polaroids".
const INK = '#4A2E2A', PINK = '#FFB8CB', BUTTER = '#FFE27A', SKY = '#BFE0FF', SAGE = '#BFE6AE', TAN = '#F2C99B', RED = '#E8412F', CREAM = '#FFFDF7';
const line = { stroke: INK, strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' };

const Spark = ({ x, y, r = 6 }) => (
  <path d={`M${x} ${y - r} C${x + r * .15} ${y - r * .2} ${x + r * .2} ${y - r * .15} ${x + r} ${y} C${x + r * .2} ${y + r * .15} ${x + r * .15} ${y + r * .2} ${x} ${y + r} C${x - r * .15} ${y + r * .2} ${x - r * .2} ${y + r * .15} ${x - r} ${y} C${x - r * .2} ${y - r * .15} ${x - r * .15} ${y - r * .2} ${x} ${y - r} Z`} fill="#FFD23F" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
);
const Cherry = ({ x, y }) => (
  <g><path d={`M${x} ${y} q2 -7 6 -9`} fill="none" stroke="#4E9A43" strokeWidth="1.6" strokeLinecap="round" /><circle cx={x} cy={y + 2} r="3.2" fill={RED} stroke={INK} strokeWidth="1" /></g>
);
const dots = (pts, r = 6, fill = BUTTER) => pts.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={fill} {...line} />);

const DRAW = {
  ornament: <g><path d="M40 14 v6" {...line} fill="none" /><rect x="34" y="19" width="12" height="7" rx="2" fill={BUTTER} {...line} /><circle cx="40" cy="47" r="21" fill={SKY} {...line} /><path d="M21 50 C31 44 49 44 59 50" fill="none" stroke={PINK} strokeWidth="6" /><path d="M20 44 C30 38 50 38 60 44" fill="none" stroke={INK} strokeWidth="1.6" /><path d="M40 14 C32 6 26 12 32 14 C36 15 40 14 40 14 C40 14 44 15 48 14 C54 12 48 6 40 14 Z" fill={PINK} {...line} /><Spark x={64} y={20} /></g>,
  movie: <g>{dots([[26, 30], [34, 24], [42, 27], [50, 23], [56, 30], [38, 18], [47, 16]])}<path d="M22 34 L28 70 H52 L58 34 Z" fill={CREAM} {...line} /><path d="M31 35 L34 69 M40 35 V69 M49 35 L46 69" stroke={RED} strokeWidth="4" /><path d="M22 34 L28 70 H52 L58 34 Z" fill="none" {...line} /><Spark x={66} y={52} r={5} /></g>,
  window: <g><path d="M18 70 V30 C18 16 62 16 62 30 V70 Z" fill={TAN} {...line} /><path d="M24 66 V32 C24 22 56 22 56 32 V66 Z" fill={SKY} {...line} /><path d="M40 22 V66 M24 44 H56" {...line} fill="none" /><path d="M31 60 l5 -12 l5 12 Z" fill={SAGE} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" /><circle cx="49" cy="36" r="3" fill={PINK} stroke={INK} strokeWidth="1" /><path d="M14 70 H66" {...line} /><Spark x={66} y={18} r={5} /></g>,
  skate: <g><path d="M26 16 H44 V44 C56 45 64 50 64 60 V64 H22 V22 Z" fill={CREAM} {...line} /><path d="M22 54 H64" stroke={PINK} strokeWidth="5" /><path d="M34 24 l10 4 M34 31 l10 4 M34 38 l10 4 M44 24 l-10 4 M44 31 l-10 4" stroke={RED} strokeWidth="1.8" strokeLinecap="round" /><path d="M26 16 H44 V44 C56 45 64 50 64 60 V64 H22 V22 Z" fill="none" {...line} /><path d="M18 70 H68" stroke={INK} strokeWidth="3" strokeLinecap="round" /><path d="M28 64 v6 M58 64 v6" {...line} /><Spark x={14} y={22} r={5} /><Spark x={68} y={28} r={4} /></g>,
  cocoa: <g><path d="M30 12 c-4 6 4 8 0 14 M40 10 c-4 6 4 8 0 14 M50 12 c-4 6 4 8 0 14" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" /><path d="M58 38 C70 38 70 56 58 56" fill="none" {...line} /><path d="M20 30 H58 V58 C58 66 52 70 46 70 H32 C26 70 20 66 20 58 Z" fill={PINK} {...line} /><path d="M20 37 C30 41 48 41 58 37" fill="none" stroke={INK} strokeWidth="1.6" /><rect x="28" y="26" width="9" height="7" rx="2" fill={CREAM} stroke={INK} strokeWidth="1.2" /><rect x="40" y="25" width="9" height="7" rx="2" fill={CREAM} stroke={INK} strokeWidth="1.2" /><Cherry x={66} y={20} /></g>,
  gift: <g><rect x="18" y="34" width="44" height="34" rx="2" fill={BUTTER} {...line} /><rect x="14" y="26" width="52" height="10" rx="2" fill={BUTTER} {...line} /><path d="M40 27 V67" stroke={PINK} strokeWidth="7" /><path d="M40 26 C30 12 20 18 26 24 C30 28 40 26 40 26 C40 26 50 28 54 24 C60 18 50 12 40 26 Z" fill={PINK} {...line} /><Spark x={68} y={16} r={5} /><Cherry x={10} y={50} /></g>,
  tree: <g><path d="M40 14 L58 40 H50 L64 60 H16 L30 40 H22 Z" fill={SAGE} {...line} /><rect x="35" y="60" width="10" height="10" fill={TAN} {...line} /><circle cx="33" cy="44" r="3" fill={RED} stroke={INK} strokeWidth="1" /><circle cx="47" cy="52" r="3" fill={SKY} stroke={INK} strokeWidth="1" /><circle cx="42" cy="34" r="3" fill={PINK} stroke={INK} strokeWidth="1" /><Spark x={40} y={11} r={6} /></g>,
  music: <g><circle cx="40" cy="44" r="24" fill="#3B2A2A" {...line} /><circle cx="40" cy="44" r="17" fill="none" stroke="#7a5a54" strokeWidth="1" /><circle cx="40" cy="44" r="8" fill={PINK} stroke={CREAM} strokeWidth="1" /><path d="M62 14 V30 M62 14 L70 12" {...line} fill="none" /><circle cx="59" cy="31" r="3.5" fill={INK} /><Spark x={16} y={18} r={5} /></g>,
  book: <g><path d="M12 30 C24 24 34 26 40 32 C46 26 56 24 68 30 V64 C56 58 46 60 40 66 C34 60 24 58 12 64 Z" fill={CREAM} {...line} /><path d="M40 32 V66" {...line} /><path d="M18 38 C24 36 30 37 34 40 M18 46 C24 44 30 45 34 48 M46 46 C50 43 56 42 62 44" fill="none" stroke={INK} strokeWidth="1.3" strokeLinecap="round" /><path d="M52 28 V42 l4 -3 l4 3 V27" fill={PINK} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" /><Spark x={66} y={16} r={5} /></g>,
  glass: <g><path d="M27.5 26 H52.5 C51 36 46 40 40 40 C34 40 29 36 27.5 26 Z" fill={PINK} /><path d="M26 16 H54 C54 34 48 42 40 42 C32 42 26 34 26 16 Z" fill="none" {...line} /><path d="M40 42 V64 M30 66 H50" {...line} /><Spark x={62} y={24} r={5} /><Spark x={18} y={50} r={4} /></g>,
  photo: <g><path d="M28 28 L32 20 H48 L52 28" fill={TAN} {...line} /><rect x="14" y="28" width="52" height="36" rx="6" fill={TAN} {...line} /><circle cx="40" cy="46" r="11" fill={SKY} {...line} /><circle cx="37" cy="43" r="3" fill={CREAM} /><circle cx="58" cy="35" r="2.5" fill={RED} /><Spark x={66} y={16} r={5} /></g>,
  food: <g><path d="M24 44 C24 34 34 32 36 38 C38 30 50 32 48 40 C54 36 60 40 56 44" fill={CREAM} {...line} /><path d="M14 44 H66 C66 58 56 68 40 68 C24 68 14 58 14 44 Z" fill={SKY} {...line} /><path d="M52 14 L36 40 M60 18 L42 40" {...line} /><Cherry x={16} y={24} /></g>,
  letter: <g><rect x="14" y="24" width="52" height="38" rx="3" fill={CREAM} {...line} /><path d="M14 26 L40 46 L66 26" fill="none" {...line} /><path d="M40 56 c-6 -5 -9 -8 -9 -11 c0 -3 3 -5 5 -5 c2 0 3 1 4 3 c1 -2 2 -3 4 -3 c2 0 5 2 5 5 c0 3 -3 6 -9 11 Z" fill={RED} stroke={INK} strokeWidth="1.3" /><Spark x={66} y={16} r={5} /></g>,
  ballot: <g><rect x="14" y="22" width="24" height="32" rx="3" fill={PINK} {...line} transform="rotate(-8 26 38)" /><rect x="42" y="22" width="24" height="32" rx="3" fill={SKY} {...line} transform="rotate(8 54 38)" /><path d="M48 40 l4 4 l8 -9" fill="none" {...line} /><Spark x={40} y={66} r={6} /></g>,
  star: <g><path d="M40 12 L47 30 L66 31 L51 43 L56 62 L40 51 L24 62 L29 43 L14 31 L33 30 Z" fill={BUTTER} {...line} /><Cherry x={64} y={58} /><Spark x={16} y={60} r={4} /></g>,
};

// Pick a drawing from the quest's words; fall back by quest kind.
export function sketchFor(q) {
  const t = `${q?.id || ''} ${q?.title || ''} ${q?.prompt || ''}`.toLowerCase();
  const rules = [
    [/ornament/, 'ornament'], [/movie|film/, 'movie'], [/window|whisper|gallery/, 'window'], [/skate|lap|rink/, 'skate'],
    [/cocoa|latke|donut|warm-up|drink|dessert|bite/, 'cocoa'], [/gift|maker|swap|vintage|\$/, 'gift'], [/tree|tradition|wish|house|lights/, 'tree'],
    [/song|record|vinyl|sing|music|dj/, 'music'], [/book|shelf/, 'book'], [/toast|wine|glass/, 'glass'],
    [/photo|frame|shot|caption|santa/, 'photo'], [/dumpling|stall|plate|food|market|snack/, 'food'],
  ];
  for (const [re, k] of rules) if (re.test(t)) return k;
  return q?.kind === 'secret' ? 'letter' : q?.kind === 'pick' ? 'ballot' : 'star';
}

export function Sketch({ kind = 'star', size = 64, style }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 80 80" style={style}>{DRAW[kind] || DRAW.star}</svg>;
}
