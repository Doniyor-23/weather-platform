import { ApiError } from '../middleware/errors.js';
const cache = new Map();
const TTL = 5 * 60 * 1000;
export async function getJson(base, params) {
  const url = `${base}?${new URLSearchParams(params)}`;
  const hit = cache.get(url);
  if (hit && Date.now() - hit.at < TTL) return hit.data;
  let res;
  try { res = await fetch(url, { signal: AbortSignal.timeout(10000) }); }
  catch { throw new ApiError(502, 'Weather provider is unreachable'); }
  if (res.status === 429) throw new ApiError(429, 'Too many requests');
  if (!res.ok) throw new ApiError(502, `Weather provider error (${res.status})`);
  const data = await res.json().catch(() => { throw new ApiError(502, 'Invalid provider response'); });
  if (cache.size > 500) cache.clear();
  cache.set(url, { at: Date.now(), data });
  return data;
}
