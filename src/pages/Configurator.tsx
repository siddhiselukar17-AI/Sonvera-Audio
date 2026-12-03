import { useMemo, useState } from 'react';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Button, ButtonLink } from '../components/ui/Button';
import { SelectField } from '../components/ui/FormField';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { PrintIcon } from '../components/ui/Icons';
import { useCatalogue } from '../data/CatalogueContext';
import { VEHICLES } from '../data/content/site';
import { recommendPack } from '../lib/configurator';

export default function Configurator() {
  const cat = useCatalogue();
  const makes = Object.keys(VEHICLES);
  const [make, setMake] = useState('');
  const [modelName, setModelName] = useState('');
  const [year, setYear] = useState('');
  const model = make ? VEHICLES[make].find((m) => m.name === modelName) : undefined;
  const years = model ? Array.from({ length: model.to - model.from + 1 }, (_, i) => model.to - i) : [];
  const result = useMemo(() => (model && year ? recommendPack(cat, make, model, Number(year)) : null), [cat, make, model, year]);
  return (
    <>
      <Seo title="Sound Pack Configurator" description="Choose your car and get a balanced Sonvera system recommendation." />
      <PageHero art="studio" eyebrow="Configurator" title="Sound Pack Configurator" lead="Choose your car and we’ll suggest a balanced system. Vehicles in this demonstration are fictional." crumbs={[{ label: 'Home', to: '/' }, { label: 'Configurator' }]} />
      <section className="container-x py-12">
        <form className="grid gap-5 rounded-3xl border border-line bg-surface p-6 md:grid-cols-3 md:p-8" onSubmit={(e) => e.preventDefault()} aria-label="Choose your vehicle">
          <SelectField label="1. Make" value={make} onChange={(e) => { setMake(e.target.value); setModelName(''); setYear(''); }}><option value="">Choose a make</option>{makes.map((m) => <option key={m}>{m}</option>)}</SelectField>
          <SelectField label="2. Model" value={modelName} disabled={!make} onChange={(e) => { setModelName(e.target.value); setYear(''); }}><option value="">Choose a model</option>{make && VEHICLES[make].map((m) => <option key={m.name}>{m.name}</option>)}</SelectField>
          <SelectField label="3. Year" value={year} disabled={!model} onChange={(e) => setYear(e.target.value)}><option value="">Choose a year</option>{years.map((y) => <option key={y}>{y}</option>)}</SelectField>
        </form>
        <div aria-live="polite">
          {!result && <p className="mt-10 text-mist">Select a make, model and year to see your recommended pack.</p>}
          {result && (
            <div className="mt-12" data-testid="pack-result">
              <p className="eyebrow">Recommended for {make} {modelName} {year}</p>
              <h2 className="h-section mt-3">{result.pack.name}</h2>
              <p className="lead mt-3">{result.pack.blurb}</p>
              <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{result.items.map((it) => <li key={it.product.id}><p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">{it.role}</p><ProductCard product={it.product} /></li>)}</ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink to="/dealers">Take this to a dealer</ButtonLink>
                <ButtonLink to={`/contact?subject=product&sku=${result.items.map((i) => i.product.sku).join(',')}`} variant="secondary">Ask a specialist about this pack</ButtonLink>
                <Button variant="ghost" onClick={() => window.print()}><PrintIcon width={18} height={18} />Print this pack</Button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
