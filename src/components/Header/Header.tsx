import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import type { Division } from '../../types';
import { useCatalogueOptional } from '../../data/CatalogueContext';
import { UTILITY_LINKS } from '../../data/navigation';
import { MegaPanel } from '../MegaMenu/MegaMenu';
import { MobileDrawer } from '../MegaMenu/MobileDrawer';
import { SearchOverlay } from '../Search/SearchOverlay';
import { ChevronDown, Logo, MenuIcon, SearchIcon } from '../ui/Icons';
import { cx } from '../../lib/format';

const DIVISIONS: { id: Division; label: string }[] = [{ id: 'automotive', label: 'Automotive' }, { id: 'marine', label: 'Marine' }];

export function Header() {
  const catalogue = useCatalogueOptional();
  const location = useLocation();
  const [panel, setPanel] = useState<Division | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const wrapRef = useRef<HTMLElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});

  const closePanel = useCallback(() => setPanel(null), []);
  useEffect(() => { setPanel(null); setDrawer(false); }, [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!panel) return;
    const onDown = (e: MouseEvent) => { if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setPanel(null); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { const p = panel; setPanel(null); triggers.current[p]?.focus(); } };
    document.addEventListener('mousedown', onDown); document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [panel]);

  const hoverCapable = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(hover: hover) and (min-width: 1024px)').matches;
  const enter = (d: Division) => { if (!hoverCapable()) return; window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setPanel(d), 90); };
  const leave = () => { window.clearTimeout(timer.current); if (hoverCapable()) timer.current = window.setTimeout(() => setPanel(null), 160); };

  return (
    <>
      <header ref={wrapRef} onMouseLeave={leave} className={cx('site-header sticky top-0 z-50 border-b transition-colors duration-300', scrolled || panel ? 'border-line bg-ink/95 backdrop-blur-md' : 'border-transparent bg-ink/70 backdrop-blur-sm')}>
        <div className="hidden border-b border-line/60 lg:block">
          <div className="container-x flex h-9 items-center justify-between text-xs text-mist">
            <span>Sonvera Audio · demonstration website</span>
            <ul className="flex items-center gap-1">
              {UTILITY_LINKS.map((l) => <li key={l.to}><NavLink to={l.to} className={({ isActive }) => cx('inline-flex h-9 items-center px-3 hover:text-snow', isActive && 'text-snow')}>{l.label}</NavLink></li>)}
            </ul>
          </div>
        </div>
        <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <Link to="/" aria-label="Sonvera Audio, home" className="shrink-0"><Logo /></Link>
          <nav aria-label="Primary" className="hidden items-center gap-2 lg:flex">
            {DIVISIONS.map((d) => (
              <div key={d.id} onMouseEnter={() => enter(d.id)}>
                <button ref={(el) => { triggers.current[d.id] = el; }} type="button" aria-expanded={panel === d.id} aria-controls={`panel-${d.id}`} aria-haspopup="true" data-testid={`trigger-${d.id}`}
                  onClick={() => setPanel(panel === d.id ? null : d.id)}
                  onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setPanel(d.id); setTimeout(() => document.querySelector<HTMLElement>(`#panel-${d.id} a`)?.focus(), 30); } }}
                  className={cx('inline-flex min-h-[48px] items-center gap-1.5 px-5 font-display text-xl uppercase tracking-[0.14em] transition-colors hover:text-accent', panel === d.id && 'text-accent')}>
                  {d.label}<ChevronDown width={16} height={16} className={cx('transition-transform', panel === d.id && 'rotate-180')} />
                </button>
                {panel === d.id && (
                  <div id={`panel-${d.id}`} role="region" aria-label={`${d.label} menu`} data-division={d.id} className="absolute inset-x-0 top-full hidden max-h-[calc(100vh-7rem)] overflow-y-auto border-b border-line bg-ink shadow-2xl shadow-black/60 lg:block anim-panel" onMouseEnter={() => window.clearTimeout(timer.current)}>
                    <MegaPanel division={d.id} catalogue={catalogue} onNavigate={closePanel} />
                  </div>
                )}
              </div>
            ))}
            <Link to="/configurator" className="inline-flex min-h-[48px] items-center px-5 font-display text-xl uppercase tracking-[0.14em] hover:text-accent">Configurator</Link>
          </nav>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search" className="grid h-11 w-11 place-items-center rounded-full hover:bg-raise" data-testid="open-search"><SearchIcon /></button>
            <Link to="/dealers" className="hidden min-h-[44px] items-center rounded-full border border-snow/30 px-5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-snow hover:text-ink xl:inline-flex">Find a dealer</Link>
            <button type="button" onClick={() => setDrawer(true)} aria-label="Open menu" aria-expanded={drawer} aria-controls="mobile-drawer" className="grid h-11 w-11 place-items-center rounded-full hover:bg-raise lg:hidden" data-testid="open-menu"><MenuIcon /></button>
          </div>
        </div>
      </header>
      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} catalogue={catalogue} onSearch={() => setSearchOpen(true)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
