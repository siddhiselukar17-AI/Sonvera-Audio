import { describe, expect, it } from 'vitest';
import { buildSearchIndex, groupHits, search } from './search';
import { catalogue } from '../test/utils';
import { NEWS } from '../data/content/news';
import { BLOG } from '../data/content/blog';

const index = buildSearchIndex({ products: catalogue.products, collections: catalogue.collections, news: NEWS, blog: BLOG });

describe('search', () => {
  it('returns nothing for an empty query', () => expect(search(index, '   ')).toEqual([]));
  it('finds a product by exact name, with or without punctuation', () => {
    const p = catalogue.products.find((x) => x.layout === 'engineered')!;
    expect(search(index, p.name)[0].id).toBe(p.id);
    expect(search(index, p.name.replace(/-/g, ' '))[0].id).toBe(p.id);
  });
  it('finds products by SKU and by series', () => {
    const p = catalogue.products[10];
    expect(search(index, p.sku)[0].id).toBe(p.id);
    const z = groupHits(search(index, 'zenith', 500));
    expect(z.product.length).toBeGreaterThan(5);
  });
  it('requires every word to match', () => {
    const both = search(index, 'marine speaker', 500).filter((h) => h.type === 'product');
    expect(both.length).toBeGreaterThan(0);
    expect(search(index, 'zzzqqq nonexistent')).toEqual([]);
  });
  it('matches news and blog and ranks products first for product names', () => {
    expect(groupHits(search(index, 'warranty', 100)).news.length).toBeGreaterThan(0);
    expect(search(index, 'harness')[0].type).toBe('product');
  });
  it('never indexes empty collections', () => expect(search(index, 'miscellaneous').some((h) => h.type === 'collection')).toBe(false));
});
