import { useEffect, useState } from 'react';
import { loadCatalog, type CatalogIndex } from '../services/data';

export interface AsyncState<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

export function useAsync<T>(fn: () => Promise<T>, deps: unknown[]): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({ data: null, error: null, loading: true });
  useEffect(() => {
    let alive = true;
    setState((s) => ({ data: s.data, error: null, loading: true }));
    fn()
      .then((data) => alive && setState({ data, error: null, loading: false }))
      .catch((e: Error) => alive && setState({ data: null, error: e.message, loading: false }));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}

let cached: CatalogIndex | null = null;
/** Catalog is loaded once by <App/>; pages can read it synchronously through this hook. */
export function useCatalog(): CatalogIndex {
  if (!cached) throw new Error('Catalog not loaded yet');
  return cached;
}
export function setCatalog(c: CatalogIndex) {
  cached = c;
}
export const catalogPromise = () => loadCatalog().then((c) => (setCatalog(c), c));
