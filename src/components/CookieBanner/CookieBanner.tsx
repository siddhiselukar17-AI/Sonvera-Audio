import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

const KEY = 'sonvera-cookie-choice';
function read(): string | null { try { return localStorage.getItem(KEY); } catch { return null; } }
function write(v: string) { try { localStorage.setItem(KEY, v); } catch { /* storage unavailable: choice lasts for this visit only */ } }

export function CookieBanner() {
  const [choice, setChoice] = useState<string | null>(read);
  if (choice) return null;
  const pick = (v: string) => { write(v); setChoice(v); };
  return (
    <section aria-label="Cookie notice" className="cookie-banner fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-2xl border border-line bg-raise/95 p-5 shadow-2xl backdrop-blur md:inset-x-6">
      <p className="text-sm text-snow/90">This demonstration site only stores one preference: your answer here. It sets no tracking cookies. See the <Link to="/cookies" className="underline hover:text-accent">cookie policy</Link>.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button onClick={() => pick('accepted')} className="!min-h-[44px]">Accept</Button>
        <Button variant="secondary" onClick={() => pick('rejected')} className="!min-h-[44px]">Reject</Button>
      </div>
    </section>
  );
}
