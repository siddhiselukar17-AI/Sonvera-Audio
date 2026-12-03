import { SORT_OPTIONS } from '../../lib/filters';
import type { SortKey } from '../../types';

export function SortSelect({ value, onChange, hasPower, hasSize }: { value: SortKey; onChange: (v: SortKey) => void; hasPower: boolean; hasSize: boolean }) {
  const opts = SORT_OPTIONS.filter((o) => (o.value.startsWith('power') ? hasPower : o.value.startsWith('size') ? hasSize : true));
  return (
    <div className="flex items-center gap-3">
      <label htmlFor="sort" className="text-sm text-mist">Sort by</label>
      <select id="sort" className="field !min-h-[44px] !w-auto !py-2 pr-8" value={value} onChange={(e) => onChange(e.target.value as SortKey)}>
        {opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}
