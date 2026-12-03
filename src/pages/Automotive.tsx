import { Link } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { ButtonLink } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { ProductArt } from '../components/ProductArt/ProductArt';
import { ArticleCard } from '../components/ui/ArticleCard';
import { ArrowRight } from '../components/ui/Icons';
import { useCatalogue } from '../data/CatalogueContext';
import { menuColumns } from '../data/catalogue';
import { NEWS } from '../data/content/news';
import { pluralize } from '../lib/format';

const SERIES_STORY = [
  { slug: 'auto-speakers-zenith', title: 'Zenith', text: 'Our reference line. Carbon-weave cones, vented motors and a matched crossover for the most revealing sound we make.' },
  { slug: 'auto-speakers-aria-ii', title: 'Aria II', text: 'Refined high-end speakers with a damped basket and revised motor geometry for control at any level.' },
  { slug: 'auto-dsp-amplifiers-vector', title: 'Vector', text: 'Amplifiers with a built-in processing core: align, equalise and tune without an extra box.' },
  { slug: 'auto-speakers-lumen', title: 'Lumen', text: 'Essentials that upgrade any system: a flexible faceplate, an efficient motor and easy fitting.' },
];

export default function Automotive() {
  const cat = useCatalogue();
  const cols = menuColumns(cat, 'automotive');
  const news = NEWS.filter((n) => n.category === 'Automotive').slice(0, 3);
  return (
    <>
      <Seo title="Automotive audio" description="Speakers, amplifiers, DSP amplifiers, processors and fitting parts for a complete in-car sound system." />
      <PageHero art="automotive" eyebrow="Automotive" title="Pure audio perfection. The pinnacle of car sound." lead="A complete range for the road: voiced together, tuned together and fitted cleanly." crumbs={[{ label: 'Home', to: '/' }, { label: 'Automotive' }]}>
        <ButtonLink to="/configurator">Build your sound pack</ButtonLink>
        <ButtonLink to="/collections/auto-speakers" variant="secondary">Browse speakers</ButtonLink>
      </PageHero>

      <section className="section-y">
        <div className="container-x">
          <Reveal><p className="eyebrow">Discover our collections</p><h2 className="h-section mt-3">Everything for an in-car system</h2></Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cols.map(({ collection }, n) => (
              <Reveal key={collection.id} delay={(n % 4) * 80}>
                <Link to={`/collections/${collection.slug}`} className="group block overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-accent/60">
                  <div className="aspect-[4/3]"><ProductArt kind={collection.art} palette={collection.palette} seed={n * 31 + 5} className="h-full w-full transition-transform duration-700 group-hover:scale-105" title={`${collection.title} illustration`} /></div>
                  <div className="p-5"><h3 className="h-card">{collection.title}</h3><p className="mt-1 text-sm text-mist">{pluralize(collection.productCount, 'product')}</p></div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y border-y border-line bg-surface">
        <div className="container-x">
          <Reveal><p className="eyebrow">The lines</p><h2 className="h-section mt-3 max-w-3xl">Four lines, one philosophy</h2></Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {SERIES_STORY.map((s, n) => {
              const c = cat.collBySlug.get(s.slug);
              return (
                <Reveal key={s.slug} delay={(n % 2) * 100}>
                  <div className="flex h-full flex-col rounded-3xl border border-line bg-ink p-8">
                    <h3 className="h-section">{s.title}</h3><p className="lead mt-3">{s.text}</p>
                    <Link to={`/collections/${s.slug}`} className="mt-auto inline-flex min-h-[48px] items-center gap-2 pt-6 text-sm font-semibold uppercase tracking-widest text-accent">View {c ? pluralize(c.productCount, 'product') : 'products'}<ArrowRight width={16} height={16} /></Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="paper section-y">
        <div className="container-x grid gap-10 md:grid-cols-2 md:items-center">
          <div><p className="eyebrow !text-[#8a5320]">Sound Pack Configurator</p><h2 className="h-section mt-3">Tell us your car. We’ll suggest the system.</h2><p className="muted mt-4 max-w-xl">Choose a make, model and year and get a balanced pack of speakers, amplifier and bass, ready to take to a dealer.</p><div className="mt-8"><ButtonLink to="/configurator" variant="dark">Open the configurator</ButtonLink></div></div>
          <div className="aspect-[4/3] overflow-hidden rounded-3xl"><ProductArt kind="dsp" palette={3} seed={11} view={2} className="h-full w-full" title="DSP amplifier illustration" /></div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">News</p><h2 className="h-section mt-3">Automotive news</h2></div><ButtonLink to="/news?category=Automotive" variant="secondary">More automotive news</ButtonLink></div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">{news.map((n, i) => <ArticleCard key={n.slug} to={`/news/${n.slug}`} title={n.title} date={n.date} tag={n.category} excerpt={n.excerpt} palette={n.palette} seed={i + 9} />)}</div>
        </div>
      </section>
    </>
  );
}
