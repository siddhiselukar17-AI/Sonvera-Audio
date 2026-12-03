import { useId, type ReactNode } from 'react';
import type { ArtKind } from '../../types';

/** Accent colours per series palette index (0-6). Original, generated artwork: no photographs. */
export const PALETTES = ['#d58a4a', '#c9ad6a', '#7fb0e0', '#9d8ae6', '#6fcb9f', '#35b8cb', '#b4bac4'];
const BODY = '#1b1f26';
const BODY_HI = '#2a303a';
const METAL = '#3a414d';

interface Props { kind: ArtKind; palette: number; seed: number; view?: 0 | 1 | 2; className?: string; title?: string }

function rand(seed: number) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export function ProductArt({ kind, palette, seed, view = 0, className, title }: Props) {
  const uid = useId().replace(/:/g, '');
  const accent = PALETTES[palette % PALETTES.length];
  const r = rand(seed + 7);
  const g = (n: string) => `url(#${n}-${uid})`;
  const transform = view === 1 ? 'translate(200 150) scale(1.55) translate(-200 -150)' : view === 2 ? 'rotate(-7 200 150) translate(0 6)' : undefined;
  const rings = 3 + Math.floor(r() * 2);
  const screws = r() > 0.5 ? 4 : 6;

  const speakerBase = (R: number, cx = 200, cy = 150, sub = false): ReactNode => (
    <g>
      <circle cx={cx} cy={cy} r={R} fill={g('body')} stroke={METAL} strokeWidth="2" />
      {Array.from({ length: screws }, (_, i) => { const a = (Math.PI * 2 * i) / screws + 0.4; return <circle key={i} cx={cx + Math.cos(a) * (R - 9)} cy={cy + Math.sin(a) * (R - 9)} r="3" fill="#0a0b0d" stroke={METAL} />; })}
      <circle cx={cx} cy={cy} r={R - 20} fill="#0e1014" stroke={accent} strokeOpacity={0.55} strokeWidth={sub ? 6 : 3} />
      {Array.from({ length: rings }, (_, i) => <circle key={i} cx={cx} cy={cy} r={(R - 30) * (1 - i * 0.2)} fill="none" stroke={i % 2 ? '#262b34' : '#323945'} strokeWidth={sub ? 5 : 3} />)}
      <circle cx={cx} cy={cy} r={R * (sub ? 0.28 : 0.2)} fill={g('cap')} stroke={accent} strokeWidth="1.5" />
      <ellipse cx={cx - R * 0.08} cy={cy - R * 0.1} rx={R * 0.07} ry={R * 0.04} fill="#fff" opacity="0.18" />
    </g>
  );
  const slab = (x: number, y: number, w: number, h: number, rx = 10) => <rect x={x} y={y} width={w} height={h} rx={rx} fill={g('body')} stroke={METAL} strokeWidth="2" />;

  let art: ReactNode;
  switch (kind) {
    case 'speaker': art = speakerBase(112); break;
    case 'subwoofer': art = speakerBase(124, 200, 150, true); break;
    case 'coaxial': art = <g>{speakerBase(112)}<circle cx="200" cy="150" r="18" fill="#0a0b0d" stroke={accent} strokeWidth="2" /><path d="M186 150h28M200 136v28" stroke={accent} strokeWidth="1.5" opacity="0.7" /></g>; break;
    case 'tweeter': art = <g>{slab(120, 70, 160, 160, 28)}<circle cx="200" cy="150" r="58" fill="#0e1014" stroke={accent} strokeWidth="3" strokeOpacity="0.7" /><circle cx="200" cy="150" r="38" fill={g('cap')} stroke={accent} strokeWidth="1.5" /><ellipse cx="190" cy="138" rx="9" ry="5" fill="#fff" opacity="0.2" />{[[134, 84], [266, 84], [134, 216], [266, 216]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill="#0a0b0d" stroke={METAL} />)}</g>; break;
    case 'box': art = <g><path d="M96 92 L304 92 L330 70 L122 70Z" fill={BODY_HI} stroke={METAL} /><path d="M304 92 L330 70 L330 214 L304 236Z" fill="#13161b" stroke={METAL} />{slab(96, 92, 208, 144, 6)}<circle cx="200" cy="164" r="52" fill="#0e1014" stroke={accent} strokeWidth="3" strokeOpacity="0.7" /><circle cx="200" cy="164" r="22" fill={g('cap')} stroke={accent} /><rect x="120" y="108" width="160" height="6" rx="3" fill={accent} opacity="0.8" /></g>; break;
    case 'amp': case 'dsp': art = <g>{slab(72, 100, 256, 120, 8)}{Array.from({ length: 14 }, (_, i) => <rect key={i} x={86 + i * 17} y="104" width="6" height="30" rx="2" fill="#2d343f" />)}<rect x="72" y="146" width="256" height="6" fill={accent} opacity="0.9" /><rect x="90" y="166" width="70" height="34" rx="5" fill="#0e1014" stroke={METAL} />{kind === 'dsp' ? <rect x="98" y="174" width="54" height="18" rx="3" fill={accent} opacity="0.35" /> : [0, 1, 2, 3].map((i) => <circle key={i} cx={106 + i * 16} cy="183" r="5" fill={METAL} />)}{[0, 1, 2].map((i) => <rect key={i} x={188 + i * 44} y="170" width="34" height="26" rx="4" fill="#0e1014" stroke={METAL} />)}</g>; break;
    case 'processor': art = <g>{slab(76, 112, 248, 88, 10)}<rect x="94" y="128" width="96" height="40" rx="4" fill="#0a0d12" stroke={accent} strokeOpacity="0.6" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={100 + i * 7.5} y={160 - (6 + ((i * 7 + 3) % 5) * 5)} width="4" height={6 + ((i * 7 + 3) % 5) * 5} fill={accent} opacity="0.8" />)}{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={216 + (i % 4) * 24} cy={140 + Math.floor(i / 4) * 26} r="6" fill={METAL} />)}</g>; break;
    case 'source': art = <g>{slab(84, 96, 232, 108, 14)}<circle cx="148" cy="150" r="30" fill="#0e1014" stroke={accent} strokeWidth="3" strokeOpacity="0.8" /><circle cx="148" cy="150" r="4" fill={accent} /><circle cx="252" cy="150" r="30" fill="#0e1014" stroke={accent} strokeWidth="3" strokeOpacity="0.8" /><circle cx="252" cy="150" r="4" fill={accent} /><rect x="184" y="132" width="32" height="36" rx="4" fill="#0a0d12" stroke={METAL} /><rect x="190" y="140" width="20" height="4" fill={accent} opacity="0.6" /></g>; break;
    case 'harness': art = <g>{slab(70, 118, 70, 64, 6)}{slab(260, 118, 70, 64, 6)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M140 ${128 + i * 15} C190 ${128 + i * 15 + (i % 2 ? 50 : -50)}, 210 ${128 + i * 15 + (i % 2 ? -40 : 40)}, 260 ${128 + i * 15}`} fill="none" stroke={i === 0 ? accent : ['#8c93a0', '#c9ced6', '#5a6270'][i - 1]} strokeWidth="5" strokeLinecap="round" />)}{[0, 1, 2, 3].map((i) => <rect key={i} x="82" y={128 + i * 12} width="30" height="7" rx="2" fill="#0a0b0d" />)}{[0, 1, 2, 3].map((i) => <rect key={i} x="288" y={128 + i * 12} width="30" height="7" rx="2" fill="#0a0b0d" />)}</g>; break;
    case 'cable': art = <g><path d="M70 200 C140 90, 200 250, 250 130 S330 120, 336 96" fill="none" stroke="#0a0b0d" strokeWidth="14" strokeLinecap="round" /><path d="M70 200 C140 90, 200 250, 250 130 S330 120, 336 96" fill="none" stroke={accent} strokeWidth="5" strokeLinecap="round" opacity="0.9" />{slab(48, 190, 40, 30, 5)}{slab(322, 78, 40, 30, 5)}</g>; break;
    case 'remote': art = <g>{slab(140, 54, 120, 192, 24)}<circle cx="200" cy="126" r="40" fill="#0e1014" stroke={accent} strokeWidth="3" /><circle cx="200" cy="126" r="22" fill={g('cap')} stroke={METAL} /><rect x="196" y="108" width="8" height="12" rx="3" fill={accent} />{[0, 1, 2].map((i) => <circle key={i} cx={166 + i * 34} cy="208" r="10" fill={METAL} />)}</g>; break;
    case 'grille': art = <g><circle cx="200" cy="150" r="112" fill={g('body')} stroke={METAL} strokeWidth="2" />{Array.from({ length: 6 }, (_, i) => <circle key={i} cx="200" cy="150" r={98 - i * 16} fill="none" stroke={i % 2 ? '#323945' : accent} strokeOpacity={i % 2 ? 1 : 0.7} strokeWidth="5" />)}<circle cx="200" cy="150" r="14" fill="#0e1014" stroke={METAL} /></g>; break;
    case 'ring': art = <g><circle cx="200" cy="150" r="112" fill={g('body')} stroke={METAL} strokeWidth="2" /><circle cx="200" cy="150" r="78" fill="#0a0b0d" stroke={accent} strokeWidth="3" />{[0, 1, 2, 3].map((i) => { const a = (Math.PI / 2) * i + 0.78; return <circle key={i} cx={200 + Math.cos(a) * 96} cy={150 + Math.sin(a) * 96} r="7" fill="#0a0b0d" stroke={METAL} strokeWidth="2" />; })}</g>; break;
    case 'kit': art = <g>{slab(78, 96, 244, 136, 10)}<rect x="78" y="96" width="244" height="26" rx="10" fill={BODY_HI} stroke={METAL} /><rect x="98" y="142" width="62" height="62" rx="8" fill="#0e1014" stroke={METAL} /><circle cx="214" cy="172" r="26" fill="#0e1014" stroke={accent} strokeWidth="3" /><rect x="254" y="148" width="50" height="10" rx="3" fill={accent} opacity="0.85" /><rect x="254" y="168" width="50" height="10" rx="3" fill={METAL} /><rect x="254" y="188" width="36" height="10" rx="3" fill={METAL} /></g>; break;
    case 'flag': art = <g><rect x="94" y="48" width="8" height="210" rx="4" fill={METAL} /><path d="M102 60 H310 V200 H102Z" fill={g('body')} stroke={METAL} strokeWidth="2" /><path d="M126 160 c14-52 28-52 44 0 s30 52 44 0 s28-52 44 0" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" /></g>; break;
    default: art = <g><path d="M120 70 L160 54 Q200 84 240 54 L280 70 L328 112 L296 144 L272 124 V240 H128 V124 L104 144 L72 112Z" fill={g('body')} stroke={METAL} strokeWidth="2" /><path d="M160 54 Q200 84 240 54" fill="none" stroke={accent} strokeWidth="3" /><path d="M162 174c12-34 22-34 34 0s22 34 34 0" fill="none" stroke={accent} strokeWidth="5" strokeLinecap="round" /></g>;
  }
  return (
    <svg viewBox="0 0 400 300" {...(title === '' ? { 'aria-hidden': true } : { role: 'img', 'aria-label': title ?? `${kind} illustration` })} className={className} preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id={`bg-${uid}`} cx="50%" cy="42%" r="70%"><stop offset="0" stopColor={accent} stopOpacity="0.2" /><stop offset="0.6" stopColor="#171a20" /><stop offset="1" stopColor="#0d0f13" /></radialGradient>
        <linearGradient id={`body-${uid}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={BODY_HI} /><stop offset="1" stopColor={BODY} /></linearGradient>
        <radialGradient id={`cap-${uid}`} cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#4a525f" /><stop offset="1" stopColor="#14171c" /></radialGradient>
      </defs>
      <rect width="400" height="300" fill={g('bg')} />
      <ellipse cx="200" cy="262" rx="120" ry="12" fill="#000" opacity="0.35" />
      <g transform={transform}>{art}</g>
    </svg>
  );
}
