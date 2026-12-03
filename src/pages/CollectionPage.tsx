import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Pagination } from '../components/ui/Pagination';
import { EmptyState } from '../components/ui/EmptyState';
import { ButtonLink } from '../components/ui/Button';
import { FilterIcon } from '../components/ui/Icons';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { FilterPanel } from '../components/ProductFilter/FilterPanel';
import { FilterSheet } from '../components/ProductFilter/FilterSheet';
import { SortSelect } from '../components/ProductFilter/SortSelect';
import { ActiveChips } from '../components/ProductFilter/ActiveChips';
import { useCatalogue } from '../data/CatalogueContext';
import { applyFilters, paginate, parseFilterState, serializeFilterState, sortProducts, type FilterState } from '../lib/filters';
import { pluralize } from '../lib/format';
import { useDivisionTheme } from '../hooks/useDivisionTheme';
import type { FacetKey, SortKey } from '../types';
import NotFound from './NotFound';

export default function CollectionPage() {
  const { slug } = useParams();
  return <CollectionView key={slug} slug={slug} />;
}

function CollectionView({ slug }: { slug: string | undefined }) {
  const cat = useCatalogue();
  const collection = slug ? cat.collBySlug.get(slug) : undefined;
  useDivisionTheme(collection?.division);
  const [params, setParams] = useSearchParams();
  const [sheet, setSheet] = useState(false);
  // Filter state is held locally so controls respond instantly, and mirrored into the URL (shareable, back-button aware).
  const [state, setState] = useState<FilterState>(() => parseFilterState(params));
  const paramsKey = params.toString();
  useEffect(() => {
    const parsed = parseFilterState(new URLSearchParams(paramsKey));
    setState((prev) => (serializeFilterState(prev).toString() === serializeFilterState(parsed).toString() ? prev : parsed));
  }, [paramsKey]);

  const products = useMemo(() => (collection ? cat.inCollection(collection.id) : []), [cat, collection]);
  const update = useCallback((next: FilterState) => { setState(next); setParams(serializeFilterState(next), { replace: true }); }, [setParams]);
  const toggle = useCallback((key: FacetKey, value: string) => {
    const cur = state.facets[key] ?? [];
    const nextVals = cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value];
    update({ ...state, page: 1, facets: { ...state.facets, [key]: nextVals } });
  }, [state, update]);
  const reset = useCallback(() => update({ ...state, facets: {}, page: 1 }), [state, update]);

  const filtered = useMemo(() => sortProducts(applyFilters(products, state.facets), state.sort), [products, state.facets, state.sort]);
  const pageData = useMemo(() => paginate(filtered, state.page), [filtered, state.page]);

  if (!collection) return <NotFound />;
  const parent = collection.parentId ? cat.collections.find((c) => c.id === collection.parentId) : undefined;
  const children = (cat.children.get(collection.id) ?? []).filter((c) => c.productCount > 0);
  const divisionLabel = collection.division === 'marine' ? 'Marine' : 'Automotive';
  const crumbs = [{ label: 'Home', to: '/' }, { label: divisionLabel, to: `/${collection.division}` }, ...(parent ? [{ label: parent.title, to: `/collections/${parent.slug}` }] : []), { label: collection.title }];
  const hasPower = products.some((p) => p.facets.rms !== undefined);
  const hasSize = products.some((p) => p.facets.size !== undefined);
  const activeCount = Object.values(state.facets).reduce((n, a) => n + (a?.length ?? 0), 0);

  const panel = (prefix: string) => <FilterPanel idPrefix={prefix} defs={collection.facets} products={products} selection={state.facets} onToggle={toggle} onReset={reset} />;

  return (
    <>
      <Seo title={collection.title} description={collection.blurb} />
      <section className="border-b border-line">
        <div className="container-x py-10 md:py-14">
          <Breadcrumb items={crumbs} />
          <h1 className="h-display mt-8 text-[clamp(2.4rem,6vw,4.5rem)]">{collection.title}</h1>
          <p className="lead mt-4">{collection.blurb}</p>
          {children.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Collections in this category">
              {children.map((c) => <li key={c.id}><Link to={`/collections/${c.slug}`} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line px-5 text-sm hover:border-accent">{c.title.replace(/^Marine /, '')}<span className="text-mist">{c.productCount}</span></Link></li>)}
            </ul>
          )}
        </div>
      </section>

      <section className="container-x py-10 md:py-14">
        {products.length === 0 ? (
          <EmptyState title="Nothing in this collection yet">
            <p>We have not added products to this collection. {parent ? <>Browse <Link className="text-accent underline" to={`/collections/${parent.slug}`}>{parent.title}</Link> instead, or</> : 'Browse'} the full range from the {divisionLabel} page.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3"><ButtonLink to={`/${collection.division}`}>{divisionLabel} range</ButtonLink><ButtonLink to="/collections" variant="secondary">All collections</ButtonLink></div>
          </EmptyState>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
            <aside aria-label="Filters" className="hidden lg:block">
              <div className="sticky top-32 max-h-[calc(100vh-9rem)] overflow-y-auto pr-2 scroll-thin">{panel('d')}</div>
            </aside>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p role="status" aria-live="polite" className="text-sm text-mist" data-testid="result-count">{pluralize(filtered.length, 'product')}{activeCount ? ` (filtered from ${products.length})` : ''}</p>
                <div className="flex flex-wrap items-center gap-3">
                  {collection.facets.length > 0 && <button type="button" onClick={() => setSheet(true)} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line px-5 text-sm hover:border-accent lg:hidden"><FilterIcon width={18} height={18} />Filters{activeCount ? ` (${activeCount})` : ''}</button>}
                  <SortSelect value={state.sort} onChange={(s: SortKey) => update({ ...state, sort: s, page: 1 })} hasPower={hasPower} hasSize={hasSize} />
                </div>
              </div>
              <div className="mt-5"><ActiveChips defs={collection.facets} selection={state.facets} onRemove={toggle} onReset={reset} /></div>
              {filtered.length === 0 ? (
                <div className="mt-8"><EmptyState title="No products match these filters"><p>Try removing a filter to see more of the range.</p><div className="mt-5"><button type="button" onClick={reset} className="min-h-[44px] rounded-full border border-accent px-6 text-sm font-semibold uppercase tracking-widest text-accent hover:bg-accent hover:text-ink">Clear filters</button></div></EmptyState></div>
              ) : (
                <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{pageData.items.map((p) => <li key={p.id}><ProductCard product={p} level={2} /></li>)}</ul>
              )}
              <div className="mt-12"><Pagination page={pageData.page} pages={pageData.pages} onChange={(n) => { update({ ...state, page: n }); window.scrollTo({ top: 0 }); }} /></div>
            </div>
          </div>
        )}
      </section>
      <FilterSheet open={sheet} onClose={() => setSheet(false)} resultCount={filtered.length}>{panel('m')}</FilterSheet>
    </>
  );
}
