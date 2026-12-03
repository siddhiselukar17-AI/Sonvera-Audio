export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(value: string): string | null {
  const v = value.trim();
  if (!v) return 'Enter your email address.';
  if (v.length > 254 || !EMAIL_RE.test(v)) return 'Enter a valid email address, for example name@example.com.';
  return null;
}

export interface ContactValues { name: string; email: string; subject: string; message: string; consent: boolean }
export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export function validateContact(v: ContactValues): ContactErrors {
  const e: ContactErrors = {};
  const name = v.name.trim();
  if (!name) e.name = 'Enter your name.';
  else if (name.length < 2) e.name = 'Your name must be at least 2 characters.';
  else if (name.length > 80) e.name = 'Your name must be 80 characters or fewer.';
  const em = validateEmail(v.email);
  if (em) e.email = em;
  if (!v.subject.trim()) e.subject = 'Choose a subject.';
  const msg = v.message.trim();
  if (!msg) e.message = 'Write a message.';
  else if (msg.length < 20) e.message = `Your message needs at least 20 characters (${msg.length} so far).`;
  else if (msg.length > 2000) e.message = 'Your message must be 2000 characters or fewer.';
  if (!v.consent) e.consent = 'Please confirm you agree to the privacy policy.';
  return e;
}

export interface NewsletterValues { email: string; consent: boolean }
export type NewsletterErrors = Partial<Record<keyof NewsletterValues, string>>;
export function validateNewsletter(v: NewsletterValues): NewsletterErrors {
  const e: NewsletterErrors = {};
  const em = validateEmail(v.email);
  if (em) e.email = em;
  if (!v.consent) e.consent = 'Please agree to receive the newsletter.';
  return e;
}

export interface WarrantyValues { sku: string; serial: string; purchased: string; email: string; consent: boolean }
export type WarrantyErrors = Partial<Record<keyof WarrantyValues, string>>;
export const SKU_RE = /^SV-[A-Z]{2}-\d{3,}$/i;
export function validateWarranty(v: WarrantyValues, today = new Date()): WarrantyErrors {
  const e: WarrantyErrors = {};
  if (!v.sku.trim()) e.sku = 'Enter the product SKU.';
  else if (!SKU_RE.test(v.sku.trim())) e.sku = 'SKUs look like SV-SP-123.';
  if (!v.serial.trim()) e.serial = 'Enter the serial number.';
  else if (!/^[A-Za-z0-9-]{6,24}$/.test(v.serial.trim())) e.serial = 'Serial numbers are 6 to 24 letters, digits or hyphens.';
  if (!v.purchased) e.purchased = 'Enter the purchase date.';
  else { const d = new Date(v.purchased); if (Number.isNaN(d.getTime())) e.purchased = 'Enter a valid date.'; else if (d.getTime() > today.getTime()) e.purchased = 'The purchase date cannot be in the future.'; }
  const em = validateEmail(v.email);
  if (em) e.email = em;
  if (!v.consent) e.consent = 'Please confirm you agree to the privacy policy.';
  return e;
}
