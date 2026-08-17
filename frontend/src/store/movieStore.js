import { create } from "zustand";
import { fetchMovieInsights } from "../services/movieApi";

const MAX_RECENT = 5;

const useMovieStore = create((set, get) => ({
  movie:          null,
  insights:       null,
  isLoading:      false,
  error:          null,
  lastImdbId:     null,
  recentSearches: [],

  searchMovie: async (imdbId) => {
    const id = imdbId?.trim().toLowerCase();
    if (!id) return;
    if (id === get().lastImdbId && get().movie) return;

    set({ isLoading: true, error: null, movie: null, insights: null });

    // Sync to URL so the result is shareable
    const url = new URL(window.location);
    url.searchParams.set("id", id);
    window.history.pushState({}, "", url);

    try {
      const { movie, insights } = await fetchMovieInsights(id);

      const entry = { imdbId: movie.imdbId, title: movie.title, year: movie.year, poster: movie.poster };
      const prev  = get().recentSearches.filter((r) => r.imdbId !== movie.imdbId);
      const recentSearches = [entry, ...prev].slice(0, MAX_RECENT);

      set({ movie, insights, isLoading: false, lastImdbId: id, recentSearches });
    } catch (err) {
      set({ error: err.message || "Failed to load movie.", isLoading: false });
    }
  },

  /** Read ?id= from URL on first mount and auto-load */
  readUrlParam: () => {
    const id = new URLSearchParams(window.location.search).get("id");
    if (id) get().searchMovie(id);
  },

  reset: () => {
    const url = new URL(window.location);
    url.searchParams.delete("id");
    window.history.pushState({}, "", url);
    set({ movie: null, insights: null, error: null, lastImdbId: null });
  },
}));

export default useMovieStore;
