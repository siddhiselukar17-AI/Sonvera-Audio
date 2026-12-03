import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Tabs, type TabDef } from '../components/ui/Tabs';
import { ButtonLink } from '../components/ui/Button';
import { PrintIcon } from '../components/ui/Icons';
import { ProductArt } from '../components/ProductArt/ProductArt';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { useCatalogue } from '../data/CatalogueContext';
import { useDivisionTheme } from '../hooks/useDivisionTheme';
import { cx } from '../lib/format';
import type { Product } from '../types';
import NotFound from './NotFound';

function SpecTables({ product }: { product: Product }) {
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      {product.specGroups.map((g) => (
        <div key={g.title}>
          <h2 className="mb-3 text-2xl">{g.title}</h2>
          <table className="w-full border-collapse text-sm"><caption className="sr-only">{g.title} for {product.name}</caption>
            <tbody>{g.rows.map((r) => <tr key={r.label} className="border-b border-line"><th scope="row" className="w-1/2 py-3 pr-4 text-left font-normal text-mist">{r.label}</th><td className="py-3 font-medium">{r.value}</td></tr>)}</tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export default function ProductDetails() {
  const { slug } = useParams();
  const cat = useCatalogue();
  const product = slug ? cat.bySlug.get(slug) : undefined;
  const [view, setView] = useState<0 | 1 | 2>(0);
  useDivisionTheme(product?.division);
  if (!product) return <NotFound />;
  const p = product;
  const collections = p.collectionIds.map((id) => cat.collections.find((c) => c.id === id)).filter((c) => !!c);
  const category = collections[0]; const series = collections[1];
  const related = p.relatedIds.map((id) => cat.byId.get(id)).filter((x): x is Product => !!x);
  const engineered = p.layout === 'engineered';
  const divisionLabel = p.division === 'marine' ? 'Marine' : 'Automotive';
  const crumbs = [{ label: 'Home', to: '/' }, { label: divisionLabel, to: `/${p.division}` }, ...(category ? [{ label: category.title, to: `/collections/${category.slug}` }] : []), ...(series ? [{ label: series.title, to: `/collections/${series.slug}` }] : []), { label: p.name }];

  const overview = (
    <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="max-w-2xl space-y-4 text-mist">{p.description.map((d, i) => <p key={i}>{d}</p>)}</div>
      <div>
        <h2 className="text-2xl">Highlights</h2>
        <ul className="mt-4 space-y-2">{p.highlights.map((h) => <li key={h} className="flex gap-3 text-mist"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{h}</li>)}</ul>
      </div>
    </div>
  );
  const tabs: TabDef[] = engineered
    ? [
        { id: 'specs', label: 'Specifications', content: <SpecTables product={p} /> },
        { id: 'features', label: 'Features', content: overview },
        ...(p.technologies.length ? [{ id: 'tech', label: 'Technologies', content: <ul className="grid gap-6 md:grid-cols-3">{p.technologies.map((t) => <li key={t.title} className="rounded-2xl border border-line bg-surface p-6"><h2 className="text-2xl">{t.title}</h2><p className="mt-2 text-mist">{t.text}</p></li>)}</ul> }] : []),
        ...(p.compat.length ? [{ id: 'compat', label: 'Compatibility', content: <ul className="space-y-2">{p.compat.map((c) => <li key={c} className="text-mist">{c}</li>)}</ul> }] : []),
        { id: 'docs', label: 'Documents', content: <div className="max-w-xl"><p className="text-mist">Every engineered product has a printable specification sheet. Installation notes are included in the box.</p><div className="mt-5"><ButtonLink to={`/product/${p.slug}/datasheet`} variant="secondary"><PrintIcon width={18} height={18} />Specification sheet</ButtonLink></div></div> },
      ]
    : [
        { id: 'overview', label: 'Overview', content: overview },
        ...(p.compat.length ? [{ id: 'compat', label: 'Compatibility', content: <ul className="space-y-2">{p.compat.map((c) => <li key={c} className="text-mist">{c}</li>)}</ul> }] : []),
        { id: 'details', label: 'Details', content: <div className="max-w-xl text-mist"><p>This item has no technical specification table because it is an installation or lifestyle product. Its tagline summarises what it is for: <span className="text-snow">{p.tagline}</span>.</p></div> },
      ];

  return (
    <>
      <Seo title={p.name} description={p.summary} />
      <div className="container-x pt-8"><Breadcrumb items={crumbs} /></div>
      <section className="container-x grid gap-10 py-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <div className="overflow-hidden rounded-3xl border border-line"><div className="aspect-[4/3]"><ProductArt kind={p.art.kind} palette={p.art.palette} seed={p.art.seed} view={view} className="h-full w-full" title={`${p.name}, view ${view + 1}`} /></div></div>
          <ul className="mt-4 grid grid-cols-3 gap-3" aria-label="Product views">
            {([0, 1, 2] as const).map((v) => (
              <li key={v}><button type="button" onClick={() => setView(v)} aria-label={`Show view ${v + 1}`} aria-pressed={view === v} className={cx('block w-full overflow-hidden rounded-xl border-2 transition-colors', view === v ? 'border-accent' : 'border-line hover:border-mist')}><div className="aspect-[4/3]"><ProductArt kind={p.art.kind} palette={p.art.palette} seed={p.art.seed} view={v} className="h-full w-full" title="" /></div></button></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">{p.series ?? p.categoryTitle}{p.subcategory ? ` · ${p.subcategory}` : ''}</p>
          <h1 className="h-display mt-3 text-[clamp(2.4rem,5vw,4rem)]">{p.name}</h1>
          <p className="mt-3 text-lg text-mist">{p.tagline}</p>
          <p className="mt-6 text-snow/90">{p.summary}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-line py-5 text-sm">
            <div><dt className="text-mist">SKU</dt><dd className="font-medium">{p.sku}</dd></div>
            <div><dt className="text-mist">Division</dt><dd className="font-medium">{divisionLabel}</dd></div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to={`/dealers?product=${encodeURIComponent(p.sku)}`}>Find a dealer</ButtonLink>
            <ButtonLink to={`/contact?subject=product&sku=${encodeURIComponent(p.sku)}`} variant="secondary">Ask about this product</ButtonLink>
          </div>
          {category && <p className="mt-6 text-sm"><Link to={`/collections/${(series ?? category).slug}`} className="text-mist underline underline-offset-4 hover:text-accent">← Back to {(series ?? category).title}</Link></p>}
        </div>
      </section>
      <section className="container-x pb-16"><Tabs tabs={tabs} /></section>
      {related.length > 0 && (
        <section className="border-t border-line bg-surface py-16"><div className="container-x"><h2 className="h-section">Related products</h2><ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{related.map((r) => <li key={r.id}><ProductCard product={r} /></li>)}</ul></div></section>
      )}
    </>
  );
}
