import { useRef, type ReactNode } from 'react';
import { useDialog } from '../../hooks/useFocusTrap';
import { Button } from '../ui/Button';
import { CloseIcon } from '../ui/Icons';

/** Bottom sheet used for filters below the lg breakpoint. */
export function FilterSheet({ open, onClose, resultCount, children }: { open: boolean; onClose: () => void; resultCount: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useDialog(ref, open, onClose);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] lg:hidden" role="presentation">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} aria-hidden="true" />
      <div ref={ref} role="dialog" aria-modal="true" aria-label="Filters" tabIndex={-1} className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-3xl border-t border-line bg-surface anim-fade-up">
        <div className="flex items-center justify-between px-5 pt-4">
          <span className="mx-auto h-1 w-10 rounded-full bg-line" aria-hidden="true" />
          <button type="button" onClick={onClose} aria-label="Close filters" className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full hover:bg-raise"><CloseIcon /></button>
        </div>
        <div className="scroll-thin flex-1 overflow-y-auto px-5 pb-4 pt-4">{children}</div>
        <div className="border-t border-line p-4"><Button className="w-full" onClick={onClose}>Show {resultCount} {resultCount === 1 ? 'result' : 'results'}</Button></div>
      </div>
    </div>
  );
}
