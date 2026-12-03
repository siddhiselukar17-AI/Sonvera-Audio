import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Division } from '../../types';
import { menuColumns, type Catalogue } from '../../data/catalogue';
import { AUTOMOTIVE_EXTRAS, MARINE_LINKS, UTILITY_LINKS } from '../../data/navigation';
import { useDialog } from '../../hooks/useFocusTrap';
import { ChevronDown, CloseIcon, Logo, SearchIcon } from '../ui/Icons';
import { cx } from '../../lib/format';

export function MobileDrawer({ open, onClose, catalogue, onSearch }: { open: boolean; onClose: () => void; catalogue: Catalogue | null; onSearch: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<Division | null>(null);
  const [sub, setSub] = useState<string | null>(null);
  useDialog(ref, open, onClose);
  if (!open) return null;
  const row = 'flex min-h-[52px] w-full items-center justify-between gap-3 px-1 text-left text-lg';
  return (
    <div className="fixed inset-0 z-[80] lg:hidden" role="presentation">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} aria-hidden="true" />
      <div ref={ref} id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Main menu" tabIndex={-1} className="absolute right-0 top-0 flex h-full w-[min(92vw,420px)] flex-col border-l border-line bg-ink anim-fade-up">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
          <Logo />
          <button type="button" onClick={onClose} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full hover:bg-raise"><CloseIcon /></button>
        </div>
        <nav aria-label="Mobile" className="scroll-thin flex-1 overflow-y-auto px-4 py-3">
          <button type="button" onClick={() => { onClose(); onSearch(); }} className={cx(row, 'border-b border-line text-mist')}><span className="flex items-center gap-3"><SearchIcon />Search the catalogue</span></button>
          {(['automotive', 'marine'] as Division[]).map((d) => {
            const isOpen = expanded === d; const cols = catalogue ? menuColumns(catalogue, d) : [];
            return (
              <div key={d} className="border-b border-line">
                <button type="button" aria-expanded={isOpen} aria-controls={`m-${d}`} onClick={() => { setExpanded(isOpen ? null : d); setSub(null); }} className={row}>
                  <span className="font-display text-2xl uppercase tracking-wide">{d === 'automotive' ? 'Automotive' : 'Marine'}</span>
                  <ChevronDown className={cx('transition-transform', isOpen && 'rotate-180')} />
                </button>
                <div id={`m-${d}`} hidden={!isOpen} className="pb-3">
                  <Link to={`/${d}`} onClick={onClose} className="flex min-h-[48px] items-center px-3 text-accent">Overview</Link>
                  {(d === 'marine' ? MARINE_LINKS : AUTOMOTIVE_EXTRAS).map((l) => <Link key={l.to} to={l.to} onClick={onClose} className="flex min-h-[48px] items-center px-3 text-mist hover:text-snow">{l.label}</Link>)}
                  {!catalogue && <p className="px-3 py-2 text-sm text-mist">Loading the catalogue…</p>}
                  {cols.map(({ collection, children }) => {
                    const key = collection.id; const so = sub === key;
                    return (
                      <div key={key}>
                        <button type="button" aria-expanded={so} onClick={() => setSub(so ? null : key)} className="flex min-h-[48px] w-full items-center justify-between px-3 text-left">
                          <span>{collection.title.replace(/^Marine /, '')}</span><ChevronDown width={18} height={18} className={cx('transition-transform', so && 'rotate-180')} />
                        </button>
                        <div hidden={!so} className="ml-3 border-l border-line pl-3">
                          <Link to={`/collections/${collection.slug}`} onClick={onClose} className="flex min-h-[44px] items-center text-accent">View all ({collection.productCount})</Link>
                          {children.map((c) => <Link key={c.id} to={`/collections/${c.slug}`} onClick={onClose} className="flex min-h-[44px] items-center text-mist hover:text-snow">{c.title.replace(/^Marine /, '')}</Link>)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
          <ul className="py-3">
            {UTILITY_LINKS.map((l) => <li key={l.to}><Link to={l.to} onClick={onClose} className="flex min-h-[48px] items-center px-1 text-lg text-mist hover:text-snow">{l.label}</Link></li>)}
          </ul>
        </nav>
      </div>
    </div>
  );
}
