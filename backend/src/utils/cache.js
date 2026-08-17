const NodeCache = require("node-cache");

/**
 * Shared in-memory cache (node-cache).
 *
 * TTL strategy:
 *   MOVIE    → 1 hour   (OMDB data is stable; rarely changes within a day)
 *   INSIGHTS → 6 hours  (Groq calls are expensive; long TTL is fine)
 *   SEARCH   → 10 min   (title searches can change; short TTL keeps them fresh)
 *
 * Note: cache resets on server restart. For production at scale,
 * swap this wrapper for Redis — no other file needs to change.
 */
const store = new NodeCache({
  stdTTL:      3600,  // default TTL: 1 hour
  checkperiod: 600,   // sweep expired keys every 10 min
  useClones:   false, // skip deep-cloning for performance
});

const CACHE_KEYS = {
  movie:    (id) => `movie:${id}`,
  insights: (id) => `insights:${id}`,
  search:   (q)  => `search:${q}`,
};

const TTL = {
  MOVIE:    3600,   // 1 hour
  INSIGHTS: 21600,  // 6 hours
  SEARCH:   600,    // 10 minutes
};

/** Returns cached value or null (never throws) */
const get = (key) => {
  const val = store.get(key);
  return val !== undefined ? val : null;
};

/** Stores a value with optional TTL override */
const set = (key, value, ttl) => store.set(key, value, ttl);

/** Removes a key */
const del = (key) => store.del(key);

module.exports = { get, set, del, CACHE_KEYS, TTL };
