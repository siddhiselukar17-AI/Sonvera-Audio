import type { Collection, Division, Product } from '../types';

export interface Catalogue {
  products: Product[];
  collections: Collection[];
  byId: Map<string, Product>;
  bySlug: Map<string, Product>;
  collBySlug: Map<string, Collection>;
  children: Map<string, Collection[]>;
  inCollection: (id: string) => Product[];
}

export function buildCatalogue(products: Product[], collections: Collection[]): Catalogue {
  const byId = new Map(products.map((p) => [p.id, p]));
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const collBySlug = new Map(collections.map((c) => [c.slug, c]));
  const children = new Map<string, Collection[]>();
  for (const c of collections) if (c.parentId) { const a = children.get(c.parentId) ?? []; a.push(c); children.set(c.parentId, a); }
  const memo = new Map<string, Product[]>();
  const inCollection = (id: string) => {
    let r = memo.get(id);
    if (!r) { r = products.filter((p) => p.collectionIds.includes(id)); memo.set(id, r); }
    return r;
  };
  return { products, collections, byId, bySlug, collBySlug, children, inCollection };
}

let pending: Promise<Catalogue> | null = null;
/** Loads the generated catalogue in a separate chunk. Retries after a failure. */
export function loadCatalogue(): Promise<Catalogue> {
  if (!pending) {
    pending = Promise.all([import('./generated/products.json'), import('./generated/collections.json')])
      .then(([p, c]) => buildCatalogue(p.default as unknown as Product[], c.default as unknown as Collection[]))
      .catch((e) => { pending = null; throw e; });
  }
  return pending;
}

export const DIVISION_LABEL: Record<Division, string> = { automotive: 'Automotive', marine: 'Marine' };

/** Category collections that have at least one product, with their non-empty children. Used by menus. */
export interface MenuColumn { collection: Collection; children: Collection[] }
export function menuColumns(cat: Catalogue, division: Division): MenuColumn[] {
  return cat.collections
    .filter((c) => c.division === division && c.kind === 'category' && c.productCount > 0)
    .map((c) => ({ collection: c, children: (cat.children.get(c.id) ?? []).filter((x) => x.productCount > 0) }));
}
