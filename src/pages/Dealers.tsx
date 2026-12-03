import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { EmptyState } from '../components/ui/EmptyState';
import { PinIcon } from '../components/ui/Icons';
import { DEALERS } from '../data/content/site';

export default function Dealers() {
  const [params, setParams] = useSearchParams();
  const sku = params.get('product');
  const [q, setQ] = useState(params.get('q') ?? '');
  const [division, setDivision] = useState(params.get('division') ?? 'all');
  const [region, setRegion] = useState(params.get('region') ?? 'all');
  // local state keeps typing instant; the URL mirrors it so the view can be shared
  useEffect(() => {
    const p = new URLSearchParams();
    if (sku) p.set('product', sku);
    if (q) p.set('q', q); if (division !== 'all') p.set('division', division); if (region !== 'all') p.set('region', region);
    setParams(p, { replace: true });
  }, [q, division, region, sku, setParams]);
  const regions = useMemo(() => [...new Set(DEALERS.map((d) => d.region))].sort(), []);
  const list = useMemo(() => DEALERS.filter((d) => (division === 'all' || d.division === division || d.division === 'both') && (region === 'all' || d.region === region) && `${d.name} ${d.city} ${d.country}`.toLowerCase().includes(q.trim().toLowerCase())), [q, division, region]);
  return (
    <>
      <Seo title="Find a dealer" description="Trained Sonvera installers and marine specialists." />
      <PageHero eyebrow="Dealers" title="Find a dealer" lead="Trained installers and marine specialists. Dealers in this demonstration are fictional." crumbs={[{ label: 'Home', to: '/' }, { label: 'Dealers' }]} />
      <section className="container-x py-12">
        {sku && <p className="mb-6 rounded-2xl border border-accent/40 bg-accent-soft p-4 text-sm">Asking about <strong>{sku}</strong>? Quote this SKU when you contact a dealer.</p>}
        <form role="search" aria-label="Filter dealers" className="grid gap-4 md:grid-cols-3" onSubmit={(e) => e.preventDefault()}>
          <div><label htmlFor="d-q" className="mb-2 block text-sm font-medium">City, country or name</label><input id="d-q" type="search" className="field" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <div><label htmlFor="d-div" className="mb-2 block text-sm font-medium">Division</label><select id="d-div" className="field" value={division} onChange={(e) => setDivision(e.target.value)}><option value="all">All</option><option value="automotive">Automotive</option><option value="marine">Marine</option></select></div>
          <div><label htmlFor="d-reg" className="mb-2 block text-sm font-medium">Region</label><select id="d-reg" className="field" value={region} onChange={(e) => setRegion(e.target.value)}><option value="all">All regions</option>{regions.map((r) => <option key={r}>{r}</option>)}</select></div>
        </form>
        <p role="status" aria-live="polite" className="mt-8 text-sm text-mist" data-testid="dealer-count">{list.length} {list.length === 1 ? 'dealer' : 'dealers'}</p>
        {list.length === 0 ? <div className="mt-6"><EmptyState title="No dealers match">Try a wider region, or <Link to="/contact?subject=dealer" className="text-accent underline">contact us</Link> and we will point you to the nearest one.</EmptyState></div> : (
          <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {list.map((d) => <li key={d.id} className="rounded-2xl border border-line bg-surface p-6"><div className="flex items-start gap-3"><PinIcon className="mt-1 shrink-0 text-accent" /><div><h2 className="text-2xl">{d.name}</h2><p className="text-sm text-mist">{d.address}, {d.city}, {d.country}</p><p className="mt-2 text-xs uppercase tracking-widest text-accent">{d.division === 'both' ? 'Automotive and marine' : d.division}</p><a href={`tel:${d.phone.replace(/\s/g, '')}`} className="mt-3 inline-flex min-h-[44px] items-center text-sm underline underline-offset-4 hover:text-accent">{d.phone}</a></div></div></li>)}
          </ul>
        )}
      </section>
    </>
  );
}
