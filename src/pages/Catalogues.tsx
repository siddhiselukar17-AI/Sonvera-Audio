import { Link } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Button } from '../components/ui/Button';
import { PrintIcon } from '../components/ui/Icons';
import { useCatalogue } from '../data/CatalogueContext';
import { menuColumns } from '../data/catalogue';
import type { Division } from '../types';
import { pluralize } from '../lib/format';

export default function Catalogues() {
  const cat = useCatalogue();
  return (
    <>
      <Seo title="Catalogues" description="A printable overview of every Sonvera collection." />
      <PageHero eyebrow="Catalogues" title="Catalogues" lead="A full overview of the range, by division and series. Print it or save it as a PDF from your browser." crumbs={[{ label: 'Home', to: '/' }, { label: 'Catalogues' }]}><Button onClick={() => window.print()}><PrintIcon width={18} height={18} />Print / save as PDF</Button></PageHero>
      <section className="container-x py-12">
        {(['automotive', 'marine'] as Division[]).map((d) => (
          <div key={d} id={d} className="mb-14 print-sheet">
            <h2 className="h-section">{d === 'marine' ? 'Marine catalogue' : 'Automotive catalogue'}</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {menuColumns(cat, d).map(({ collection, children }) => (
                <div key={collection.id} className="rounded-2xl border border-line bg-surface p-6">
                  <h3 className="h-card"><Link to={`/collections/${collection.slug}`} className="hover:text-accent">{collection.title}</Link></h3>
                  <p className="mt-1 text-sm text-mist">{pluralize(collection.productCount, 'product')}</p>
                  <ul className="mt-3 space-y-1 text-sm">{children.map((c) => <li key={c.id} className="flex justify-between gap-3 border-b border-line py-1.5"><Link to={`/collections/${c.slug}`} className="hover:text-accent">{c.title.replace(/^Marine /, '')}</Link><span className="text-mist">{c.productCount}</span></li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
