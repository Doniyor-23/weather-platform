const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
async function get(path, signal) {
  const ctrl = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => { timedOut = true; ctrl.abort(); }, 15000);
  const cancel = () => ctrl.abort();
  signal?.addEventListener('abort', cancel);
  try {
    const res = await fetch(`${BASE}/api${path}`, { signal: ctrl.signal });
    const data = await res.json().catch(() => null);
    if (res.status === 429) throw new Error('So‘rovlar juda ko‘p. Bir daqiqadan so‘ng urinib ko‘ring.');
    if (!res.ok || !data) throw new Error('Ma’lumot olinmadi. Birozdan so‘ng qayta urinib ko‘ring.');
    return data;
  } catch (e) {
    if (timedOut) throw new Error('Server javob bermadi. Qayta urinib ko‘ring.');
    if (e instanceof TypeError) throw new Error('Server bilan aloqa yo‘q. Internetni tekshiring.');
    throw e;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', cancel);
  }
}
export const searchCities = (q, signal) => get(`/cities?q=${encodeURIComponent(q)}`, signal);
export const getForecast = (c, signal) => get(`/forecast?lat=${c.latitude}&lon=${c.longitude}`, signal);
