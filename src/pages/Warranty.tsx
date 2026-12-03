import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Button } from '../components/ui/Button';
import { CheckField, TextField } from '../components/ui/FormField';
import { CheckIcon } from '../components/ui/Icons';
import { WARRANTY } from '../data/content/site';
import { validateWarranty, type WarrantyErrors, type WarrantyValues } from '../lib/validation';

const empty: WarrantyValues = { sku: '', serial: '', purchased: '', email: '', consent: false };
export default function Warranty() {
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState<WarrantyErrors>({});
  const [done, setDone] = useState(false);
  const set = <K extends keyof WarrantyValues>(k: K, val: WarrantyValues[K]) => setV((s) => ({ ...s, [k]: val }));
  const submit = (e: FormEvent) => { e.preventDefault(); const errs = validateWarranty(v); setErrors(errs); if (!Object.keys(errs).length) setDone(true); };
  return (
    <>
      <Seo title="Warranty" description="Warranty coverage and product registration for Sonvera Audio." />
      <PageHero eyebrow="Support" title="Warranty" lead="Five years on amplifiers and processors, two on speakers and subwoofers, one on accessories." crumbs={[{ label: 'Home', to: '/' }, { label: 'Support', to: '/support' }, { label: 'Warranty' }]} />
      <section className="container-x grid gap-14 py-14 lg:grid-cols-2">
        <div className="space-y-8">{WARRANTY.map((w) => <div key={w.title} className="border-t border-line pt-5"><h2 className="text-3xl">{w.title}</h2><p className="mt-2 text-mist">{w.text}</p></div>)}</div>
        <div className="rounded-3xl border border-line bg-surface p-6 md:p-8">
          <h2 className="text-3xl">Register your product</h2>
          {done ? (
            <div role="status" className="mt-6 flex items-start gap-3 rounded-2xl border border-accent/40 bg-accent-soft p-5"><CheckIcon className="mt-0.5 shrink-0 text-accent" /><div><p>Thank you. This is a demonstration site, so nothing was sent or stored.</p><button type="button" onClick={() => { setV(empty); setDone(false); }} className="mt-3 text-sm text-accent underline">Register another product</button></div></div>
          ) : (
            <form onSubmit={submit} noValidate className="mt-6 space-y-5" aria-label="Warranty registration">
              <TextField label="Product SKU" name="sku" placeholder="SV-SP-123" value={v.sku} onChange={(e) => set('sku', e.target.value)} error={errors.sku} hint="Printed on the box and shown on each product page." />
              <TextField label="Serial number" name="serial" value={v.serial} onChange={(e) => set('serial', e.target.value)} error={errors.serial} />
              <TextField label="Purchase date" name="purchased" type="date" value={v.purchased} onChange={(e) => set('purchased', e.target.value)} error={errors.purchased} />
              <TextField label="Email address" name="email" type="email" autoComplete="email" value={v.email} onChange={(e) => set('email', e.target.value)} error={errors.email} />
              <CheckField checked={v.consent} onChange={(e) => set('consent', e.target.checked)} error={errors.consent} label={<>I agree to the <Link to="/privacy" className="underline hover:text-accent">privacy policy</Link>.</>} />
              <Button type="submit">Register</Button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
