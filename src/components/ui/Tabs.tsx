import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../../lib/format';

export interface TabDef { id: string; label: string; content: ReactNode }
export function Tabs({ tabs, initial }: { tabs: TabDef[]; initial?: string }) {
  const uid = useId();
  const [active, setActive] = useState(initial ?? tabs[0]?.id);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const onKey = (e: KeyboardEvent, i: number) => {
    let n = i;
    if (e.key === 'ArrowRight') n = (i + 1) % tabs.length; else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length; else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = tabs.length - 1; else return;
    e.preventDefault(); setActive(tabs[n].id); refs.current[tabs[n].id]?.focus();
  };
  return (
    <div>
      <div role="tablist" aria-label="Product information" className="flex gap-1 overflow-x-auto border-b border-line scroll-thin">
        {tabs.map((t, i) => (
          <button key={t.id} ref={(el) => { refs.current[t.id] = el; }} role="tab" id={`${uid}-tab-${t.id}`} aria-selected={active === t.id} aria-controls={`${uid}-panel-${t.id}`} tabIndex={active === t.id ? 0 : -1}
            onClick={() => setActive(t.id)} onKeyDown={(e) => onKey(e, i)}
            className={cx('relative whitespace-nowrap px-5 py-4 font-display text-lg uppercase tracking-wider transition-colors min-h-[48px]', active === t.id ? 'text-snow after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-accent' : 'text-mist hover:text-snow')}>
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t) => <div key={t.id} role="tabpanel" id={`${uid}-panel-${t.id}`} aria-labelledby={`${uid}-tab-${t.id}`} hidden={active !== t.id} className="pt-8">{active === t.id && t.content}</div>)}
    </div>
  );
}
