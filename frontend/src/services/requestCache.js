const DEFAULT_TTL_MS = 30_000;
const DEFAULT_MAX_ENTRIES = 64;

/** Cache successful GET responses briefly and share identical in-flight requests. */
export function createRequestCache({
  ttlMs = DEFAULT_TTL_MS,
  maxEntries = DEFAULT_MAX_ENTRIES,
  now = Date.now,
} = {}) {
  const values = new Map();
  const pending = new Map();

  return function cachedGet(url, fetchJson) {
    const cached = values.get(url);
    if (cached && cached.expiresAt > now()) {
      values.delete(url);
      values.set(url, cached);
      return Promise.resolve(cached.value);
    }
    if (cached) values.delete(url);

    const inFlight = pending.get(url);
    if (inFlight) return inFlight;

    const request = Promise.resolve()
      .then(fetchJson)
      .then((value) => {
        values.set(url, { value, expiresAt: now() + ttlMs });
        while (values.size > maxEntries) values.delete(values.keys().next().value);
        return value;
      })
      .finally(() => {
        if (pending.get(url) === request) pending.delete(url);
      });

    pending.set(url, request);
    return request;
  };
}
