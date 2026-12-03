import { describe, expect, it } from 'vitest';
import { validateContact, validateEmail, validateNewsletter, validateWarranty } from './validation';

const good = { name: 'Ada Lovelace', email: 'ada@example.com', subject: 'general', message: 'I would like to know more about the range please.', consent: true };

describe('validateEmail', () => {
  it.each(['a@b.co', 'first.last+tag@sub.example.org'])('accepts %s', (v) => expect(validateEmail(v)).toBeNull());
  it.each(['', '   ', 'plain', 'a@b', '@b.com', 'a b@c.com', 'a@b.c'])('rejects %j', (v) => expect(validateEmail(v)).toBeTruthy());
});
describe('validateContact', () => {
  it('accepts a complete form', () => expect(validateContact(good)).toEqual({}));
  it('reports every missing field', () => expect(Object.keys(validateContact({ name: '', email: '', subject: '', message: '', consent: false })).sort()).toEqual(['consent', 'email', 'message', 'name', 'subject']));
  it('enforces message length bounds', () => {
    expect(validateContact({ ...good, message: 'too short' }).message).toMatch(/at least 20/);
    expect(validateContact({ ...good, message: 'x'.repeat(2001) }).message).toMatch(/2000/);
  });
  it('requires consent and trims whitespace', () => {
    expect(validateContact({ ...good, consent: false }).consent).toBeTruthy();
    expect(validateContact({ ...good, name: '   ' }).name).toBeTruthy();
  });
});
describe('validateNewsletter', () => {
  it('needs a valid email and consent', () => {
    expect(validateNewsletter({ email: 'x', consent: false })).toHaveProperty('email');
    expect(validateNewsletter({ email: 'x', consent: false })).toHaveProperty('consent');
    expect(validateNewsletter({ email: 'ok@example.com', consent: true })).toEqual({});
  });
});
describe('validateWarranty', () => {
  const ok = { sku: 'SV-SP-123', serial: 'ABC-12345', purchased: '2026-01-10', email: 'a@b.com', consent: true };
  const today = new Date('2026-12-03');
  it('accepts valid input', () => expect(validateWarranty(ok, today)).toEqual({}));
  it('rejects bad sku, serial, future dates', () => {
    expect(validateWarranty({ ...ok, sku: 'XX' }, today).sku).toBeTruthy();
    expect(validateWarranty({ ...ok, serial: '!!' }, today).serial).toBeTruthy();
    expect(validateWarranty({ ...ok, purchased: '2027-01-01' }, today).purchased).toMatch(/future/);
  });
});
