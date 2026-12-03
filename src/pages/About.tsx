import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { ButtonLink } from '../components/ui/Button';
import { PILLARS, TIMELINE } from '../data/content/site';

export default function About() {
  return (
    <>
      <Seo title="About Sonvera" description="The story of Sonvera Audio, a fictional brand created for a demonstration website." />
      <PageHero art="studio" eyebrow="About" title="About Sonvera" lead="Since 1998, the finest mobile audio we can imagine. Sonvera is a fictional brand built for this demonstration site." crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
      <section className="section-y">
        <div className="container-x grid gap-12 md:grid-cols-[1fr_1.4fr]">
          <Reveal><p className="eyebrow">Our instinct</p><h2 className="h-section mt-3">Sound that feels honest.</h2></Reveal>
          <Reveal delay={100}><div className="space-y-5 text-lg text-mist"><p>Sonvera began in a rented garage with a simple belief: a car or a boat should sound as good as a listening room. We design speakers, amplifiers and processors together so every part makes the others better.</p><p>This website is a demonstration. The brand, its products, its people and its history are invented, and the catalogue exists to show how a large product range can be browsed, filtered and understood.</p></div></Reveal>
        </div>
      </section>
      <section className="section-y border-y border-line bg-surface">
        <div className="container-x grid gap-8 md:grid-cols-3">{PILLARS.map((p, i) => <Reveal key={p.title} delay={i * 100}><div className="rounded-3xl border border-line bg-ink p-8"><h3 className="h-section">{p.title}</h3><p className="mt-3 text-mist">{p.text}</p></div></Reveal>)}</div>
      </section>
      <section className="section-y">
        <div className="container-x">
          <Reveal><p className="eyebrow">Innovation timeline</p><h2 className="h-section mt-3">Milestones</h2></Reveal>
          <ol className="mt-12 space-y-0 border-l border-line">
            {TIMELINE.map((t, i) => (
              <li key={t.year}><Reveal delay={(i % 3) * 60}><div className="relative pb-10 pl-8 md:pl-12"><span className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-accent bg-ink" aria-hidden="true" /><p className="font-display text-4xl text-accent">{t.year}</p><h3 className="mt-1 text-2xl">{t.title}</h3><p className="mt-1 max-w-2xl text-mist">{t.text}</p></div></Reveal></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="paper section-y"><div className="container-x flex flex-wrap items-center justify-between gap-6"><h2 className="h-section max-w-2xl">Hear it for yourself.</h2><div className="flex gap-3"><ButtonLink to="/dealers" variant="dark">Find a dealer</ButtonLink><ButtonLink to="/contact" variant="secondary" className="!border-paper-ink/40 !text-paper-ink hover:!bg-paper-ink hover:!text-paper">Contact us</ButtonLink></div></div></section>
    </>
  );
}
