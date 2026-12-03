import { ChevronLeft, ChevronRight } from './Icons';
import { cx } from '../../lib/format';

function range(page: number, pages: number): (number | '…')[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const set = new Set([1, pages, page, page - 1, page + 1]);
  const nums = [...set].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
  const out: (number | '…')[] = [];
  nums.forEach((n, i) => { if (i && n - nums[i - 1] > 1) out.push('…'); out.push(n); });
  return out;
}

export function Pagination({ page, pages, onChange }: { page: number; pages: number; onChange: (p: number) => void }) {
  if (pages <= 1) return null;
  const btn = 'inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-line px-3 text-sm transition-colors hover:border-accent disabled:opacity-40 disabled:pointer-events-none';
  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-2">
      <button type="button" className={btn} onClick={() => onChange(page - 1)} disabled={page <= 1} aria-label="Previous page"><ChevronLeft width={16} height={16} /></button>
      {range(page, pages).map((n, i) => n === '…' ? <span key={`e${i}`} className="px-1 text-mist" aria-hidden="true">…</span> :
        <button key={n} type="button" onClick={() => onChange(n)} aria-label={`Page ${n}`} aria-current={n === page ? 'page' : undefined} className={cx(btn, n === page && 'border-accent bg-accent text-ink')}>{n}</button>)}
      <button type="button" className={btn} onClick={() => onChange(page + 1)} disabled={page >= pages} aria-label="Next page"><ChevronRight width={16} height={16} /></button>
    </nav>
  );
}
