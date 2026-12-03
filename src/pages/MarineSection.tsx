import { Link, useParams } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { ButtonLink } from '../components/ui/Button';
import { Hotspots } from '../components/ui/Hotspots';
import { MARINE_SECTIONS } from '../data/content/site';
import { useDivisionTheme } from '../hooks/useDivisionTheme';
import NotFound from './NotFound';

export default function MarineSection() {
  useDivisionTheme('marine');
  const { section } = useParams();
  const s = MARINE_SECTIONS.find((x) => x.slug === section);
  if (!s) return <NotFound />;
  const others = MARINE_SECTIONS.filter((x) => x.slug !== s.slug);
  return (
    <>
      <Seo title={`${s.title} | Marine`} description={s.lead} />
      <PageHero art="marine" eyebrow={s.kicker} title={s.title} lead={s.lead} crumbs={[{ label: 'Home', to: '/' }, { label: 'Marine', to: '/marine' }, { label: s.title }]} />
      <section className="section-y">
        <div className="container-x grid gap-10 md:grid-cols-3">
          {s.blocks.map((b) => <div key={b.heading} className="border-t border-line pt-6"><h2 className="text-3xl">{b.heading}</h2><p className="mt-3 text-mist">{b.text}</p></div>)}
        </div>
        {s.slug === 'design-details' && <div className="container-x mt-16"><Hotspots /></div>}
        <div className="container-x mt-12"><ButtonLink to={s.cta.to}>{s.cta.label}</ButtonLink></div>
      </section>
      <section className="border-t border-line bg-surface">
        <div className="container-x py-12">
          <h2 className="text-2xl">More from marine</h2>
          <ul className="mt-5 flex flex-wrap gap-3">{others.map((o) => <li key={o.slug}><Link to={`/marine/${o.slug}`} className="inline-flex min-h-[44px] items-center rounded-full border border-line px-5 text-sm hover:border-accent">{o.title}</Link></li>)}</ul>
        </div>
      </section>
    </>
  );
}
