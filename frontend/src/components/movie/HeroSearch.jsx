import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Clapperboard, X, Clock, Sparkles, ChevronRight } from "lucide-react";
import useMovieStore from "../../store/movieStore";
import { searchMoviesByTitle } from "../../services/movieApi";

const EXAMPLES = [
  { id: "tt0133093", label: "The Matrix" },
  { id: "tt0468569", label: "The Dark Knight" },
  { id: "tt1375666", label: "Inception" },
  { id: "tt0110912", label: "Pulp Fiction" },
  { id: "tt0816692", label: "Interstellar" },
];

/** Debounce helper */
function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export default function HeroSearch({ showHero }) {
  const { searchMovie, reset, isLoading, recentSearches } = useMovieStore();

  const [query, setQuery]           = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [searching, setSearching]   = useState(false);
  const [showDrop, setShowDrop]     = useState(false);
  const [activeIdx, setActiveIdx]   = useState(-1);
  const [error, setError]           = useState("");

  const inputRef    = useRef(null);
  const dropRef     = useRef(null);
  const debouncedQ  = useDebounce(query, 320);

  // IMDb ID pattern
  const isImdbId = /^tt\d{7,8}$/i.test(query.trim());

  // ── Fetch suggestions when debounced query changes ──────────────────────
  useEffect(() => {
    const q = debouncedQ.trim();

    // If it looks like an IMDb ID, skip suggestions
    if (!q || q.length < 2 || /^tt/i.test(q)) {
      setSuggestions([]);
      setShowDrop(false);
      return;
    }

    let cancelled = false;
    setSearching(true);

    searchMoviesByTitle(q)
      .then((results) => {
        if (cancelled) return;
        setSuggestions(results);
        setShowDrop(results.length > 0);
        setActiveIdx(-1);
      })
      .catch(() => {
        if (!cancelled) setSuggestions([]);
      })
      .finally(() => {
        if (!cancelled) setSearching(false);
      });

    return () => { cancelled = true; };
  }, [debouncedQ]);

  // ── Close dropdown on outside click ─────────────────────────────────────
  useEffect(() => {
    const handler = (e) => {
      if (!dropRef.current?.contains(e.target) && !inputRef.current?.contains(e.target)) {
        setShowDrop(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ── Submit (either pick suggestion or use raw input) ─────────────────────
  const handleSubmit = useCallback((e) => {
    e?.preventDefault();
    const q = query.trim();
    if (!q) { setError("Enter a movie title or IMDb ID."); return; }

    // If it's a valid IMDb ID, search directly
    if (/^tt\d{7,8}$/i.test(q)) {
      setError("");
      setShowDrop(false);
      searchMovie(q.toLowerCase());
      return;
    }

    // If there's a highlighted suggestion, use it
    if (activeIdx >= 0 && suggestions[activeIdx]) {
      selectSuggestion(suggestions[activeIdx]);
      return;
    }

    // If there's any suggestion at all, use the first one
    if (suggestions.length > 0) {
      selectSuggestion(suggestions[0]);
      return;
    }

    setError("No results found. Try a different title or paste an IMDb ID.");
  }, [query, activeIdx, suggestions]);

  const selectSuggestion = useCallback((movie) => {
    setQuery(movie.title);
    setSuggestions([]);
    setShowDrop(false);
    setError("");
    searchMovie(movie.imdbId);
  }, [searchMovie]);

  const handleClear = () => {
    setQuery("");
    setSuggestions([]);
    setShowDrop(false);
    setError("");
    reset();
    inputRef.current?.focus();
  };

  // ── Keyboard navigation ──────────────────────────────────────────────────
  const handleKeyDown = (e) => {
    if (!showDrop) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, -1));
    } else if (e.key === "Escape") {
      setShowDrop(false);
    }
  };

  const dropItems = showDrop ? suggestions : [];
  const showRecent = !showDrop && !query && recentSearches.length > 0 && document.activeElement === inputRef.current;

  return (
    <section className="pt-12 pb-8 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">

        {/* ── Hero text ── */}
        <AnimatePresence>
          {showHero && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-10"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 badge-gold mb-6"
              >
                <Sparkles size={12} />
                <span className="text-[11px] tracking-[0.18em] uppercase">AI-Powered Sentiment Analysis</span>
              </motion.div>

              <h1 className="font-display text-[clamp(3rem,9vw,6.5rem)] leading-[0.92] tracking-[0.04em] mb-4">
                <span className="text-text-primary">DECODE</span>
                <br />
                <span className="text-gold">ANY FILM</span>
              </h1>

              <p className="text-text-secondary font-light text-base sm:text-lg max-w-md mx-auto leading-relaxed">
                Search by movie title or paste an IMDb ID to get cast info,
                ratings, and deep AI audience sentiment.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Search box + dropdown ── */}
        <motion.div layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: showHero ? 0.25 : 0 }}
          className="relative"
        >
          <form onSubmit={handleSubmit}>
            <div className={`
              flex items-center gap-2 bg-surface rounded-2xl border px-4 transition-all duration-200
              ${error
                ? "border-negative/50 shadow-[0_0_0_3px_rgba(239,68,68,0.1)]"
                : "border-border focus-within:border-border-accent focus-within:shadow-glow"
              }
              ${showDrop ? "rounded-b-none border-b-transparent" : ""}
            `}>
              {/* Spinner or search icon */}
              {searching
                ? <span className="w-4 h-4 rounded-full border-2 border-text-muted/30 border-t-text-muted animate-spin shrink-0" />
                : <Search size={16} className="text-text-muted shrink-0" />
              }

              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setError(""); }}
                onKeyDown={handleKeyDown}
                onFocus={() => { if (suggestions.length > 0) setShowDrop(true); }}
                placeholder="Search title  or  tt0133093"
                disabled={isLoading}
                className="input-base text-sm"
                aria-label="Movie search"
                autoComplete="off"
                spellCheck="false"
              />

              {query && (
                <button type="button" onClick={handleClear}
                  className="p-1 text-text-muted hover:text-text-secondary transition-colors shrink-0">
                  <X size={14} />
                </button>
              )}

              <button type="submit" disabled={isLoading}
                className="btn-primary flex items-center gap-2 shrink-0">
                {isLoading ? (
                  <>
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-void/30 border-t-void animate-spin" />
                    <span className="hidden sm:inline">Analyzing…</span>
                  </>
                ) : (
                  <>
                    <Clapperboard size={14} />
                    <span className="hidden sm:inline">Analyze</span>
                  </>
                )}
              </button>
            </div>

            {/* Validation error */}
            <AnimatePresence>
              {error && (
                <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="text-negative text-xs mt-2 pl-1">
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </form>

          {/* ── Suggestions dropdown ── */}
          <AnimatePresence>
            {showDrop && dropItems.length > 0 && (
              <motion.div
                ref={dropRef}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="absolute z-50 left-0 right-0 bg-surface border border-border border-t-0 rounded-b-2xl overflow-hidden shadow-card"
              >
                {dropItems.map((movie, i) => (
                  <button
                    key={movie.imdbId}
                    type="button"
                    onClick={() => selectSuggestion(movie)}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 text-left transition-colors
                      ${i === activeIdx ? "bg-elevated" : "hover:bg-elevated/60"}
                      ${i < dropItems.length - 1 ? "border-b border-border" : ""}
                    `}
                  >
                    {/* Mini poster */}
                    {movie.poster ? (
                      <img src={movie.poster} alt={movie.title}
                        className="w-9 h-12 object-cover rounded shrink-0" />
                    ) : (
                      <div className="w-9 h-12 bg-overlay rounded flex items-center justify-center shrink-0 text-text-muted text-xs">
                        🎬
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <p className="text-text-primary text-sm font-medium truncate">{movie.title}</p>
                      <p className="text-text-muted text-xs">{movie.year}</p>
                    </div>

                    <span className="text-text-disabled text-[10px] font-mono shrink-0">{movie.imdbId}</span>
                    <ChevronRight size={13} className="text-text-disabled shrink-0" />
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Recent searches (shown when input focused + empty) ── */}
          <AnimatePresence>
            {!showDrop && !query && recentSearches.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4"
              >
                <p className="text-text-muted text-xs mb-2 flex items-center gap-1.5">
                  <Clock size={11} /> Recent
                </p>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((r) => (
                    <button key={r.imdbId} onClick={() => searchMovie(r.imdbId)}
                      className="flex items-center gap-2 bg-surface border border-border hover:border-gold/40 rounded-xl px-3 py-1.5 transition-colors group">
                      {r.poster && (
                        <img src={r.poster} alt={r.title} className="w-5 h-6 object-cover rounded" />
                      )}
                      <span className="text-text-secondary group-hover:text-text-primary text-xs transition-colors">
                        {r.title}
                      </span>
                      <span className="text-text-disabled text-[10px]">{r.year}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Example IDs (only on hero) ── */}
          {showHero && !recentSearches.length && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}
              className="flex flex-wrap items-center justify-center gap-2 mt-5"
            >
              <span className="text-text-muted text-xs">Try:</span>
              {EXAMPLES.map(({ id, label }) => (
                <button key={id} type="button" onClick={() => searchMovie(id)}
                  disabled={isLoading} className="btn-ghost text-xs py-1.5">
                  {label}
                </button>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
