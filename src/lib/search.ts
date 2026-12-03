import type { BlogPost, Collection, NewsItem, Product } from '../types';
import { compact, normalize } from './format';

export type HitType = 'product' | 'collection' | 'news' | 'blog';
export interface SearchHit { type: HitType; id: string; title: string; subtitle: string; href: string; score: number }
interface Entry { hit: Omit<SearchHit, 'score'>; name: string; nameCompact: string; primary: string; secondary: string; typeBoost: number }
export interface SearchIndex { entries: Entry[] }

const tokens = (q: string) => normalize(q).split(/[^a-z0-9]+/).filter(Boolean);

export function buildSearchIndex(d: { products: Product[]; collections: Collection[]; news: NewsItem[]; blog: BlogPost[] }): SearchIndex {
  const entries: Entry[] = [];
  for (const p of d.products) {
    const specs = p.specGroups.flatMap((g) => g.rows.map((r) => `${r.label} ${r.value}`)).join(' ');
    entries.push({
      hit: { type: 'product', id: p.id, title: p.name, subtitle: `${p.categoryTitle}${p.series ? ' · ' + p.series : ''} · ${p.sku}`, href: `/product/${p.slug}` },
      name: normalize(p.name), nameCompact: compact(p.name),
      primary: normalize(`${p.name} ${p.sku} ${p.series ?? ''} ${p.categoryTitle} ${p.subcategory ?? ''} ${p.division} ${p.tagline}`) ,
      secondary: normalize(`${p.summary} ${p.compat.join(' ')} ${specs} ${p.highlights.join(' ')}`), typeBoost: 0,
    });
  }
  for (const c of d.collections) {
    if (!c.productCount) continue;
    entries.push({ hit: { type: 'collection', id: c.id, title: c.title, subtitle: `Collection · ${c.productCount} products`, href: `/collections/${c.slug}` }, name: normalize(c.title), nameCompact: compact(c.title), primary: normalize(`${c.title} ${c.division}`), secondary: normalize(c.blurb), typeBoost: -5 });
  }
  for (const n of d.news) entries.push({ hit: { type: 'news', id: n.slug, title: n.title, subtitle: `News · ${n.category}`, href: `/news/${n.slug}` }, name: normalize(n.title), nameCompact: compact(n.title), primary: normalize(`${n.title} ${n.category}`), secondary: normalize(`${n.excerpt} ${n.body.join(' ')}`), typeBoost: -10 });
  for (const b of d.blog) entries.push({ hit: { type: 'blog', id: b.slug, title: b.title, subtitle: `Blog · ${b.tag}`, href: `/blog/${b.slug}` }, name: normalize(b.title), nameCompact: compact(b.title), primary: normalize(`${b.title} ${b.tag}`), secondary: normalize(`${b.excerpt} ${b.body.map((s) => s.text).join(' ')}`), typeBoost: -10 });
  return { entries };
}

export function search(index: SearchIndex, query: string, limit = 100): SearchHit[] {
  const q = normalize(query).trim();
  if (!q) return [];
  const toks = tokens(q);
  const qc = compact(q);
  const out: SearchHit[] = [];
  for (const e of index.entries) {
    const primaryC = compact(e.primary); const secondaryC = compact(e.secondary);
    let ok = true; let score = e.typeBoost;
    for (const t of toks) {
      if (primaryC.includes(t)) score += e.name.includes(t) ? 18 : 10;
      else if (secondaryC.includes(t)) score += 3;
      else { ok = false; break; }
    }
    if (!ok) continue;
    if (e.nameCompact === qc) score += 120;
    else if (e.nameCompact.startsWith(qc)) score += 70;
    else if (e.nameCompact.includes(qc)) score += 40;
    out.push({ ...e.hit, score });
  }
  return out.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, limit);
}

export function groupHits(hits: SearchHit[]): Record<HitType, SearchHit[]> {
  const g: Record<HitType, SearchHit[]> = { product: [], collection: [], news: [], blog: [] };
  for (const h of hits) g[h.type].push(h);
  return g;
}
