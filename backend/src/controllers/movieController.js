const { fetchMovieById, searchMoviesByTitle } = require("../services/omdbService");
const { generateInsights } = require("../services/groqService");
const { get, set, CACHE_KEYS, TTL } = require("../utils/cache");
const { asyncHandler } = require("../utils/asyncHandler");

/**
 * GET /api/movies/:imdbId
 * Returns basic movie details (poster, cast, metadata, plot).
 * Cached for 1 hour.
 */
const getMovieDetails = asyncHandler(async (req, res) => {
  const { imdbId } = req.params;
  const key = CACHE_KEYS.movie(imdbId);

  const cached = get(key);
  if (cached) return res.json({ success: true, cached: true, data: cached });

  const movie = await fetchMovieById(imdbId);
  set(key, movie, TTL.MOVIE);

  res.json({ success: true, cached: false, data: movie });
});

/**
 * GET /api/movies/:imdbId/insights
 * Returns movie details + AI sentiment analysis in a single response.
 *
 * Cache strategy (no N+1):
 *  1. Check movie cache  → skip OMDB call if hit
 *  2. Check insights cache → skip Groq call if hit
 *  3. Fetch only what's missing
 *  4. Return both together
 */
const getMovieInsights = asyncHandler(async (req, res) => {
  const { imdbId } = req.params;

  const movieKey    = CACHE_KEYS.movie(imdbId);
  const insightsKey = CACHE_KEYS.insights(imdbId);

  // Pull both from cache in one synchronous pass
  let movie    = get(movieKey);
  let insights = get(insightsKey);

  // Only fetch what's missing
  if (!movie) {
    movie = await fetchMovieById(imdbId);
    set(movieKey, movie, TTL.MOVIE);
  }

  if (!insights) {
    insights = await generateInsights(movie);
    set(insightsKey, insights, TTL.INSIGHTS);
  }

  res.json({
    success: true,
    cached: { movie: !!get(movieKey), insights: !!get(insightsKey) },
    data: { movie, insights },
  });
});

/**
 * GET /api/movies/search?q=batman
 * Searches OMDB by title. Results cached for 10 minutes.
 * Exported as a plain async fn — wrapped with asyncHandler in the router.
 */
const searchMovies = async (req, res) => {
  const q = req.query.q?.trim();
  if (!q || q.length < 2)
    return res.status(400).json({ success: false, message: "Query must be at least 2 characters." });

  const cacheKey = `search:${q.toLowerCase()}`;
  const cached = get(cacheKey);
  if (cached) return res.json({ success: true, cached: true, data: cached });

  const results = await searchMoviesByTitle(q);
  set(cacheKey, results, 600); // 10 min TTL

  res.json({ success: true, cached: false, data: results });
};

module.exports = { getMovieDetails, getMovieInsights, searchMovies };
