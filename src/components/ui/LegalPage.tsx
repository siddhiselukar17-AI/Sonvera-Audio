import { Seo } from './Seo';
import { PageHero } from './PageHero';

export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: { h: string; p: string[] }[] }) {
  return (
    <>
      <Seo title={title} description={`${title} for the Sonvera Audio demonstration website.`} />
      <PageHero eyebrow="Legal" title={title} lead={`Last updated ${updated}. This site is a demonstration; the policy describes how this demonstration behaves.`} crumbs={[{ label: 'Home', to: '/' }, { label: title }]} />
      <section className="container-x py-14"><div className="max-w-3xl space-y-10">{sections.map((s) => <div key={s.h}><h2 className="text-3xl">{s.h}</h2>{s.p.map((t, i) => <p key={i} className="mt-3 text-mist">{t}</p>)}</div>)}</div></section>
    </>
  );
}
