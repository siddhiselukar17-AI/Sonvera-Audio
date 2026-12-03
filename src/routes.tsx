import { lazy, type ComponentType } from 'react';
import type { RouteObject } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CatalogueGate } from './data/CatalogueContext';

const lz = (f: () => Promise<{ default: ComponentType }>) => lazy(f);
const Home = lz(() => import('./pages/Home'));
const Automotive = lz(() => import('./pages/Automotive'));
const Marine = lz(() => import('./pages/Marine'));
const MarineSection = lz(() => import('./pages/MarineSection'));
const Collections = lz(() => import('./pages/Collections'));
const CollectionPage = lz(() => import('./pages/CollectionPage'));
const ProductDetails = lz(() => import('./pages/ProductDetails'));
const Datasheet = lz(() => import('./pages/Datasheet'));
const SearchPage = lz(() => import('./pages/SearchPage'));
const About = lz(() => import('./pages/About'));
const News = lz(() => import('./pages/News'));
const NewsArticle = lz(() => import('./pages/NewsArticle'));
const Blog = lz(() => import('./pages/Blog'));
const BlogArticle = lz(() => import('./pages/BlogArticle'));
const Support = lz(() => import('./pages/Support'));
const Warranty = lz(() => import('./pages/Warranty'));
const Dealers = lz(() => import('./pages/Dealers'));
const Distributors = lz(() => import('./pages/Distributors'));
const Configurator = lz(() => import('./pages/Configurator'));
const Catalogues = lz(() => import('./pages/Catalogues'));
const Contact = lz(() => import('./pages/Contact'));
const Privacy = lz(() => import('./pages/Privacy'));
const Cookies = lz(() => import('./pages/Cookies'));
const NotFound = lz(() => import('./pages/NotFound'));

const gated = (C: ComponentType) => <CatalogueGate><C /></CatalogueGate>;

/** Every static path, used by the route smoke test and by the navigation check. */
export const STATIC_PATHS = ['/', '/automotive', '/marine', '/marine/reference-line', '/marine/on-board', '/marine/the-range', '/marine/design-details', '/marine/our-story', '/collections', '/search', '/about', '/news', '/blog', '/support', '/support/warranty', '/dealers', '/distributors', '/configurator', '/catalogues', '/contact', '/privacy', '/cookies'];

export const routes: RouteObject[] = [{
  element: <Layout />,
  children: [
    { index: true, element: gated(Home) },
    { path: 'automotive', element: gated(Automotive) },
    { path: 'marine', element: gated(Marine) },
    { path: 'marine/:section', element: <MarineSection /> },
    { path: 'collections', element: gated(Collections) },
    { path: 'collections/:slug', element: gated(CollectionPage) },
    { path: 'product/:slug', element: gated(ProductDetails) },
    { path: 'product/:slug/datasheet', element: gated(Datasheet) },
    { path: 'search', element: gated(SearchPage) },
    { path: 'about', element: <About /> },
    { path: 'news', element: <News /> },
    { path: 'news/:slug', element: <NewsArticle /> },
    { path: 'blog', element: <Blog /> },
    { path: 'blog/:slug', element: <BlogArticle /> },
    { path: 'support', element: <Support /> },
    { path: 'support/warranty', element: <Warranty /> },
    { path: 'dealers', element: gated(Dealers) },
    { path: 'distributors', element: <Distributors /> },
    { path: 'configurator', element: gated(Configurator) },
    { path: 'catalogues', element: gated(Catalogues) },
    { path: 'contact', element: gated(Contact) },
    { path: 'privacy', element: <Privacy /> },
    { path: 'cookies', element: <Cookies /> },
    { path: '*', element: <NotFound /> },
  ],
}];
