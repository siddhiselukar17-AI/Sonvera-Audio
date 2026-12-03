import { useId, useState, type ReactNode } from 'react';
import { ChevronDown } from './Icons';
import { cx } from '../../lib/format';

export function AccordionItem({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="border-b border-line">
      <h3 className="!font-sans !normal-case !tracking-normal">
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="flex w-full min-h-[56px] items-center justify-between gap-4 py-4 text-left text-base font-semibold">
          <span>{title}</span><ChevronDown className={cx('shrink-0 transition-transform duration-300', open && 'rotate-180')} />
        </button>
      </h3>
      <div id={id} role="region" hidden={!open} className="pb-5 text-mist">{children}</div>
    </div>
  );
}
