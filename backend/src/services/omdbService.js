const axios = require("axios");
const { createError } = require("../utils/asyncHandler");

const OMDB_URL = "https://www.omdbapi.com";

// ─────────────────────────────────────────────────────────────────────────────
// fetchMovieById
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Fetches complete movie data from OMDB by IMDb ID.
 *
 * ONE request with `plot=full` returns every field we need:
 * title, year, rating, runtime, genre, director, writer, actors,
 * plot, language, awards, poster, ratings (IMDb/RT/Metacritic), box office.
 *
 * Zero N+1 queries — nothing else needs to be fetched separately.
 *
 * @param  {string} imdbId  e.g. "tt0133093"
 * @returns {Promise<MovieData>}
 */
const fetchMovieById = async (imdbId) => {
  const apiKey = process.env.OMDB_API_KEY;
  if (!apiKey) throw createError("OMDB_API_KEY is not configured.", 500);

  let res;
  try {
    res = await axios.get(OMDB_URL, {
      params: { apikey: apiKey, i: imdbId, plot: "full" },
      timeout: 10000,
    });
  } catch (err) {
    if (err.code === "ECONNABORTED")
      throw createError("Movie database request timed out.", 504);
    if (err.code === "ENOTFOUND")
      throw createError("Cannot reach movie database. Check your internet connection.", 502);
    throw createError("Could not reach movie database.", 502);
  }

  const d = res.data;
  if (d.Response === "False") throw createError(d.Error || "Movie not found.", 404);

  return normalise(d);
};

// ─────────────────────────────────────────────────────────────────────────────
// searchMoviesByTitle
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Searches OMDB by title string. Returns up to 8 lightweight suggestions.
 * Used for the live search-as-you-type dropdown in the frontend.
 *
 * @param  {string} query  Partial or full movie title
 * @returns {Promise<SearchResult[]>}
 */
const searchMoviesByTitle = async (query) => {
  const apiKey = process.env.OMDB_API_KEY;
  if (!apiKey) throw createError("OMDB_API_KEY is not configured.", 500);

  const q = query?.trim();
  if (!q || q.length < 2)
    throw createError("Search query must be at least 2 characters.", 400);

  let res;
  try {
    res = await axios.get(OMDB_URL, {
      params: { apikey: apiKey, s: q, type: "movie" },
      timeout: 10000,
    });
  } catch (err) {
    if (err.code === "ECONNABORTED") throw createError("Search timed out.", 504);
    throw createError("Could not reach movie database.", 502);
  }

  const d = res.data;

  // "Movie not found!" is a normal empty result — not a real error
  if (d.Response === "False") {
    if (d.Error === "Movie not found!") return [];
    throw createError(d.Error || "Search failed.", 400);
  }

  return (d.Search || []).slice(0, 8).map((m) => ({
    imdbId: m.imdbID,
    title:  m.Title,
    year:   m.Year,
    poster: m.Poster !== "N/A" ? m.Poster : null,
    type:   m.Type,
  }));
};

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

/** Maps raw OMDB response fields into a clean, consistent shape */
const normalise = (d) => ({
  imdbId:     d.imdbID,
  title:      d.Title,
  year:       d.Year,
  rated:      clean(d.Rated),
  released:   clean(d.Released),
  runtime:    clean(d.Runtime),
  genre:      clean(d.Genre),
  director:   clean(d.Director),
  writer:     clean(d.Writer),
  actors:     clean(d.Actors),
  plot:       clean(d.Plot),
  language:   clean(d.Language),
  country:    clean(d.Country),
  awards:     clean(d.Awards),
  poster:     clean(d.Poster),
  ratings:    Array.isArray(d.Ratings) ? d.Ratings : [],
  imdbRating: clean(d.imdbRating),
  imdbVotes:  clean(d.imdbVotes),
  boxOffice:  clean(d.BoxOffice),
  type:       d.Type,
});

/** Converts OMDB's "N/A" sentinel to null */
const clean = (v) => (!v || v === "N/A" ? null : v);

module.exports = { fetchMovieById, searchMoviesByTitle };
