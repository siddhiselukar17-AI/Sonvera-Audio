import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { routes } from './routes';
import { CatalogueProvider } from './data/CatalogueContext';

const router = createBrowserRouter(routes);

export default function App() {
  return <CatalogueProvider><RouterProvider router={router} /></CatalogueProvider>;
}
