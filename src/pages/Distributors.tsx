import { Link } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { ButtonLink } from '../components/ui/Button';
import { DISTRIBUTORS } from '../data/content/site';

export default function Distributors() {
  const regions = [...new Set(DISTRIBUTORS.map((d) => d.region))];
  return (
    <>
      <Seo title="Distributors" description="Sonvera distribution partners by region." />
      <PageHero eyebrow="Distributors" title="Distributors" lead="Our distribution partners by region. All companies listed are fictional." crumbs={[{ label: 'Home', to: '/' }, { label: 'Distributors' }]} />
      <section className="container-x py-12">
        {regions.map((r) => (
          <div key={r} className="mb-12"><h2 className="h-card mb-4">{r}</h2>
            <div className="overflow-x-auto rounded-2xl border border-line"><table className="w-full min-w-[560px] text-left text-sm"><caption className="sr-only">Distributors in {r}</caption><thead className="bg-surface text-mist"><tr><th scope="col" className="p-4 font-medium">Company</th><th scope="col" className="p-4 font-medium">City</th><th scope="col" className="p-4 font-medium">Country</th><th scope="col" className="p-4 font-medium">Coverage</th></tr></thead>
              <tbody>{DISTRIBUTORS.filter((d) => d.region === r).map((d) => <tr key={d.company} className="border-t border-line"><th scope="row" className="p-4 font-medium">{d.company}</th><td className="p-4">{d.city}</td><td className="p-4">{d.country}</td><td className="p-4 text-mist">{d.coverage}</td></tr>)}</tbody></table></div>
          </div>
        ))}
        <div className="rounded-3xl border border-line bg-surface p-8"><h2 className="text-3xl">Become a partner</h2><p className="mt-2 max-w-2xl text-mist">Interested in distributing Sonvera in your region? Tell us about your business. Looking for a dealer instead? <Link to="/dealers" className="text-accent underline">Find one here</Link>.</p><div className="mt-5"><ButtonLink to="/contact?subject=distributor">Contact us</ButtonLink></div></div>
      </section>
    </>
  );
}
