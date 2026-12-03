import { useMemo } from 'react';
import { buildSearchIndex, type SearchIndex } from '../lib/search';
import { useCatalogueOptional } from '../data/CatalogueContext';
import { NEWS } from '../data/content/news';
import { BLOG } from '../data/content/blog';

export function useSearchIndex(): SearchIndex | null {
  const cat = useCatalogueOptional();
  return useMemo(() => (cat ? buildSearchIndex({ products: cat.products, collections: cat.collections, news: NEWS, blog: BLOG }) : null), [cat]);
}
