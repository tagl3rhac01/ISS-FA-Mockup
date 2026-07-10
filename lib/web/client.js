import { useEffect, useRef, useState } from 'react';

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
 * `loading` is true only for the first fetch (nothing on screen yet); `refreshing`
 * is true while a later fetch runs over data already shown. A cancel guard stops a
 * slow earlier response from overwriting a newer one.
 *
 * Whether this is a first load or a refresh is tracked with a ref, and the flags are
 * set directly in the effect body. (An earlier version peeked at prior state from
 * inside a `setData` updater and called setLoading there; because that updater runs
 * lazily during React's render pass, a fast fetch could resolve and set loading=false
 * *before* the updater ran and set it back to true — leaving the page stuck on its
 * Loading state. Never call setState from inside another setState's updater.)
 */
export function useApi(path, params, deps = []) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const hasData = useRef(false);
  const key = JSON.stringify(params ?? {});
  useEffect(() => {
    let cancelled = false;
    if (hasData.current) setRefreshing(true); else setLoading(true);
    get(path, params)
      .then((d) => { if (!cancelled) { setData(d); hasData.current = true; setError(null); } })
      .catch((e) => { if (!cancelled) setError(e); })
      .finally(() => { if (!cancelled) { setLoading(false); setRefreshing(false); } });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, key, ...deps]);
  return { data, error, loading, refreshing };
}
