// Small per-IP rate limiter (kept in memory of the running server instance).
const store = globalThis.__dlRate || (globalThis.__dlRate = new Map());
export const ipOf = (req) => (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'unknown';
export function tooMany(key, limit, windowMs) {
  const now = Date.now();
  const fresh = (store.get(key) || []).filter((t) => now - t < windowMs);
  store.set(key, fresh);
  return fresh.length >= limit;
}
export function addHit(key) {
  const now = Date.now();
  const rec = store.get(key) || [];
  rec.push(now);
  store.set(key, rec);
  if (store.size > 5000) for (const [k, v] of store) if (!v.length || now - v[v.length - 1] > 3600000) store.delete(k);
}
export const clearHits = (key) => store.delete(key);
