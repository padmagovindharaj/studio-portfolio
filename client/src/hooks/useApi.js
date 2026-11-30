import { useEffect, useState } from 'react';

/**
 * Runs `load(signal)` whenever `deps` change and returns { data, error, loading }.
 * Results are tagged with the deps they were loaded for, so a change of deps
 * shows `loading` immediately without resetting state inside the effect.
 */
export function useApi(load, deps) {
  const key = JSON.stringify(deps);
  const [result, setResult] = useState({ key: null, data: null, error: null });

  useEffect(() => {
    const ctrl = new AbortController();
    load(ctrl.signal)
      .then((data) => setResult({ key, data, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') setResult({ key, data: null, error });
      });
    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const current = result.key === key;
  return { data: current ? result.data : null, error: current ? result.error : null, loading: !current };
}
