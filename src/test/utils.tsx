import { render } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { routes } from '../routes';
import { CatalogueProvider } from '../data/CatalogueContext';
import { buildCatalogue } from '../data/catalogue';
import products from '../data/generated/products.json';
import collections from '../data/generated/collections.json';
import type { Collection, Product } from '../types';

export const catalogue = buildCatalogue(products as unknown as Product[], collections as unknown as Collection[]);

export function renderRoute(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  const utils = render(<CatalogueProvider preloaded={catalogue}><RouterProvider router={router} /></CatalogueProvider>);
  return { ...utils, router };
}
