import { describe, expect, it } from 'vitest';
import { recommendPack } from './configurator';
import { VEHICLES } from '../data/content/site';
import { catalogue } from '../test/utils';

describe('recommendPack', () => {
  it('is deterministic and gives real products for every vehicle in the data', () => {
    for (const [make, models] of Object.entries(VEHICLES)) for (const m of models) {
      const a = recommendPack(catalogue, make, m, m.to); const b = recommendPack(catalogue, make, m, m.to);
      expect(a.items.map((i) => i.product.id)).toEqual(b.items.map((i) => i.product.id));
      expect(a.items.length).toBeGreaterThanOrEqual(3);
      expect(new Set(a.items.map((i) => i.product.id)).size).toBe(a.items.length);
    }
  });
});
