import { Link } from 'react-router-dom';
import type { Division } from '../../types';
import { menuColumns, type Catalogue } from '../../data/catalogue';
import { AUTOMOTIVE_EXTRAS, MARINE_LINKS } from '../../data/navigation';
import { ProductArt } from '../ProductArt/ProductArt';
import { ArrowRight } from '../ui/Icons';

const INTRO: Record<Division, { title: string; text: string; to: string; cta: string }> = {
  automotive: { title: 'Automotive audio', text: 'Speakers, amplifiers, processors and the parts that make an install clean.', to: '/automotive', cta: 'Explore automotive' },
  marine: { title: 'Marine audio', text: 'Sound built for open water: sealed, salt-fog validated and easy to live with.', to: '/marine', cta: 'Explore marine' },
};

/** Content of one mega menu panel. `catalogue` is null while the data is still loading. */
export function MegaPanel({ division, catalogue, onNavigate }: { division: Division; catalogue: Catalogue | null; onNavigate: () => void }) {
  const intro = INTRO[division];
  const cols = catalogue ? menuColumns(catalogue, division) : [];
  const featured = catalogue?.products.find((p) => p.featured && p.division === division) ?? catalogue?.products.find((p) => p.division === division && p.layout === 'engineered');
  return (
    <div className="container-x grid gap-10 py-10 lg:grid-cols-[240px_1fr] 2xl:grid-cols-[240px_1fr_240px]">
      <div>
        <p className="eyebrow">{division === 'marine' ? 'Marine' : 'Automotive'}</p>
        <h2 className="mt-2 text-3xl">{intro.title}</h2>
        <p className="mt-3 text-sm text-mist">{intro.text}</p>
        <Link to={intro.to} onClick={onNavigate} className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold uppercase tracking-widest text-accent hover:underline">{intro.cta}<ArrowRight width={16} height={16} /></Link>
        <ul className="mt-6 space-y-1 border-t border-line pt-5 text-sm">
          {(division === 'marine' ? MARINE_LINKS : AUTOMOTIVE_EXTRAS).map((l) => (
            <li key={l.to}><Link to={l.to} onClick={onNavigate} className="inline-flex min-h-[40px] items-center text-mist hover:text-snow">{l.label}</Link></li>
          ))}
        </ul>
      </div>
      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
        {!catalogue && <p className="text-sm text-mist">Loading the catalogue…</p>}
        {cols.map(({ collection, children }) => (
          <div key={collection.id}>
            <h3 className="text-xl"><Link to={`/collections/${collection.slug}`} onClick={onNavigate} className="hover:text-accent">{collection.title.replace(/^Marine /, '')}</Link></h3>
            <ul className="mt-2 space-y-0.5 text-sm">
              {children.slice(0, 5).map((c) => (
                <li key={c.id}><Link to={`/collections/${c.slug}`} onClick={onNavigate} className="inline-flex min-h-[36px] items-center text-mist hover:text-snow">{c.title.replace(/^Marine /, '')}</Link></li>
              ))}
              <li><Link to={`/collections/${collection.slug}`} onClick={onNavigate} className="inline-flex min-h-[36px] items-center text-accent hover:underline">View all · {collection.productCount}</Link></li>
            </ul>
          </div>
        ))}
      </div>
      {featured && (
        <Link to={`/product/${featured.slug}`} onClick={onNavigate} className="group hidden self-start overflow-hidden rounded-2xl border border-line bg-surface 2xl:block">
          <div className="aspect-[4/3]"><ProductArt kind={featured.art.kind} palette={featured.art.palette} seed={featured.art.seed} view={2} className="h-full w-full transition-transform duration-700 group-hover:scale-105" /></div>
          <div className="p-4"><p className="eyebrow !tracking-[0.16em]">Featured</p><p className="mt-1 font-display text-xl uppercase">{featured.name}</p><p className="text-sm text-mist">{featured.tagline}</p></div>
        </Link>
      )}
    </div>
  );
}
