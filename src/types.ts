export type Division = 'automotive' | 'marine';
export type ProductLayout = 'engineered' | 'accessory';
export type FacetKey = 'class' | 'rms' | 'size' | 'impedance' | 'productType';
export type SortKey = 'featured' | 'name-asc' | 'name-desc' | 'power-desc' | 'power-asc' | 'size-asc' | 'size-desc' | 'newest';

export type ArtKind =
  | 'speaker' | 'tweeter' | 'coaxial' | 'subwoofer' | 'box' | 'amp' | 'dsp' | 'processor'
  | 'source' | 'harness' | 'cable' | 'remote' | 'grille' | 'ring' | 'kit' | 'apparel' | 'flag';

export interface SpecRow { label: string; value: string }
export interface SpecGroup { title: string; rows: SpecRow[] }
export interface Technology { title: string; text: string }

export interface ProductFacets {
  class?: string;
  rms?: number;
  size?: number;
  impedance?: string;
  productType?: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  series: string | null;
  division: Division;
  categoryId: string;
  categoryTitle: string;
  subcategory: string | null;
  collectionIds: string[];
  layout: ProductLayout;
  tagline: string;
  summary: string;
  description: string[];
  specGroups: SpecGroup[];
  highlights: string[];
  technologies: Technology[];
  facets: ProductFacets;
  compat: string[];
  relatedIds: string[];
  art: { kind: ArtKind; palette: number; seed: number };
  releasedAt: string;
  featured: boolean;
}

export interface FacetDef { key: FacetKey; label: string }

export interface Collection {
  id: string;
  slug: string;
  division: Division;
  parentId: string | null;
  kind: 'category' | 'series' | 'subcategory';
  title: string;
  blurb: string;
  facets: FacetDef[];
  productCount: number;
  palette: number;
  art: ArtKind;
}

export interface NewsItem {
  slug: string; title: string; date: string; category: 'Automotive' | 'Marine' | 'Company';
  excerpt: string; body: string[]; palette: number;
}
export interface BlogPost {
  slug: string; title: string; date: string; author: string; readMinutes: number;
  excerpt: string; body: { heading?: string; text: string }[]; tag: string; palette: number;
}
export interface Dealer {
  id: string; name: string; city: string; country: string; region: string; address: string; phone: string; division: Division | 'both';
}
export interface Distributor { region: string; country: string; company: string; city: string; coverage: string }
