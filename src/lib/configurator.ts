import type { Catalogue } from '../data/catalogue';
import { PACKS, type VehicleModel } from '../data/content/site';
import type { Product } from '../types';

export interface PackItem { role: string; product: Product }

function hashStr(s: string) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

function choose(list: Product[], seed: number): Product | undefined {
  if (!list.length) return undefined;
  const sorted = [...list].sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }));
  return sorted[seed % sorted.length];
}

/** Deterministic pack for a vehicle: the same make, model and year always gives the same parts. */
export function recommendPack(cat: Catalogue, make: string, model: VehicleModel, year: number): { pack: (typeof PACKS)[keyof typeof PACKS]; items: PackItem[] } {
  const pack = PACKS[model.tier];
  const seed = hashStr(`${make}|${model.name}|${year}`);
  const from = (id: string, pred: (p: Product) => boolean = () => true) => cat.inCollection(id).filter(pred);
  const items: PackItem[] = [];
  const add = (role: string, p: Product | undefined) => { if (p) items.push({ role, product: p }); };
  if (model.tier === 'essential') {
    add('Front speakers', choose(from('auto-speakers-lumen', (p) => p.facets.productType === 'Kit'), seed));
    add('Amplifier', choose(from('auto-amplifiers-lumen'), seed >>> 3));
    add('Bass', choose(from('auto-subwoofer-boxes-lumen'), seed >>> 5));
  } else if (model.tier === 'reference') {
    add('Front speakers', choose(from('auto-speakers-aria-ii', (p) => p.facets.productType === 'Kit' || p.facets.productType === 'Coaxial'), seed));
    add('DSP amplifier', choose(from('auto-dsp-amplifiers-vector'), seed >>> 3));
    add('Bass', choose(from('auto-subwoofers-aria-ii'), seed >>> 5));
  } else {
    add('Front speakers', choose(from('auto-speakers-zenith', (p) => p.facets.productType === 'Kit' || p.facets.productType === 'Coaxial' || p.facets.productType === 'Woofer'), seed));
    add('Amplifier', choose(from('auto-amplifiers-zenith'), seed >>> 3));
    add('Processor', choose(from('auto-processors-pulse'), seed >>> 4));
    add('Bass', choose(from('auto-subwoofers-aria-ii'), seed >>> 5));
  }
  return { pack, items };
}
