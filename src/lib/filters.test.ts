import { describe, expect, it } from 'vitest';
import { applyFilters, facetCounts, facetOptions, paginate, parseFilterState, serializeFilterState, sortProducts } from './filters';
import { catalogue } from '../test/utils';

const amps = catalogue.inCollection('auto-amplifiers');
const subs = catalogue.inCollection('auto-subwoofers');

describe('filter state in the URL', () => {
  it('round-trips', () => {
    const s = { facets: { class: ['D-Class'], rms: ['520', '1000'] }, sort: 'power-desc' as const, page: 3 };
    expect(parseFilterState(serializeFilterState(s))).toEqual(s);
  });
  it('ignores junk sort values and bad pages', () => {
    const p = parseFilterState(new URLSearchParams('sort=hack&page=-4&rms='));
    expect(p.sort).toBe('featured'); expect(p.page).toBe(1); expect(p.facets).toEqual({});
  });
  it('omits defaults', () => expect(serializeFilterState({ facets: {}, sort: 'featured', page: 1 }).toString()).toBe(''));
});

describe('applying filters', () => {
  it('ORs within a group and ANDs across groups', () => {
    const classes = facetOptions(amps, 'class').map((o) => o.value);
    expect(classes.length).toBeGreaterThan(1);
    const one = applyFilters(amps, { class: [classes[0]] });
    const two = applyFilters(amps, { class: [classes[0], classes[1]] });
    expect(two.length).toBeGreaterThanOrEqual(one.length);
    expect(one.every((p) => p.facets.class === classes[0])).toBe(true);
    const rms = one[0].facets.rms!;
    const both = applyFilters(amps, { class: [classes[0]], rms: [String(rms)] });
    expect(both.every((p) => p.facets.class === classes[0] && p.facets.rms === rms)).toBe(true);
  });
  it('returns everything with no filters and nothing for an impossible one', () => {
    expect(applyFilters(amps, {})).toHaveLength(amps.length);
    expect(applyFilters(amps, { rms: ['-1'] })).toHaveLength(0);
  });
  it('counts options while honouring the other facets', () => {
    const counts = facetCounts(amps, {}, 'class');
    expect([...counts.values()].reduce((a, b) => a + b, 0)).toBe(amps.length);
  });
});

describe('sorting', () => {
  it('sorts by name both ways', () => {
    const a = sortProducts(subs, 'name-asc').map((p) => p.name); const d = sortProducts(subs, 'name-desc').map((p) => p.name);
    expect(a).toEqual([...d].reverse());
  });
  it('sorts by power with missing values last', () => {
    const r = sortProducts(subs, 'power-desc').map((p) => p.facets.rms ?? -1);
    expect(r).toEqual([...r].sort((x, y) => y - x));
    const lo = sortProducts(subs, 'power-asc').map((p) => p.facets.rms!);
    expect(lo).toEqual([...lo].sort((x, y) => x - y));
  });
  it('sorts by size and by newest', () => {
    const s = sortProducts(subs, 'size-asc').map((p) => p.facets.size!); expect(s).toEqual([...s].sort((x, y) => x - y));
    const n = sortProducts(subs, 'newest').map((p) => p.releasedAt); expect(n).toEqual([...n].sort().reverse());
  });
  it('does not mutate its input', () => { const copy = [...subs]; sortProducts(subs, 'name-desc'); expect(subs).toEqual(copy); });
});

describe('pagination', () => {
  it('slices and clamps', () => {
    const all = catalogue.products;
    const p1 = paginate(all, 1); expect(p1.items).toHaveLength(24); expect(p1.pages).toBe(Math.ceil(all.length / 24));
    expect(paginate(all, 999).page).toBe(p1.pages);
    expect(paginate([], 1)).toMatchObject({ pages: 1, total: 0 });
  });
});
