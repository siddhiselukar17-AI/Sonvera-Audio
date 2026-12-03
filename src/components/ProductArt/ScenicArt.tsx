import { useId } from 'react';

/** Original hero artwork drawn in SVG/CSS. variant: automotive (road + sound rings), marine (animated waves), studio (pulsing rings). */
export function ScenicArt({ variant, className = '' }: { variant: 'automotive' | 'marine' | 'studio'; className?: string }) {
  const uid = useId().replace(/:/g, '');
  const accent = variant === 'marine' ? '#35b8cb' : '#d58a4a';
  if (variant === 'marine') {
    const wave = (y: number, op: number, cls: string, amp: number) => (
      <g className={cls} opacity={op}>
        <path d={`M0 ${y} ${Array.from({ length: 16 }, (_, i) => `q 100 ${i % 2 ? amp : -amp} 200 0`).join(' ')} V 700 H0Z`} fill={`url(#sea-${uid})`} />
      </g>
    );
    return (
      <svg viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice" className={`${className} print:hidden`} aria-hidden="true">
        <defs>
          <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#07151b" /><stop offset="1" stopColor="#12323b" /></linearGradient>
          <linearGradient id={`sea-${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1e7f8e" stopOpacity="0.85" /><stop offset="1" stopColor="#06141a" /></linearGradient>
          <radialGradient id={`sun-${uid}`}><stop offset="0" stopColor="#bff3fa" stopOpacity="0.75" /><stop offset="1" stopColor="#35b8cb" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="1600" height="700" fill={`url(#sky-${uid})`} />
        <circle cx="1180" cy="300" r="260" fill={`url(#sun-${uid})`} />
        <svg x="0" y="0" width="3200" height="700" viewBox="0 0 3200 700" overflow="visible"><g className="anim-wave-slow">{wave(380, 0.55, '', 18)}</g><g className="anim-wave">{wave(440, 0.8, '', 26)}</g></svg>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice" className={`${className} print:hidden`} aria-hidden="true">
      <defs>
        <radialGradient id={`glow-${uid}`} cx="72%" cy="48%" r="55%"><stop offset="0" stopColor={accent} stopOpacity="0.38" /><stop offset="1" stopColor="#0a0b0d" stopOpacity="0" /></radialGradient>
        <linearGradient id={`fade-${uid}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0a0b0d" /><stop offset="0.6" stopColor="#0a0b0d" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width="1600" height="700" fill="#0a0b0d" />
      <rect width="1600" height="700" fill={`url(#glow-${uid})`} />
      {variant === 'automotive' && (
        <g stroke="#2a2f38" strokeWidth="2" fill="none" opacity="0.9">
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${800 + (i - 4) * 40} 700 L ${1140 + (i - 4) * 18} 360`} />)}
          {Array.from({ length: 6 }, (_, i) => <path key={`h${i}`} d={`M 380 ${380 + i * i * 9 + i * 8} H 1700`} opacity={0.35 + i * 0.1} />)}
        </g>
      )}
      <g transform="translate(1180 340)">
        {[300, 240, 180, 124, 78].map((r, i) => <circle key={r} r={r} fill="none" stroke={i % 2 ? '#2d333d' : accent} strokeOpacity={i % 2 ? 1 : 0.45 + i * 0.1} strokeWidth={i === 4 ? 10 : 3} />)}
        <circle r="46" fill="#171a20" stroke={accent} strokeWidth="3" />
        {[0, 1, 2].map((i) => <circle key={i} r="78" fill="none" stroke={accent} strokeWidth="2" className="anim-ring" style={{ animationDelay: `${i * 1.05}s` }} />)}
      </g>
      <rect width="1600" height="700" fill={`url(#fade-${uid})`} />
    </svg>
  );
}
