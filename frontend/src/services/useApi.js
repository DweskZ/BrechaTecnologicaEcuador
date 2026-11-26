import { useState, useEffect } from "react";

// Stale-while-revalidate: `loading` is true only until the first result arrives.
// When the dependencies change (a filter, a year) the previous data stays on screen
// and `refreshing` is true, so the UI updates in place instead of flashing a skeleton
// and remounting charts.
export function useApi(fetcher, deps = [], enabled = true) {
  const [data, setData] = useState(null);
  const [pending, setPending] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!enabled) {
      setPending(false);
      return undefined;
    }
    let cancelled = false;
    setPending(true);
    setError(null);
    fetcher()
      .then((d) => { if (!cancelled) setData(d); })
      .catch((e) => { if (!cancelled) setError(e.message); })
      .finally(() => { if (!cancelled) setPending(false); });
    return () => { cancelled = true; };
    // Callers pass explicit deps so inline fetchers do not refetch on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, enabled]);

  const hasData = data !== null;
  return { data, loading: pending && !hasData, refreshing: pending && hasData, error };
}
