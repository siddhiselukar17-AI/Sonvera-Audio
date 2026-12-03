import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { renderRoute, catalogue } from './utils';
import { STATIC_PATHS } from '../routes';
import { NEWS } from '../data/content/news';

/** Structural accessibility checks that mirror what the browser audit found. */
function audit(path: string) {
  const issues: string[] = [];
  const h = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')];
  const h1 = h.filter((x) => x.tagName === 'H1').length;
  if (h1 !== 1) issues.push(`${h1} h1`);
  let prev = 0;
  for (const x of h) { const l = Number(x.tagName[1]); if (prev && l > prev + 1) issues.push(`heading skip h${prev}->h${l} "${x.textContent?.trim().slice(0, 30)}"`); prev = l; }
  document.querySelectorAll('svg[role="img"]').forEach((s) => { if (!s.getAttribute('aria-label')?.trim()) issues.push('svg role=img without a name'); });
  const ids = new Map<string, number>(); document.querySelectorAll('[id]').forEach((e) => ids.set(e.id, (ids.get(e.id) ?? 0) + 1));
  ids.forEach((n, id) => { if (n > 1) issues.push(`duplicate id ${id}`); });
  document.querySelectorAll('button, a[href]').forEach((e) => { const name = (e.getAttribute('aria-label') || e.textContent || '').trim(); if (!name) issues.push(`unnamed ${e.tagName.toLowerCase()}`); });
  document.querySelectorAll('input:not([type=hidden]), select, textarea').forEach((e) => { const el = e as HTMLInputElement; if (!el.labels?.length && !e.getAttribute('aria-label')) issues.push(`unlabelled ${e.tagName.toLowerCase()}`); });
  document.querySelectorAll('img').forEach((e) => { if (!e.hasAttribute('alt')) issues.push('img without alt'); });
  return issues.map((i) => `${path}: ${i}`);
}

const SAMPLE = [
  ...STATIC_PATHS,
  ...catalogue.collections.filter((c) => c.productCount > 0).slice(0, 12).map((c) => `/collections/${c.slug}`),
  '/collections/miscellaneous', '/search?q=qqqzzz', '/search?q=zenith',
  ...catalogue.products.filter((_, i) => i % 9 === 0).map((p) => `/product/${p.slug}`),
  ...catalogue.products.filter((p) => p.layout === 'engineered').slice(0, 3).map((p) => `/product/${p.slug}/datasheet`),
  `/news/${NEWS[0].slug}`, '/blog/planning-a-system-from-the-doors-out',
];

describe('accessibility structure', () => {
  it('every sampled page has one h1, ordered headings, named controls, labelled fields and unique ids', async () => {
    const all: string[] = [];
    for (const p of SAMPLE) {
      const { unmount } = renderRoute(p);
      await screen.findByRole('heading', { level: 1 }, { timeout: 8000 });
      all.push(...audit(p));
      unmount();
    }
    expect(all).toEqual([]);
  }, 180000);

  it('the home page uses a single h1 even though the hero has three slides', async () => {
    renderRoute('/'); await screen.findByRole('heading', { level: 1 });
    expect(document.querySelectorAll('h1')).toHaveLength(1);
  });
  it('decorative product art is hidden from assistive technology', async () => {
    renderRoute('/collections'); await screen.findByRole('heading', { level: 1 });
    expect(document.querySelectorAll('svg[aria-hidden="true"]').length).toBeGreaterThan(5);
    expect(document.querySelectorAll('svg[role="img"][aria-label=""]')).toHaveLength(0);
  });
  it('the skip link comes first and targets the main landmark', async () => {
    renderRoute('/about'); await screen.findByRole('heading', { level: 1 });
    const first = document.querySelector('a[href]')!;
    expect(first).toHaveAttribute('href', '#main');
    expect(document.getElementById('main')).toBe(document.querySelector('main'));
  });
});
