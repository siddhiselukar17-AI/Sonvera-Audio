import type { FacetDef, FacetKey, Product } from '../../types';
import { facetCounts, facetOptions, type FacetSelection } from '../../lib/filters';

interface Props { defs: FacetDef[]; products: Product[]; selection: FacetSelection; onToggle: (key: FacetKey, value: string) => void; onReset: () => void; idPrefix?: string }

export function FilterPanel({ defs, products, selection, onToggle, onReset, idPrefix = 'f' }: Props) {
  const active = Object.values(selection).reduce((n, a) => n + (a?.length ?? 0), 0);
  if (!defs.length) return <p className="text-sm text-mist">No filters are available for this collection.</p>;
  return (
    <div className="space-y-7">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl">Filters</h2>
        <button type="button" onClick={onReset} disabled={!active} className="text-sm text-accent underline underline-offset-4 disabled:opacity-40 disabled:no-underline">Reset</button>
      </div>
      {defs.map((d) => {
        const options = facetOptions(products, d.key);
        if (options.length < 1) return null;
        const counts = facetCounts(products, selection, d.key);
        return (
          <fieldset key={d.key} className="min-w-0">
            <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-mist">{d.label}</legend>
            <ul className="space-y-1">
              {options.map((o) => {
                const checked = selection[d.key]?.includes(o.value) ?? false;
                const count = counts.get(o.value) ?? 0;
                const id = `${idPrefix}-${d.key}-${o.value.replace(/\W+/g, '_')}`;
                return (
                  <li key={o.value}>
                    <label htmlFor={id} className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg px-2 text-sm hover:bg-raise ${!checked && count === 0 ? 'opacity-45' : ''}`}>
                      <input id={id} type="checkbox" checked={checked} onChange={() => onToggle(d.key, o.value)} className="h-6 w-6 accent-[var(--accent)]" />
                      <span className="flex-1">{o.label}</span>
                      <span className="text-xs text-mist tabular-nums" aria-label={`${count} products`}>{count}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        );
      })}
    </div>
  );
}
