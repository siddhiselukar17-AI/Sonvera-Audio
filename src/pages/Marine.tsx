import { Link } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { ButtonLink } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { ProductArt } from '../components/ProductArt/ProductArt';
import { ArticleCard } from '../components/ui/ArticleCard';
import { Hotspots } from '../components/ui/Hotspots';
import { ArrowRight } from '../components/ui/Icons';
import { useCatalogue } from '../data/CatalogueContext';
import { menuColumns } from '../data/catalogue';
import { MARINE_SECTIONS } from '../data/content/site';
import { BLOG } from '../data/content/blog';
import { useDivisionTheme } from '../hooks/useDivisionTheme';
import { pluralize } from '../lib/format';

export default function Marine() {
  useDivisionTheme('marine');
  const cat = useCatalogue();
  const cols = menuColumns(cat, 'marine');
  const stories = BLOG.filter((b) => b.tag === 'Marine').slice(0, 4);
  return (
    <>
      <Seo title="Marine audio" description="Sealed, salt-fog validated marine speakers, subwoofers, amplifiers and source units." />
      <PageHero art="marine" eyebrow="Marine" title="Hear the sea like never before." lead="The Marine Audiophile Experience: sound designed for open water, from the helm to the foredeck." crumbs={[{ label: 'Home', to: '/' }, { label: 'Marine' }]}>
        <ButtonLink to="/marine/reference-line">Discover the Reference Line</ButtonLink>
        <ButtonLink to="/collections/marine-speakers" variant="secondary">Marine speakers</ButtonLink>
      </PageHero>

      <section className="section-y">
        <div className="container-x">
          <Reveal><p className="eyebrow">Explore</p><h2 className="h-section mt-3">Five ways into marine audio</h2></Reveal>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {MARINE_SECTIONS.map((s) => (
              <li key={s.slug}><Link to={`/marine/${s.slug}`} className="group flex h-full min-h-[180px] flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/60">
                <p className="eyebrow !tracking-[0.16em]">{s.kicker}</p><h3 className="h-card mt-2">{s.title}</h3><p className="mt-2 text-sm text-mist">{s.lead}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-4 text-xs font-semibold uppercase tracking-widest text-accent">Explore<ArrowRight width={14} height={14} className="transition-transform group-hover:translate-x-1" /></span>
              </Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y border-y border-line bg-surface">
        <div className="container-x">
          <Reveal><p className="eyebrow">The collection</p><h2 className="h-section mt-3">Speakers, subwoofers, amplifiers and source units</h2></Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cols.slice(0, 4).map(({ collection }, n) => (
              <Link key={collection.id} to={`/collections/${collection.slug}`} className="group block overflow-hidden rounded-2xl border border-line bg-ink transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-accent/60">
                <div className="aspect-[4/3]"><ProductArt kind={collection.art} palette={5} seed={n * 17 + 3} className="h-full w-full transition-transform duration-700 group-hover:scale-105" title={`${collection.title} illustration`} /></div>
                <div className="p-5"><h3 className="h-card">{collection.title.replace('Marine ', '')}</h3><p className="mt-1 text-sm text-mist">{pluralize(collection.productCount, 'product')}</p></div>
              </Link>
            ))}
          </div>
          <div className="mt-8"><ButtonLink to="/collections/marine-accessories" variant="secondary">Marine accessories</ButtonLink></div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <Reveal><p className="eyebrow">Iconic design</p><h2 className="h-section mt-3 max-w-3xl">Eight details that make it marine</h2></Reveal>
          <div className="mt-10"><Hotspots /></div>
        </div>
      </section>

      <section className="paper section-y">
        <div className="container-x grid gap-10 md:grid-cols-2">
          <div><p className="eyebrow !text-[#0e6f7e]">Heritage</p><h2 className="h-section mt-3">From the road to the water</h2><p className="muted mt-4 max-w-xl">Our first marine prototype was a pair of road speakers wrapped in sealant. It did not last a week. Years of sea trials later, the range is built for the water from the first sketch.</p><div className="mt-8"><ButtonLink to="/marine/our-story" variant="dark">Our marine story</ButtonLink></div></div>
          <div><p className="eyebrow !text-[#0e6f7e]">Marine experts</p><h2 className="h-section mt-3">Plan your boat with a specialist</h2><p className="muted mt-4 max-w-xl">Send us a few measurements and photos and a marine specialist will plan a layout, or find an installer near you.</p><div className="mt-8 flex flex-wrap gap-3"><ButtonLink to="/dealers?division=marine" variant="dark">Find a marine dealer</ButtonLink><ButtonLink to="/contact?subject=marine" variant="secondary" className="!border-paper-ink/40 !text-paper-ink hover:!bg-paper-ink hover:!text-paper">Ask a specialist</ButtonLink></div></div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <Reveal><p className="eyebrow">How it started</p><h2 className="h-section mt-3">Stories from the water</h2></Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">{stories.slice(0, 3).map((b, i) => <ArticleCard key={b.slug} to={`/blog/${b.slug}`} title={b.title} date={b.date} tag={b.tag} excerpt={b.excerpt} palette={b.palette} seed={i + 20} />)}</div>
        </div>
      </section>
    </>
  );
}
