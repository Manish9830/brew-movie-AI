const router = require("express").Router();
const { getMovieDetails, getMovieInsights, searchMovies } = require("../controllers/movieController");
const { validateImdbId } = require("../middleware/validateImdbId");
const { aiLimiter } = require("../middleware/rateLimiter");
const { asyncHandler } = require("../utils/asyncHandler");

/**
 * GET /api/movies/search?q=batman
 * Title search — must come BEFORE /:imdbId to avoid route conflict
 */
router.get("/search", asyncHandler(searchMovies));

/**
 * GET /api/movies/:imdbId
 * Basic movie data (poster, cast, plot, ratings).
 */
router.get("/:imdbId", validateImdbId, getMovieDetails);

/**
 * GET /api/movies/:imdbId/insights
 * Movie data + AI sentiment analysis. Extra rate-limited due to Groq cost.
 */
router.get("/:imdbId/insights", validateImdbId, aiLimiter, getMovieInsights);

module.exports = router;
