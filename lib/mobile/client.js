import { useEffect, useState } from 'react';

const BASE = '/api/mobile';

async function request(path, options) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  let body = null;
  try { body = await res.json(); } catch { /* ignore */ }
  if (!res.ok) throw new Error((body && body.error) || `Request failed: ${res.status}`);
  return body;
}

export const api = {
  home: () => request('/home'),
  verify: () => request('/verify'),
  asset: (id) => request(`/assets/${encodeURIComponent(id)}`),
  capture: (id) => request(`/capture/${encodeURIComponent(id)}`),
  approvals: () => request('/approvals'),
  submitVerification: (id, payload) => request(`/verify/${encodeURIComponent(id)}`, { method: 'POST', body: JSON.stringify(payload) }),
  decide: (id, decision) => request(`/approvals/${encodeURIComponent(id)}/${decision}`, { method: 'POST' }),
};

export function useApi(fn, deps = []) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  useEffect(() => {
    // A falsy `fn` means there is nothing to fetch yet (e.g. a dynamic route param
    // hasn't hydrated). Stay in the loading state instead of firing a request for
    // `/assets/undefined`.
    if (!fn) return undefined;
    let alive = true;
    setState({ data: null, error: null, loading: true });
    Promise.resolve(fn())
      .then((data) => alive && setState({ data, error: null, loading: false }))
      .catch((error) => alive && setState({ data: null, error, loading: false }));
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}
