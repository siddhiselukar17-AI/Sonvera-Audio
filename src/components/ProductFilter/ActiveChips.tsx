import type { FacetDef, FacetKey } from '../../types';
import { facetLabel, type FacetSelection } from '../../lib/filters';
import { CloseIcon } from '../ui/Icons';

export function ActiveChips({ defs, selection, onRemove, onReset }: { defs: FacetDef[]; selection: FacetSelection; onRemove: (k: FacetKey, v: string) => void; onReset: () => void }) {
  const chips = defs.flatMap((d) => (selection[d.key] ?? []).map((v) => ({ key: d.key, value: v, label: `${d.label}: ${facetLabel(d.key, v)}` })));
  if (!chips.length) return null;
  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Active filters">
      {chips.map((c) => (
        <li key={`${c.key}-${c.value}`}>
          <button type="button" onClick={() => onRemove(c.key, c.value)} className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-accent/50 bg-accent-soft px-4 text-sm hover:border-accent" aria-label={`Remove filter ${c.label}`}>
            {c.label}<CloseIcon width={14} height={14} />
          </button>
        </li>
      ))}
      <li><button type="button" onClick={onReset} className="min-h-[40px] px-2 text-sm text-mist underline underline-offset-4 hover:text-snow">Clear all</button></li>
    </ul>
  );
}
