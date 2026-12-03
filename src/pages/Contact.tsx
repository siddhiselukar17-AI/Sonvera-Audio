import { useMemo, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Button } from '../components/ui/Button';
import { CheckField, SelectField, TextArea, TextField } from '../components/ui/FormField';
import { CheckIcon } from '../components/ui/Icons';
import { useCatalogue } from '../data/CatalogueContext';
import { BRAND } from '../data/content/site';
import { validateContact, type ContactErrors, type ContactValues } from '../lib/validation';

const SUBJECTS: [string, string][] = [['general', 'General question'], ['product', 'Product question'], ['marine', 'Marine system planning'], ['dealer', 'Dealer enquiry'], ['distributor', 'Distribution enquiry'], ['press', 'Press']];

/** Demonstration only: validates the form, then shows a confirmation. Nothing is sent or stored. */
export default function Contact() {
  const cat = useCatalogue();
  const [params] = useSearchParams();
  const initialSubject = SUBJECTS.some(([k]) => k === params.get('subject')) ? (params.get('subject') as string) : '';
  const skus = useMemo(() => (params.get('sku') ?? '').split(',').map((s) => s.trim()).filter(Boolean).map((s) => cat.products.find((p) => p.sku === s)).filter((p) => !!p), [params, cat]);
  const [v, setV] = useState<ContactValues>({ name: '', email: '', subject: initialSubject, message: skus.length ? `I would like to know more about: ${skus.map((p) => `${p.name} (${p.sku})`).join(', ')}.\n\n` : '', consent: false });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [done, setDone] = useState(false);
  const set = <K extends keyof ContactValues>(k: K, val: ContactValues[K]) => setV((s) => ({ ...s, [k]: val }));
  const submit = (e: FormEvent) => { e.preventDefault(); const errs = validateContact(v); setErrors(errs); if (!Object.keys(errs).length) setDone(true); };
  return (
    <>
      <Seo title="Contact" description="Contact the Sonvera Audio team." />
      <PageHero eyebrow="Contact" title="Contact us" lead="Questions about a product, a boat or a dealer? Write to us." crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
      <section className="container-x grid gap-14 py-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          {done ? (
            <div role="status" className="flex items-start gap-3 rounded-2xl border border-accent/40 bg-accent-soft p-6"><CheckIcon className="mt-0.5 shrink-0 text-accent" /><div><h2 className="text-3xl">Thank you, {v.name.trim().split(' ')[0]}.</h2><p className="mt-2">This is a demonstration site, so your message was not sent and nothing was stored.</p><button type="button" onClick={() => { setDone(false); setV({ name: '', email: '', subject: '', message: '', consent: false }); }} className="mt-4 text-sm text-accent underline">Write another message</button></div></div>
          ) : (
            <form onSubmit={submit} noValidate aria-label="Contact form" className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <TextField label="Name" name="name" autoComplete="name" value={v.name} onChange={(e) => set('name', e.target.value)} error={errors.name} />
                <TextField label="Email address" name="email" type="email" autoComplete="email" value={v.email} onChange={(e) => set('email', e.target.value)} error={errors.email} />
              </div>
              <SelectField label="Subject" name="subject" value={v.subject} onChange={(e) => set('subject', e.target.value)} error={errors.subject}><option value="">Choose a subject</option>{SUBJECTS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</SelectField>
              <TextArea label="Message" name="message" value={v.message} onChange={(e) => set('message', e.target.value)} error={errors.message} hint={`${v.message.trim().length} / 2000 characters`} />
              <CheckField checked={v.consent} onChange={(e) => set('consent', e.target.checked)} error={errors.consent} label={<>I agree to the <Link to="/privacy" className="underline hover:text-accent">privacy policy</Link>.</>} />
              <Button type="submit">Send message</Button>
            </form>
          )}
        </div>
        <aside className="space-y-8 text-sm">
          <div><h2 className="text-3xl">Demonstration contact details</h2><p className="mt-2 text-mist">These details are placeholders.</p></div>
          <dl className="space-y-4"><div><dt className="text-mist">Email</dt><dd>{BRAND.email}</dd></div><div><dt className="text-mist">Phone</dt><dd>{BRAND.phone}</dd></div><div><dt className="text-mist">Address</dt><dd>{BRAND.address}</dd></div></dl>
          <p className="text-mist">Looking for something else? <Link to="/support" className="text-accent underline">Support</Link> · <Link to="/dealers" className="text-accent underline">Dealers</Link></p>
        </aside>
      </section>
    </>
  );
}
