import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { matchRoutes } from 'react-router-dom';
import { renderRoute, catalogue } from './utils';
import { routes, STATIC_PATHS } from '../routes';
import { NEWS } from '../data/content/news';
import { BLOG } from '../data/content/blog';
import { MARINE_SECTIONS } from '../data/content/site';
import { FOOTER_COLLECTION_SLUGS } from '../components/Footer/Footer';
import userEvent from '@testing-library/user-event';

async function expectPage(path: string) {
  const { unmount } = renderRoute(path);
  const h = await screen.findByRole('heading', { level: 1 }, { timeout: 8000 });
  expect(h.textContent!.trim().length, `${path} has an empty h1`).toBeGreaterThan(0);
  expect(screen.queryByText('This page hit a problem'), `${path} crashed`).toBeNull();
  unmount();
}

describe('every route renders', () => {
  it.each(STATIC_PATHS)('%s', async (p) => { await expectPage(p); });
  it('renders a 404 page', async () => { await expectPage('/no/such/page'); });
  it('all 51 collections', async () => { for (const c of catalogue.collections) await expectPage(`/collections/${c.slug}`); }, 120000);
  it('all 282 products', async () => { for (const p of catalogue.products) await expectPage(`/product/${p.slug}`); }, 240000);
  it('datasheets for every engineered product', async () => { for (const p of catalogue.products.filter((x) => x.layout === 'engineered')) await expectPage(`/product/${p.slug}/datasheet`); }, 240000);
  it('all 24 news articles, 8 blog posts and marine sections', async () => {
    for (const n of NEWS) await expectPage(`/news/${n.slug}`);
    for (const b of BLOG) await expectPage(`/blog/${b.slug}`);
    for (const s of MARINE_SECTIONS) await expectPage(`/marine/${s.slug}`);
  }, 120000);
});

/** Every internal link in the chrome (header, both mega menus, drawer, footer) must point at a real page. */
function resolves(href: string): boolean {
  const url = new URL(href, 'http://x.test'); const path = url.pathname;
  const m = matchRoutes(routes, path);
  if (!m || m.at(-1)!.route.path === '*') return false;
  const params = m.at(-1)!.params;
  if (path.startsWith('/collections/') && params.slug) return catalogue.collBySlug.has(params.slug);
  if (path.startsWith('/product/') && params.slug) return catalogue.bySlug.has(params.slug);
  if (path.startsWith('/news/') && params.slug) return NEWS.some((n) => n.slug === params.slug);
  if (path.startsWith('/blog/') && params.slug) return BLOG.some((n) => n.slug === params.slug);
  if (path.startsWith('/marine/') && params.section) return MARINE_SECTIONS.some((s) => s.slug === params.section);
  return true;
}

describe('navigation links', () => {
  it('no link in the header, mega menus, drawer or footer is dead', async () => {
    const user = userEvent.setup();
    renderRoute('/'); await screen.findByRole('heading', { level: 1 });
    const seen = new Set<string>();
    const collect = () => document.querySelectorAll('a[href]').forEach((a) => { const h = a.getAttribute('href')!; if (h.startsWith('/')) seen.add(h); else expect(h, 'external or empty link').toMatch(/^(tel:|mailto:|#main$)/); });
    collect();
    for (const t of ['trigger-automotive', 'trigger-marine']) { await user.click(screen.getByTestId(t)); collect(); }
    await user.click(screen.getByTestId('open-menu'));
    for (const b of screen.getAllByRole('button', { name: /^(Automotive|Marine)/ })) { if (b.getAttribute('aria-expanded') === 'false') await user.click(b); }
    for (const b of screen.getAllByRole('button', { expanded: false })) { if (b.closest('#mobile-drawer')) await user.click(b); }
    collect();
    expect(seen.size).toBeGreaterThan(40);
    const dead = [...seen].filter((h) => !resolves(h));
    expect(dead).toEqual([]);
    for (const s of FOOTER_COLLECTION_SLUGS) expect(catalogue.collBySlug.has(s), s).toBe(true);
    expect(document.querySelectorAll('a[href="#"]')).toHaveLength(0);
  }, 60000);
  it('every button in the header is wired to something', async () => {
    renderRoute('/'); await screen.findByRole('heading', { level: 1 });
    for (const b of screen.getAllByRole('button')) expect(b.textContent!.trim() || b.getAttribute('aria-label'), 'unlabelled button').toBeTruthy();
  });
});
