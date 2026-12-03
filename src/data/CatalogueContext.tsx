import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { loadCatalogue, type Catalogue } from './catalogue';
import { Spinner } from '../components/ui/Spinner';
import { ErrorState } from '../components/ui/ErrorState';

type State = { status: 'loading' } | { status: 'ready'; data: Catalogue } | { status: 'error'; error: Error };
const Ctx = createContext<{ state: State; reload: () => void } | null>(null);

export function CatalogueProvider({ children, preloaded }: { children: ReactNode; preloaded?: Catalogue }) {
  const [state, setState] = useState<State>(preloaded ? { status: 'ready', data: preloaded } : { status: 'loading' });
  const load = useCallback(() => {
    setState({ status: 'loading' });
    loadCatalogue().then((data) => setState({ status: 'ready', data }), (error: Error) => setState({ status: 'error', error }));
  }, []);
  useEffect(() => { if (!preloaded) load(); }, [load, preloaded]);
  return <Ctx.Provider value={{ state, reload: load }}>{children}</Ctx.Provider>;
}

export function useCatalogueState() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useCatalogueState must be used inside CatalogueProvider');
  return v;
}
/** Catalogue if loaded, otherwise null (for menus that should render before data arrives). */
export function useCatalogueOptional(): Catalogue | null {
  const { state } = useCatalogueState();
  return state.status === 'ready' ? state.data : null;
}
/** Catalogue guaranteed non-null: only call under <CatalogueGate>. */
export function useCatalogue(): Catalogue {
  const { state } = useCatalogueState();
  if (state.status !== 'ready') throw new Error('Catalogue not ready: wrap the page in <CatalogueGate>');
  return state.data;
}

export function CatalogueGate({ children }: { children: ReactNode }) {
  const { state, reload } = useCatalogueState();
  if (state.status === 'loading') return <div className="py-32"><Spinner label="Loading catalogue" /></div>;
  if (state.status === 'error') return <ErrorState title="The catalogue could not be loaded" message="Check your connection and try again." onRetry={reload} />;
  return <>{children}</>;
}
