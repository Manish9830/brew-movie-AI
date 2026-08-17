import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

/**
 * Pre-configured Axios instance.
 * - Base URL from env (falls back to /api for Vite proxy in dev)
 * - 30s timeout (AI calls can be slow)
 * - Response interceptor normalises all errors to a plain Error with .message
 */
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.message ||
      err.message ||
      "An unexpected error occurred.";
    return Promise.reject(new Error(message));
  }
);

// ─── API Calls ─────────────────────────────────────────────────────────────

/** Fetch just movie metadata (no AI) */
export const fetchMovieDetails = async (imdbId) => {
  const { data } = await apiClient.get(`/movies/${imdbId}`);
  return data.data;
};

/**
 * Fetch movie metadata + AI insights in one round-trip.
 * Returns { movie, insights }
 */
export const fetchMovieInsights = async (imdbId) => {
  const { data } = await apiClient.get(`/movies/${imdbId}/insights`);
  return data.data; // { movie, insights }
};

/**
 * Search movies by title. Returns up to 5 suggestions.
 * @param {string} query
 */
export const searchMoviesByTitle = async (query) => {
  const { data } = await apiClient.get(`/movies/search`, { params: { q: query } });
  return data.data; // array of { imdbId, title, year, poster }
};

export default apiClient;
