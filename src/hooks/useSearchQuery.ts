import { useCallback } from 'react';
import { useSearchParams } from 'react-router';

/** The search lives in the URL: reloading, sharing or coming Back keeps the results. */
export function useSearchQuery() {
  const [params, setParams] = useSearchParams();
  const query = params.get('search') ?? '';

  const setQuery = useCallback(
    (value: string) => {
      // Narrowing the list isn't a new page: no history entry, no jump to the top.
      setParams(value ? { search: value } : {}, { replace: true, preventScrollReset: true });
    },
    [setParams],
  );

  return [query, setQuery] as const;
}
