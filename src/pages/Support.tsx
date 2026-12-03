import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { AccordionItem } from '../components/ui/Accordion';
import { ButtonLink } from '../components/ui/Button';
import { ArrowRight } from '../components/ui/Icons';
import { FAQ } from '../data/content/site';

export default function Support() {
  const [q, setQ] = useState('');
  const list = useMemo(() => FAQ.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(q.trim().toLowerCase())), [q]);
  return (
    <>
      <Seo title="Support" description="FAQs, warranty, dealers and contact for Sonvera Audio." />
      <PageHero eyebrow="Support" title="How can we help?" lead="Answers to common questions, warranty information and ways to reach us." crumbs={[{ label: 'Home', to: '/' }, { label: 'Support' }]} />
      <section className="container-x py-12">
        <ul className="grid gap-4 md:grid-cols-3">
          {[{ to: '/support/warranty', t: 'Warranty', d: 'Coverage and registration.' }, { to: '/dealers', t: 'Dealers', d: 'Find a trained installer.' }, { to: '/contact', t: 'Contact us', d: 'Write to the support team.' }].map((c) => (
            <li key={c.to}><Link to={c.to} className="group flex min-h-[110px] items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-6 hover:border-accent/60"><span><span className="block font-display text-2xl uppercase">{c.t}</span><span className="text-sm text-mist">{c.d}</span></span><ArrowRight className="text-accent transition-transform group-hover:translate-x-1" /></Link></li>
          ))}
        </ul>
        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div><h2 className="h-section">FAQ</h2><p className="mt-3 text-mist">Search the questions below.</p>
            <div className="mt-5"><label htmlFor="faq-search" className="sr-only">Search the FAQ</label><input id="faq-search" type="search" className="field" placeholder="Search the FAQ" value={q} onChange={(e) => setQ(e.target.value)} /></div></div>
          <div>{list.length === 0 ? <p role="status" className="text-mist">No questions match “{q}”. <Link to="/contact" className="text-accent underline">Ask us directly</Link>.</p> : list.map((f) => <AccordionItem key={f.q} title={f.q}>{f.a}</AccordionItem>)}</div>
        </div>
        <div className="mt-16 rounded-3xl border border-line bg-surface p-8"><h2 className="text-3xl">Installer workshops</h2><p className="mt-2 max-w-2xl text-mist">Short evening sessions on harness fitting, speaker rings and clean wiring are held through the year. Ask about the next date.</p><div className="mt-5"><ButtonLink to="/contact?subject=dealer" variant="secondary">Ask about workshops</ButtonLink></div></div>
      </section>
    </>
  );
}
