import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Button } from './Button';
import { CheckField, TextField } from './FormField';
import { validateNewsletter, type NewsletterErrors } from '../../lib/validation';
import { CheckIcon } from './Icons';

/** Demonstration only: validates, then shows a confirmation. Nothing is sent or stored. */
export function Newsletter({ id = 'newsletter' }: { id?: string }) {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<NewsletterErrors>({});
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateNewsletter({ email, consent });
    setErrors(errs);
    if (Object.keys(errs).length === 0) setDone(true);
  };
  if (done) return (
    <div role="status" className="flex items-start gap-3 rounded-2xl border border-accent/40 bg-accent-soft p-6">
      <CheckIcon className="mt-0.5 shrink-0 text-accent" />
      <p>Thank you. This is a demonstration site, so no email was sent and your address was not stored.</p>
    </div>
  );
  return (
    <form id={id} onSubmit={submit} noValidate aria-label="Newsletter signup" className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="flex-1"><TextField label="Email address" type="email" name="email" autoComplete="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} /></div>
        <Button type="submit" className="sm:mt-[30px]">Subscribe</Button>
      </div>
      <CheckField checked={consent} onChange={(e) => setConsent(e.target.checked)} error={errors.consent}
        label={<>I agree to receive the Sonvera newsletter and have read the <Link to="/privacy" className="underline hover:text-accent">privacy policy</Link>.</>} />
    </form>
  );
}
