import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSearchIndex } from '../../hooks/useSearchIndex';
import { useDialog } from '../../hooks/useFocusTrap';
import { search, type SearchHit } from '../../lib/search';
import { CloseIcon, SearchIcon } from '../ui/Icons';
import { cx } from '../../lib/format';

const POPULAR = [{ label: 'Zenith', q: 'zenith' }, { label: 'Subwoofer', q: 'subwoofer' }, { label: 'Marine speakers', q: 'marine speaker' }, { label: 'Harness', q: 'harness' }, { label: 'Amplifier', q: 'amplifier' }];

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nav = useNavigate();
  const index = useSearchIndex();
  const [q, setQ] = useState('');
  const [active, setActive] = useState(-1);
  useDialog(ref, open, onClose);
  useEffect(() => { if (open) { setQ(''); setActive(-1); setTimeout(() => inputRef.current?.focus(), 0); } }, [open]);
  const hits: SearchHit[] = useMemo(() => (index && q.trim() ? search(index, q, 40) : []), [index, q]);
  const shown = useMemo(() => [...hits.filter((h) => h.type === 'product').slice(0, 6), ...hits.filter((h) => h.type === 'collection').slice(0, 3), ...hits.filter((h) => h.type === 'news' || h.type === 'blog').slice(0, 2)], [hits]);
  if (!open) return null;

  const go = (href: string) => { onClose(); nav(href); };
  const submit = () => { if (active >= 0 && shown[active]) go(shown[active].href); else if (q.trim()) go(`/search?q=${encodeURIComponent(q.trim())}`); };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(shown.length - 1, a + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(-1, a - 1)); }
    else if (e.key === 'Enter') { e.preventDefault(); submit(); }
  };
  return (
    <div className="fixed inset-0 z-[90]" role="presentation">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div ref={ref} role="dialog" aria-modal="true" aria-label="Search the catalogue" tabIndex={-1} className="relative mx-auto mt-0 w-full max-w-3xl border-b border-line bg-ink sm:mt-16 sm:rounded-2xl sm:border anim-fade-up">
        <div className="flex items-center gap-3 border-b border-line px-4">
          <SearchIcon className="shrink-0 text-mist" />
          <input ref={inputRef} type="search" role="combobox" aria-expanded={shown.length > 0} aria-controls="search-results" aria-activedescendant={active >= 0 ? `sr-${active}` : undefined} aria-autocomplete="list" aria-label="Search products, collections and articles"
            value={q} onChange={(e) => { setQ(e.target.value); setActive(-1); }} onKeyDown={onKey} placeholder="Search products, series, SKUs…" className="h-16 w-full bg-transparent text-lg outline-none placeholder:text-mist" autoComplete="off" />
          <button type="button" onClick={onClose} aria-label="Close search" className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-raise"><CloseIcon /></button>
        </div>
        <div className="scroll-thin max-h-[65vh] overflow-y-auto p-3">
          {!q.trim() && (
            <div className="p-3">
              <p className="mb-3 text-xs uppercase tracking-[0.18em] text-mist">Popular searches</p>
              <ul className="flex flex-wrap gap-2">{POPULAR.map((p) => <li key={p.q}><button type="button" onClick={() => setQ(p.q)} className="min-h-[44px] rounded-full border border-line px-4 text-sm hover:border-accent">{p.label}</button></li>)}</ul>
            </div>
          )}
          {q.trim() && !index && <p className="p-4 text-sm text-mist" role="status">Loading the catalogue…</p>}
          {q.trim() && index && shown.length === 0 && <p className="p-4 text-mist" role="status">No results for “{q.trim()}”. Try a series name, a product type or a SKU.</p>}
          {shown.length > 0 && (
            <ul id="search-results" role="listbox" aria-label="Suggestions">
              {shown.map((h, i) => (
                <li key={`${h.type}-${h.id}`} id={`sr-${i}`} role="option" aria-selected={i === active}>
                  <button type="button" onClick={() => go(h.href)} onMouseEnter={() => setActive(i)} className={cx('flex min-h-[56px] w-full items-center justify-between gap-4 rounded-xl px-4 py-2 text-left', i === active ? 'bg-raise' : 'hover:bg-raise')}>
                    <span><span className="block font-medium">{h.title}</span><span className="block text-xs text-mist">{h.subtitle}</span></span>
                    <span className="shrink-0 text-xs uppercase tracking-widest text-accent">{h.type}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {q.trim() && hits.length > 0 && (
            <button type="button" onClick={() => go(`/search?q=${encodeURIComponent(q.trim())}`)} className="mt-2 flex min-h-[52px] w-full items-center justify-center rounded-xl border border-line text-sm font-semibold uppercase tracking-widest text-accent hover:border-accent">See all {hits.length} results</button>
          )}
        </div>
      </div>
    </div>
  );
}
