import { Link } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { ProductArt } from '../components/ProductArt/ProductArt';
import { useCatalogue } from '../data/CatalogueContext';
import { menuColumns } from '../data/catalogue';
import type { Division } from '../types';
import { pluralize } from '../lib/format';

export default function Collections() {
  const cat = useCatalogue();
  return (
    <>
      <Seo title="All collections" description="Browse every Sonvera automotive and marine collection by product type and series." />
      <PageHero eyebrow="Catalogue" title="All collections" lead={`${cat.products.length} products across ${cat.collections.filter((c) => c.productCount > 0).length} collections.`} crumbs={[{ label: 'Home', to: '/' }, { label: 'Collections' }]} />
      {(['automotive', 'marine'] as Division[]).map((d) => (
        <section key={d} className="section-y border-b border-line" data-division={d === 'marine' ? 'marine' : undefined}>
          <div className="container-x">
            <h2 className="h-section">{d === 'marine' ? 'Marine' : 'Automotive'}</h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
              {menuColumns(cat, d).map(({ collection, children }, n) => (
                <div key={collection.id}>
                  <Link to={`/collections/${collection.slug}`} className="group flex items-center gap-4">
                    <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-line"><ProductArt kind={collection.art} palette={collection.palette} seed={n + 4} className="h-full w-full" title="" /></div>
                    <div><h3 className="h-card group-hover:text-accent">{collection.title}</h3><p className="text-sm text-mist">{pluralize(collection.productCount, 'product')}</p></div>
                  </Link>
                  <ul className="mt-4 space-y-0.5 text-sm">
                    {children.map((c) => <li key={c.id}><Link to={`/collections/${c.slug}`} className="inline-flex min-h-[40px] items-center gap-2 text-mist hover:text-snow">{c.title.replace(/^Marine /, '')}<span className="text-xs">({c.productCount})</span></Link></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
