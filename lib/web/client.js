import { useEffect, useState } from 'react';

const BASE = '/api/web';

export async function get(path, params) {
  const qs = params ? `?${new URLSearchParams(
    Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== ''))
  )}` : '';
  const res = await fetch(`${BASE}${path}${qs}`);
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error((body && body.error) || `Request failed: ${res.status}`);
  return body;
}

export async function post(path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error((data && data.error) || `Request failed: ${res.status}`);
  return data;
}

/**
 * Fetch on mount and whenever `deps` (or the serialized `params`) change.
 *
 * Returns `loading` only for the first fetch (nothing to show yet) and
 * `refreshing` while a later fetch is in flight over data already on screen.
 * A cancel guard ensures a slow earlier response can never overwrite a newer one.
 */
export function useApi(path, params, deps = []) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const key = JSON.stringify(params || {});
  useEffect(() => {
    let cancelled = false;
    setData((prev) => { if (prev) setRefreshing(true); else setLoading(true); return prev; });
    get(path, params)
      .then((d) => { if (!cancelled) { setData(d); setError(null); } })
      .catch((e) => { if (!cancelled) setError(e); })
      .finally(() => { if (!cancelled) { setLoading(false); setRefreshing(false); } });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, key, ...deps]);
  return { data, error, loading, refreshing };
}
