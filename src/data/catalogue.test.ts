import { describe, expect, it } from 'vitest';
import { catalogue } from '../test/utils';
import { NEWS } from './content/news';
import { BLOG } from './content/blog';
import { menuColumns } from './catalogue';

const { products, collections } = catalogue;
const EMPTY = ['auto-accessories-provided', 'auto-amplifiers-accessories', 'auto-dsp-amplifiers-accessories', 'auto-dsp-amplifiers-lumen', 'auto-processors-accessories', 'marine-range', 'miscellaneous'];

describe('catalogue integrity', () => {
  it('has 282 products and 51 collections', () => { expect(products).toHaveLength(282); expect(collections).toHaveLength(51); });
  it('has unique ids, slugs, names and SKUs', () => {
    for (const key of ['id', 'slug', 'name', 'sku'] as const) expect(new Set(products.map((p) => p[key])).size).toBe(products.length);
    expect(new Set(collections.map((c) => c.slug)).size).toBe(collections.length);
  });
  it('every product belongs to real, non-empty collections', () => {
    for (const p of products) { expect(p.collectionIds.length).toBeGreaterThan(0); for (const id of p.collectionIds) { expect(catalogue.collBySlug.has(id)).toBe(true); expect(EMPTY).not.toContain(id); } }
  });
  it('keeps exactly the seven empty collections empty and routable', () => {
    expect(collections.filter((c) => c.productCount === 0).map((c) => c.id).sort()).toEqual([...EMPTY].sort());
    for (const id of EMPTY) expect(catalogue.inCollection(id)).toHaveLength(0);
  });
  it('productCount matches membership', () => { for (const c of collections) expect(catalogue.inCollection(c.id)).toHaveLength(c.productCount); });
  it('related ids resolve, exclude the product itself and are never empty', () => {
    for (const p of products) { expect(p.relatedIds.length).toBeGreaterThan(0); for (const id of p.relatedIds) { expect(catalogue.byId.has(id)).toBe(true); expect(id).not.toBe(p.id); } }
  });
  it('supports products with and without specification tables', () => {
    const eng = products.filter((p) => p.layout === 'engineered'); const acc = products.filter((p) => p.layout === 'accessory');
    expect(eng.length).toBeGreaterThan(100); expect(acc.length).toBeGreaterThan(100);
    for (const p of eng) { expect(p.specGroups.length).toBeGreaterThan(0); for (const g of p.specGroups) expect(g.rows.length).toBeGreaterThan(0); }
    for (const p of acc) expect(p.specGroups).toEqual([]);
  });
  it('has a facet for every filter a collection declares', () => {
    for (const c of collections.filter((x) => x.productCount > 0 && x.facets.length)) {
      for (const f of c.facets) expect(catalogue.inCollection(c.id).some((p) => p.facets[f.key] !== undefined), `${c.id} ${f.key}`).toBe(true);
    }
  });
  it('contains no reference brand or series names', () => {
    const blob = JSON.stringify([products, collections]).toLowerCase();
    for (const bad of ['audison', 'elettromedia', 'thesis', 'voce', 'forza', 'prima', 'armonia', 'zendesk']) expect(blob.includes(bad), bad).toBe(false);
  });
  it('menus list only non-empty collections', () => {
    for (const d of ['automotive', 'marine'] as const) for (const col of menuColumns(catalogue, d)) { expect(col.collection.productCount).toBeGreaterThan(0); col.children.forEach((c) => expect(c.productCount).toBeGreaterThan(0)); }
  });
});

describe('editorial content', () => {
  it('has 24 news articles and 8 blog posts with unique slugs', () => {
    expect(NEWS).toHaveLength(24); expect(BLOG).toHaveLength(8);
    expect(new Set(NEWS.map((n) => n.slug)).size).toBe(24); expect(new Set(BLOG.map((n) => n.slug)).size).toBe(8);
    for (const n of NEWS) { expect(n.body.length).toBeGreaterThan(0); expect(Number.isNaN(new Date(n.date).getTime())).toBe(false); }
  });
});
