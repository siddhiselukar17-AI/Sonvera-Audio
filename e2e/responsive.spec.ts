import { expect, test, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

type P = { slug: string; layout: string; technologies: unknown[]; compat: unknown[] };
const list = JSON.parse(fs.readFileSync(path.resolve('src/data/generated/products.json'), 'utf8')) as P[];
const engineered = list.find((p) => p.layout === 'engineered' && p.technologies.length)!.slug;
const accessory = list.find((p) => p.layout === 'accessory' && p.compat.length)!.slug;

const VIEWPORTS = [
  { name: 'mobile', width: 375, height: 812, columns: 1, desktop: false },
  { name: 'tablet', width: 768, height: 1024, columns: 2, desktop: false },
  { name: 'desktop', width: 1280, height: 800, columns: 3, desktop: true },
];
const ROUTES: [string, string][] = [
  ['home', '/'], ['automotive', '/automotive'], ['marine', '/marine'], ['marine-design', '/marine/design-details'], ['collections', '/collections'],
  ['collection-speakers', '/collections/auto-speakers'], ['collection-accessories', '/collections/auto-accessories'], ['collection-empty', '/collections/miscellaneous'],
  ['product-engineered', `/product/${engineered}`], ['product-accessory', `/product/${accessory}`], ['datasheet', `/product/${engineered}/datasheet`],
  ['search', '/search?q=zenith'], ['about', '/about'], ['news', '/news'], ['news-article', '/news/zenith-reference-line-arrives'], ['blog', '/blog'],
  ['blog-article', '/blog/planning-a-system-from-the-doors-out'], ['support', '/support'], ['warranty', '/support/warranty'], ['dealers', '/dealers'],
  ['distributors', '/distributors'], ['configurator', '/configurator'], ['catalogues', '/catalogues'], ['contact', '/contact'], ['privacy', '/privacy'], ['cookies', '/cookies'], ['not-found', '/nope'],
];

const SHOTS = path.resolve('e2e-screens');

/** Elements that stick out past the right edge and are not inside a clipping or scrolling container. */
async function overflowingElements(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const out: string[] = [];
    const clips = (el: Element) => {
      for (let a = el.parentElement; a && a !== document.body && a !== document.documentElement; a = a.parentElement) {
        const cs = getComputedStyle(a);
        if (/(auto|scroll|hidden|clip)/.test(cs.overflowX)) return true;
        if (a.tagName.toLowerCase() === 'svg') return true;
      }
      return false;
    };
    document.querySelectorAll('body *').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      if (r.right > vw + 1.5 && !clips(el) && getComputedStyle(el).position !== 'fixed') out.push(`${el.tagName.toLowerCase()}.${String((el as HTMLElement).className).slice(0, 60)} right=${Math.round(r.right)}`);
    });
    return out.slice(0, 8);
  });
}

async function settle(page: Page) {
  await page.waitForLoadState('networkidle');
  await page.waitForSelector('h1', { timeout: 15000 });
}

for (const vp of VIEWPORTS) {
  test.describe(`${vp.name} ${vp.width}px`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });
    test.beforeEach(async ({ page }) => { await page.addInitScript(() => localStorage.setItem('sonvera-cookie-choice', 'accepted')); });

    test('every page renders without horizontal overflow or console errors', async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(`pageerror ${e.message}`));
      page.on('console', (m) => { if (m.type() === 'error') errors.push(`console ${m.text()}`); });
      fs.mkdirSync(path.join(SHOTS, String(vp.width)), { recursive: true });
      const problems: string[] = [];
      for (const [name, url] of ROUTES) {
        await page.goto(url); await settle(page);
        const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
        if (scrollW > vp.width + 1) problems.push(`${url}: documentElement scrollWidth ${scrollW}`);
        const off = await overflowingElements(page);
        if (off.length) problems.push(`${url}: ${off.join(' | ')}`);
        await page.screenshot({ path: path.join(SHOTS, String(vp.width), `${name}.png`), fullPage: false });
      }
      expect(problems, problems.join('\n')).toEqual([]);
      expect(errors, errors.join('\n')).toEqual([]);
    });

    test('navigation works at this width', async ({ page }) => {
      await page.goto('/'); await settle(page);
      if (vp.desktop) {
        await expect(page.getByTestId('open-menu')).toBeHidden();
        await page.getByTestId('trigger-automotive').hover();
        const panel = page.getByRole('region', { name: 'Automotive menu' });
        await expect(panel).toBeVisible();
        await panel.getByRole('link', { name: 'Speakers', exact: true }).click();
        await expect(page).toHaveURL(/\/collections\/auto-speakers$/);
        await page.getByTestId('trigger-marine').click();
        await expect(page.getByRole('region', { name: 'Marine menu' })).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(page.getByRole('region', { name: 'Marine menu' })).toBeHidden();
      } else {
        await expect(page.getByTestId('trigger-automotive')).toBeHidden();
        const burger = page.getByTestId('open-menu');
        const box = await burger.boundingBox();
        expect(box!.width).toBeGreaterThanOrEqual(44); expect(box!.height).toBeGreaterThanOrEqual(44);
        await burger.click();
        const dlg = page.getByRole('dialog', { name: 'Main menu' });
        await expect(dlg).toBeVisible();
        await dlg.getByRole('button', { name: /Marine/ }).click();
        await dlg.getByRole('link', { name: 'On Board' }).click();
        await expect(page).toHaveURL(/\/marine\/on-board$/);
        await expect(dlg).toBeHidden();
        await burger.click(); await page.keyboard.press('Escape'); await expect(dlg).toBeHidden();
      }
    });

    test('collection grid columns, filters and sorting adapt', async ({ page }) => {
      await page.goto('/collections/auto-speakers'); await settle(page);
      const xs = await page.locator('main article').evaluateAll((els) => [...new Set(els.slice(0, 12).map((e) => Math.round(e.getBoundingClientRect().left)))]);
      expect(xs.length, `columns at ${vp.width}: ${xs}`).toBe(vp.columns);
      const filterBtn = page.getByRole('button', { name: /^Filters/ });
      const count = page.getByTestId('result-count');
      const before = await count.textContent();
      if (vp.desktop) {
        await expect(filterBtn).toBeHidden();
        await page.getByRole('complementary', { name: 'Filters' }).getByRole('checkbox').first().check();
      } else {
        await expect(page.getByRole('complementary', { name: 'Filters' })).toBeHidden();
        await filterBtn.click();
        const sheet = page.getByRole('dialog', { name: 'Filters' });
        await expect(sheet).toBeVisible();
        await sheet.getByRole('checkbox').first().check();
        await sheet.getByRole('button', { name: /^Show \d+/ }).click();
        await expect(sheet).toBeHidden();
      }
      await expect(count).not.toHaveText(before!);
      await expect(page).toHaveURL(/productType=|size=|rms=|impedance=|class=/);
      await page.getByLabel('Sort by').selectOption('name-asc');
      await expect(page).toHaveURL(/sort=name-asc/);
    });

    test('search and product navigation', async ({ page }) => {
      await page.goto('/'); await settle(page);
      await page.getByTestId('open-search').click();
      await page.getByRole('combobox').fill('subwoofer');
      await expect(page.getByRole('option').first()).toBeVisible();
      await page.getByRole('combobox').press('Enter');
      await expect(page).toHaveURL(/\/search\?q=subwoofer/);
      await page.locator('main article a').first().click();
      await expect(page).toHaveURL(/\/product\//);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(page.getByRole('tab').first()).toBeVisible();
    });

    test('contact form validates in the browser', async ({ page }) => {
      await page.goto('/contact'); await settle(page);
      const form = page.getByRole('form', { name: 'Contact form' });
      await form.getByRole('button', { name: 'Send message' }).click();
      await expect(form.getByRole('alert').first()).toBeVisible();
      await form.getByLabel('Name').fill('Ada Lovelace');
      await form.getByLabel('Email address').fill('ada@example.com');
      await form.getByLabel('Subject').selectOption('general');
      await form.getByLabel('Message').fill('Hello, I would like some advice about a system for my car.');
      await form.getByRole('checkbox').check();
      await form.getByRole('button', { name: 'Send message' }).click();
      await expect(page.getByRole('status').filter({ hasText: 'not sent' })).toBeVisible();
    });

    test('footer newsletter validates', async ({ page }) => {
      await page.goto('/about'); await settle(page);
      const f = page.getByRole('contentinfo').getByRole('form', { name: 'Newsletter signup' });
      await f.scrollIntoViewIfNeeded();
      await f.getByRole('button', { name: 'Subscribe' }).click();
      await expect(f.getByRole('alert')).toHaveCount(2);
      await f.getByLabel('Email address').fill('fan@example.com');
      await f.getByRole('checkbox').check();
      await f.getByRole('button', { name: 'Subscribe' }).click();
      await expect(page.getByRole('contentinfo').getByRole('status')).toContainText('Thank you');
    });
  });
}
