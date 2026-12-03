import type { FacetKey, Product, SortKey } from '../types';

export const PAGE_SIZE = 24;
export const FACET_KEYS: FacetKey[] = ['productType', 'class', 'size', 'rms', 'impedance'];
export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'name-asc', label: 'Name A-Z' },
  { value: 'name-desc', label: 'Name Z-A' },
  { value: 'power-desc', label: 'Power: high to low' },
  { value: 'power-asc', label: 'Power: low to high' },
  { value: 'size-asc', label: 'Size: small to large' },
  { value: 'size-desc', label: 'Size: large to small' },
  { value: 'newest', label: 'Newest' },
];
const SORT_VALUES = new Set(SORT_OPTIONS.map((o) => o.value));

export type FacetSelection = Partial<Record<FacetKey, string[]>>;
export interface FilterState { facets: FacetSelection; sort: SortKey; page: number }

export function parseFilterState(params: URLSearchParams): FilterState {
  const facets: FacetSelection = {};
  for (const key of FACET_KEYS) {
    const raw = params.get(key);
    if (raw) { const vals = raw.split(',').map((s) => s.trim()).filter(Boolean); if (vals.length) facets[key] = vals; }
  }
  const sortRaw = params.get('sort') as SortKey | null;
  const page = Math.max(1, parseInt(params.get('page') ?? '1', 10) || 1);
  return { facets, sort: sortRaw && SORT_VALUES.has(sortRaw) ? sortRaw : 'featured', page };
}

export function serializeFilterState(state: FilterState): URLSearchParams {
  const p = new URLSearchParams();
  for (const key of FACET_KEYS) { const v = state.facets[key]; if (v && v.length) p.set(key, v.join(',')); }
  if (state.sort !== 'featured') p.set('sort', state.sort);
  if (state.page > 1) p.set('page', String(state.page));
  return p;
}

export function facetValue(p: Product, key: FacetKey): string | undefined {
  const v = p.facets[key];
  return v === undefined ? undefined : String(v);
}
export function facetLabel(key: FacetKey, value: string): string {
  if (key === 'rms') return `${value} W`;
  if (key === 'size') return `${value} in`;
  return value;
}

export function facetOptions(products: Product[], key: FacetKey): { value: string; label: string }[] {
  const set = new Set<string>();
  for (const p of products) { const v = facetValue(p, key); if (v !== undefined) set.add(v); }
  const arr = [...set];
  const numeric = key === 'rms' || key === 'size';
  arr.sort((a, b) => (numeric ? Number(a) - Number(b) : a.localeCompare(b)));
  return arr.map((value) => ({ value, label: facetLabel(key, value) }));
}

export function matches(p: Product, facets: FacetSelection, skip?: FacetKey): boolean {
  for (const key of FACET_KEYS) {
    if (key === skip) continue;
    const sel = facets[key];
    if (!sel || !sel.length) continue;
    const v = facetValue(p, key);
    if (v === undefined || !sel.includes(v)) return false;
  }
  return true;
}
export const applyFilters = (products: Product[], facets: FacetSelection) => products.filter((p) => matches(p, facets));

/** counts for each option of `key`, honouring every other active facet */
export function facetCounts(products: Product[], facets: FacetSelection, key: FacetKey): Map<string, number> {
  const m = new Map<string, number>();
  for (const p of products) {
    if (!matches(p, facets, key)) continue;
    const v = facetValue(p, key);
    if (v !== undefined) m.set(v, (m.get(v) ?? 0) + 1);
  }
  return m;
}

const num = (n: number | undefined, missing: number) => (n === undefined ? missing : n);
export function sortProducts(list: Product[], sort: SortKey): Product[] {
  const a = [...list];
  const byName = (x: Product, y: Product) => x.name.localeCompare(y.name, 'en', { numeric: true });
  switch (sort) {
    case 'name-asc': return a.sort(byName);
    case 'name-desc': return a.sort((x, y) => byName(y, x));
    case 'power-desc': return a.sort((x, y) => num(y.facets.rms, -1) - num(x.facets.rms, -1) || byName(x, y));
    case 'power-asc': return a.sort((x, y) => num(x.facets.rms, Infinity) - num(y.facets.rms, Infinity) || byName(x, y));
    case 'size-asc': return a.sort((x, y) => num(x.facets.size, Infinity) - num(y.facets.size, Infinity) || byName(x, y));
    case 'size-desc': return a.sort((x, y) => num(y.facets.size, -1) - num(x.facets.size, -1) || byName(x, y));
    case 'newest': return a.sort((x, y) => y.releasedAt.localeCompare(x.releasedAt) || byName(x, y));
    default: return a.sort((x, y) => Number(y.featured) - Number(x.featured) || byName(x, y));
  }
}

export function paginate<T>(items: T[], page: number, size = PAGE_SIZE) {
  const pages = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(Math.max(1, page), pages);
  return { items: items.slice((current - 1) * size, current * size), page: current, pages, total: items.length };
}
