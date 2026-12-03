import { useMemo, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Pagination } from '../components/ui/Pagination';
import { EmptyState } from '../components/ui/EmptyState';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { SearchIcon } from '../components/ui/Icons';
import { useCatalogue } from '../data/CatalogueContext';
import { NEWS } from '../data/content/news';
import { BLOG } from '../data/content/blog';
import { buildSearchIndex, groupHits, search } from '../lib/search';
import { paginate } from '../lib/filters';
import { pluralize } from '../lib/format';

export default function SearchPage() {
  const cat = useCatalogue();
  const [params, setParams] = useSearchParams();
  const q = (params.get('q') ?? '').trim();
  const page = Math.max(1, parseInt(params.get('page') ?? '1', 10) || 1);
  const [draft, setDraft] = useState(q);
  const index = useMemo(() => buildSearchIndex({ products: cat.products, collections: cat.collections, news: NEWS, blog: BLOG }), [cat]);
  const hits = useMemo(() => search(index, q, 500), [index, q]);
  const groups = useMemo(() => groupHits(hits), [hits]);
  const productHits = groups.product.map((h) => cat.byId.get(h.id)!).filter(Boolean);
  const pg = paginate(productHits, page);
  const submit = (e: FormEvent) => { e.preventDefault(); const v = draft.trim(); setParams(v ? { q: v } : {}); };
  const article = (h: { href: string; title: string; subtitle: string }) => <li key={h.href}><Link to={h.href} className="flex min-h-[56px] flex-col justify-center rounded-xl border border-line px-5 py-3 hover:border-accent"><span className="font-medium">{h.title}</span><span className="text-xs text-mist">{h.subtitle}</span></Link></li>;
  return (
    <>
      <Seo title={q ? `Search: ${q}` : 'Search'} description="Search the Sonvera catalogue, collections, news and blog." />
      <PageHero eyebrow="Search" title={q ? `Results for “${q}”` : 'Search the catalogue'} crumbs={[{ label: 'Home', to: '/' }, { label: 'Search' }]}>
        <form onSubmit={submit} role="search" className="flex w-full max-w-2xl gap-3">
          <label htmlFor="page-search" className="sr-only">Search</label>
          <input id="page-search" type="search" className="field" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Series, product type or SKU" />
          <button type="submit" className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold uppercase tracking-widest text-ink"><SearchIcon width={18} height={18} />Search</button>
        </form>
      </PageHero>
      <section className="container-x py-12">
        {!q && (
          <div><p className="lead">Try one of these, or browse by collection.</p>
            <ul className="mt-6 flex flex-wrap gap-2">{['zenith', 'subwoofer', 'marine speaker', 'harness', 'amplifier', 'processor', 'grille'].map((s) => <li key={s}><Link to={`/search?q=${encodeURIComponent(s)}`} className="inline-flex min-h-[44px] items-center rounded-full border border-line px-5 text-sm hover:border-accent">{s}</Link></li>)}</ul>
            <p className="mt-8"><Link to="/collections" className="text-accent underline">Browse all collections</Link></p></div>
        )}
        {q && hits.length === 0 && <EmptyState title={`No results for “${q}”`}><p>Check the spelling, try a series name such as Zenith or Lumen, or a product type such as subwoofer.</p><p className="mt-3"><Link className="text-accent underline" to="/collections">Browse all collections</Link></p></EmptyState>}
        {q && hits.length > 0 && (
          <div className="space-y-16">
            <p role="status" aria-live="polite" className="text-sm text-mist" data-testid="search-count">{pluralize(hits.length, 'result')}: {pluralize(groups.product.length, 'product')}, {pluralize(groups.collection.length, 'collection')}, {pluralize(groups.news.length + groups.blog.length, 'article')}</p>
            {productHits.length > 0 && <div><h2 className="h-card mb-6">Products</h2><ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{pg.items.map((p) => <li key={p.id}><ProductCard product={p} /></li>)}</ul><div className="mt-10"><Pagination page={pg.page} pages={pg.pages} onChange={(n) => setParams({ q, page: String(n) })} /></div></div>}
            {groups.collection.length > 0 && <div><h2 className="h-card mb-6">Collections</h2><ul className="grid gap-3 md:grid-cols-2">{groups.collection.map(article)}</ul></div>}
            {groups.news.length + groups.blog.length > 0 && <div><h2 className="h-card mb-6">News and blog</h2><ul className="grid gap-3 md:grid-cols-2">{[...groups.news, ...groups.blog].map(article)}</ul></div>}
          </div>
        )}
      </section>
    </>
  );
}
