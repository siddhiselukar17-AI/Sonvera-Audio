import { useId } from 'react';
import { PALETTES } from '../ProductArt/ProductArt';

/** Original abstract artwork for news and blog cards (a palette-tinted waveform). */
export function ArticleArt({ palette, seed = 1, className }: { palette: number; seed?: number; className?: string }) {
  const id = useId().replace(/:/g, '');
  const c = PALETTES[palette % PALETTES.length];
  const bars = Array.from({ length: 40 }, (_, i) => 12 + Math.abs(Math.sin((i + seed) * 0.55) * 52) + ((i * 37 + seed * 13) % 17));
  return (
    <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      <defs><linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#171a20" /><stop offset="1" stopColor={c} stopOpacity="0.35" /></linearGradient></defs>
      <rect width="400" height="225" fill={`url(#g-${id})`} />
      {bars.map((h, i) => <rect key={i} x={10 + i * 9.6} y={112 - h / 2} width="4" height={h} rx="2" fill={c} opacity={0.35 + (i % 5) * 0.12} />)}
    </svg>
  );
}
