import type { SVGProps } from 'react';
const base = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;
type P = SVGProps<SVGSVGElement>;
export const SearchIcon = (p: P) => <svg {...base} {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>;
export const MenuIcon = (p: P) => <svg {...base} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
export const CloseIcon = (p: P) => <svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>;
export const ChevronDown = (p: P) => <svg {...base} {...p}><path d="m6 9 6 6 6-6" /></svg>;
export const ChevronRight = (p: P) => <svg {...base} {...p}><path d="m9 6 6 6-6 6" /></svg>;
export const ChevronLeft = (p: P) => <svg {...base} {...p}><path d="m15 6-6 6 6 6" /></svg>;
export const ArrowRight = (p: P) => <svg {...base} {...p}><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
export const CheckIcon = (p: P) => <svg {...base} {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
export const FilterIcon = (p: P) => <svg {...base} {...p}><path d="M4 6h16M7 12h10M10 18h4" /></svg>;
export const PrintIcon = (p: P) => <svg {...base} {...p}><path d="M7 9V4h10v5M7 17H5a1 1 0 0 1-1-1v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1h-2" /><rect x="7" y="14" width="10" height="6" /></svg>;
export const PinIcon = (p: P) => <svg {...base} {...p}><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>;
export const Logo = ({ className = '' }: { className?: string }) => (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="currentColor" opacity="0.08" /><path d="M5 20c3-9 6-9 10.5 0s7.500 9 11 0" fill="none" stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" /><circle cx="16" cy="16" r="2.2" fill="currentColor" /></svg>
    <span className="font-display text-[1.65rem] font-semibold uppercase tracking-[0.18em] leading-none">Sonvera</span>
  </span>
);
