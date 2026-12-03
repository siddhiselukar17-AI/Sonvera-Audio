# Sonvera Audio (audison-inspired-site)

An original, fictional **demonstration website** for premium automotive and marine audio, built with
React 19, Vite, TypeScript, Tailwind CSS 4, React Router 7, Vitest and Playwright.

> **Sonvera Audio is not a real company and is not affiliated with Audison or any other audio brand.**
> All names, copy, specifications, SKUs, dealers, news and artwork are original and fictional.
> The reference website was used only to study structure and user experience.

## Run it

```bash
npm install
npm run dev          # development server
npm run build        # type-check + production build to dist/
npm run preview      # serve the production build
npm test             # Vitest: unit, component and route tests
npm run test:e2e     # Playwright at 375, 768 and 1280 px (needs: npx playwright install chromium, and a build)
npm run catalogue    # regenerate src/data/generated/* from ../research (dev only)
```

## What is in it

| Area | Routes |
|---|---|
| Home, Automotive, Marine | `/`, `/automotive`, `/marine`, `/marine/:section` (5 pages) |
| Catalogue | `/collections`, `/collections/:slug` (51), `/product/:slug` (282), `/product/:slug/datasheet`, `/search` |
| Content | `/about`, `/news`, `/news/:slug` (24), `/blog`, `/blog/:slug` (8) |
| Support | `/support`, `/support/warranty`, `/dealers`, `/distributors`, `/contact` |
| Tools | `/configurator`, `/catalogues` |
| Legal and errors | `/privacy`, `/cookies`, `*` (404) |

Functionality: desktop mega menus (hover, click, keyboard, Escape), mobile drawer with accordions, search overlay with
live suggestions and a results page, collection filters (facets from each collection), sorting, pagination with URL-synced
state, mobile filter sheet, product pages with two layouts, related products, printable datasheets, contact / newsletter /
warranty forms with validation, cookie notice, sound-pack configurator, dealer finder, hotspot explorer, loading, error and
empty states.

## Data architecture

* `research/` (a sibling folder, **not** part of the app) holds the reference analysis. Nothing in `src/` imports it.
* `scripts/build-catalogue.ts` reads the research for **shape only** (taxonomy, which collections exist, which filters each
  uses, which products have specification tables) and writes original data to `src/data/generated/`
  (`products.json`: 282 products, `collections.json`: 51 collections). Output is deterministic (seeded) and committed.
* Two product layouts: `engineered` (spec tables, features, technologies, documents; 129 products) and `accessory`
  (overview, compatibility; 153 products with no spec table).
* Seven collections are intentionally empty. They stay routable with an explanatory state and are hidden from menus.
* The catalogue loads as a separate chunk via `CatalogueProvider` / `CatalogueGate`, with loading and retry states.

## Known limitations

* No backend: the contact, newsletter and warranty forms validate and then confirm locally. **Nothing is sent or stored.**
* Product artwork is generated SVG, not photography. No videos are included.
* The datasheet and catalogue "downloads" use the browser's print dialog (save as PDF).
* English only; there is no language switcher.
* Dealers, distributors, vehicles and people are fictional.
