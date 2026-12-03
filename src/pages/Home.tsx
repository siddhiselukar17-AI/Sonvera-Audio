import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { ButtonLink } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { ScenicArt } from '../components/ProductArt/ScenicArt';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { ArticleCard } from '../components/ui/ArticleCard';
import { Newsletter } from '../components/ui/Newsletter';
import { ArrowRight } from '../components/ui/Icons';
import { useCatalogue } from '../data/CatalogueContext';
import { NEWS } from '../data/content/news';
import { PILLARS } from '../data/content/site';
import { cx } from '../lib/format';
import { useMedia } from '../hooks/useMedia';

const SLIDES = [
  { id: 'road', art: 'automotive' as const, eyebrow: 'Automotive', title: 'Hear every detail. Feel every note.', text: 'Speakers, amplifiers and processors voiced as one family for the road.', cta: { label: 'Explore automotive', to: '/automotive' } },
  { id: 'sea', art: 'marine' as const, eyebrow: 'Marine', title: 'Hear the sea like never before.', text: 'Sealed, salt-fog validated audio for open water, from cockpit to cabin.', cta: { label: 'Explore marine', to: '/marine' } },
  { id: 'pack', art: 'studio' as const, eyebrow: 'Sound Pack Configurator', title: 'Your car. Your system. Built in minutes.', text: 'Choose a make, model and year, and get a balanced pack of parts to take to a dealer.', cta: { label: 'Build your pack', to: '/configurator' } },
];

function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const timer = useRef<number | undefined>(undefined);
  const go = useCallback((n: number) => setI((n + SLIDES.length) % SLIDES.length), []);
  useEffect(() => {
    if (paused || reduced) return;
    timer.current = window.setInterval(() => setI((x) => (x + 1) % SLIDES.length), 7000);
    return () => window.clearInterval(timer.current);
  }, [paused, reduced]);
  return (
    <section aria-roledescription="carousel" aria-label="Featured" className="relative isolate min-h-[min(88vh,760px)] overflow-hidden border-b border-line" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {SLIDES.map((s, n) => (
        <div key={s.id} role="group" aria-roledescription="slide" aria-label={`${n + 1} of ${SLIDES.length}`} aria-hidden={n !== i} className={cx('absolute inset-0 transition-opacity duration-1000', n === i ? 'opacity-100' : 'pointer-events-none opacity-0')} data-division={s.id === 'sea' ? 'marine' : undefined}>
          <ScenicArt variant={s.art} className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" aria-hidden="true" />
          <div className="container-x relative flex h-full min-h-[min(88vh,760px)] flex-col justify-end pb-24 pt-32 md:pb-28">
            <p className="eyebrow mb-4">{s.eyebrow}</p>
            {n === 0 ? <h1 className={cx('h-display max-w-4xl', n === i && 'anim-fade-up')}>{s.title}</h1> : <h2 className={cx('h-display max-w-4xl', n === i && 'anim-fade-up')}>{s.title}</h2>}
            <p className="lead mt-5">{s.text}</p>
            <div className="mt-8"><ButtonLink to={s.cta.to} className={n !== i ? 'invisible' : ''} tabIndex={n === i ? 0 : -1}>{s.cta.label}<ArrowRight width={18} height={18} /></ButtonLink></div>
          </div>
        </div>
      ))}
      <div className="container-x absolute inset-x-0 bottom-6 flex items-center justify-between">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
          {SLIDES.map((s, n) => <button key={s.id} type="button" role="tab" aria-selected={n === i} aria-label={`Slide ${n + 1}: ${s.eyebrow}`} onClick={() => go(n)} className="grid h-11 w-11 place-items-center"><span className={cx('block h-1 rounded-full transition-all', n === i ? 'w-8 bg-accent' : 'w-4 bg-snow/40')} /></button>)}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(i - 1)} aria-label="Previous slide" className="grid h-11 w-11 place-items-center rounded-full border border-snow/30 hover:bg-snow hover:text-ink">‹</button>
          <button type="button" onClick={() => go(i + 1)} aria-label="Next slide" className="grid h-11 w-11 place-items-center rounded-full border border-snow/30 hover:bg-snow hover:text-ink">›</button>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const cat = useCatalogue();
  const featured = cat.products.filter((p) => p.featured).slice(0, 8);
  const news = NEWS.slice(0, 4);
  return (
    <>
      <Seo title="Premium automotive and marine audio" description="Sonvera Audio is a demonstration brand showcasing a full automotive and marine audio catalogue, built as an original website." />
      <HeroSlider />

      <section aria-label="Quick links" className="border-b border-line">
        <div className="container-x grid divide-y divide-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {[
            { to: '/configurator', t: 'Sound Pack Configurator', d: 'Get a recommended system for your car.' },
            { to: '/dealers', t: 'Find a dealer', d: 'Trained installers near you.' },
            { to: '/support', t: 'Get support', d: 'FAQs, warranty and contact.' },
          ].map((q) => (
            <Link key={q.to} to={q.to} className="group flex min-h-[96px] items-center justify-between gap-4 px-2 py-6 lg:px-8">
              <span><span className="block font-display text-2xl uppercase tracking-wide">{q.t}</span><span className="text-sm text-mist">{q.d}</span></span>
              <ArrowRight className="shrink-0 text-accent transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <Reveal><p className="eyebrow">Product divisions</p><h2 className="h-section mt-3 max-w-3xl">Instinct, engineered. Audio for the road and the water.</h2></Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {([['automotive', 'Automotive', 'Speakers, amplifiers, processors and fitting parts for a complete in-car system.', '/automotive'], ['marine', 'Marine', 'Sealed, salt-fog validated components for boats of every size.', '/marine']] as const).map(([d, t, text, to], n) => (
              <Reveal key={d} delay={n * 120}>
                <Link to={to} data-division={d === 'marine' ? 'marine' : undefined} className="group relative isolate block min-h-[360px] overflow-hidden rounded-3xl border border-line">
                  <ScenicArt variant={d} className="absolute inset-0 -z-10 h-full w-full transition-transform duration-[1200ms] group-hover:scale-105" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" aria-hidden="true" />
                  <div className="flex min-h-[360px] flex-col justify-end p-8">
                    <h3 className="h-section">{t}</h3><p className="lead mt-2">{text}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-accent">Learn more<ArrowRight width={16} height={16} /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y border-y border-line bg-surface">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal><p className="eyebrow">Featured</p><h2 className="h-section mt-3">Highlights from the range</h2></Reveal>
            <ButtonLink to="/collections" variant="secondary">All collections</ButtonLink>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{featured.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </div>
      </section>

      <section className="paper section-y">
        <div className="container-x">
          <Reveal><p className="eyebrow !text-[#8a5320]">What sets us apart</p><h2 className="h-section mt-3 max-w-3xl">Design, technology and quality in every product.</h2></Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {PILLARS.map((p, n) => <Reveal key={p.title} delay={n * 100}><div className="border-t border-paper-ink/30 pt-6"><h3 className="text-3xl">{p.title}</h3><p className="muted mt-3">{p.text}</p></div></Reveal>)}
          </div>
          <div className="mt-12"><ButtonLink to="/about" variant="dark">About Sonvera</ButtonLink></div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal><p className="eyebrow">Latest news</p><h2 className="h-section mt-3">What’s new</h2></Reveal>
            <ButtonLink to="/news" variant="secondary">All news</ButtonLink>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{news.map((n, i) => <ArticleCard key={n.slug} to={`/news/${n.slug}`} title={n.title} date={n.date} tag={n.category} excerpt={n.excerpt} palette={n.palette} seed={i + 3} />)}</div>
        </div>
      </section>

      <section className="border-t border-line bg-surface">
        <div className="container-x grid gap-10 py-16 md:grid-cols-2 md:items-center">
          <div><p className="eyebrow">Newsletter</p><h2 className="h-section mt-3">Be the first to know</h2><p className="lead mt-4">New products, firmware and events, a few times a year.</p></div>
          <Newsletter id="home-newsletter" />
        </div>
      </section>
    </>
  );
}
