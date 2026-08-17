import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Film, ChevronRight } from "lucide-react";
import { searchMoviesByTitle } from "../../services/movieApi";
import useMovieStore from "../../store/movieStore";

/**
 * Shows up to 4 genre-related films below the main result.
 * Uses the first genre of the current movie as the OMDB search term.
 * Filters out the current movie from results.
 */
export default function SimilarMovies({ movie }) {
  const searchMovie = useMovieStore((s) => s.searchMovie);
  const [similar,  setSimilar]  = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    if (!movie?.genre) { setLoading(false); return; }

    let cancelled = false;
    setLoading(true);
    setSimilar([]);

    const keyword = movie.genre.split(",")[0].trim();

    searchMoviesByTitle(keyword)
      .then((results) => {
        if (cancelled) return;
        setSimilar(
          results
            .filter((r) => r.imdbId !== movie.imdbId)
            .slice(0, 4)
        );
      })
      .catch(() => { if (!cancelled) setSimilar([]); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [movie?.imdbId, movie?.genre]);

  if (!loading && similar.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="space-y-3"
    >
      {/* Section header */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Film size={13} className="text-gold" />
          <span className="section-label text-xs">You Might Also Like</span>
        </div>
        <div className="flex-1 h-px bg-border" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {loading
          ? [0, 1, 2, 3].map((i) => (
              <div key={i} className="card p-3 space-y-2">
                <div className="skeleton w-full rounded-lg" style={{ aspectRatio: "2/3" }} />
                <div className="skeleton h-3 w-3/4" />
                <div className="skeleton h-3 w-1/2" />
              </div>
            ))
          : similar.map((m, i) => (
              <motion.button
                key={m.imdbId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => {
                  searchMovie(m.imdbId);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="card p-3 text-left group hover:border-gold/30 transition-all duration-200 cursor-pointer"
              >
                {m.poster ? (
                  <img
                    src={m.poster}
                    alt={m.title}
                    className="w-full rounded-lg object-cover mb-2 group-hover:opacity-85 transition-opacity"
                    style={{ aspectRatio: "2/3" }}
                  />
                ) : (
                  <div
                    className="w-full rounded-lg bg-elevated flex items-center justify-center text-2xl mb-2"
                    style={{ aspectRatio: "2/3" }}
                  >
                    🎬
                  </div>
                )}
                <p className="text-text-primary text-xs font-medium line-clamp-2 leading-snug group-hover:text-gold transition-colors">
                  {m.title}
                </p>
                <p className="text-text-muted text-[11px] mt-0.5">{m.year}</p>
                <div className="flex items-center gap-1 mt-2 text-text-disabled group-hover:text-gold/70 transition-colors">
                  <span className="text-[10px]">Analyze</span>
                  <ChevronRight size={10} />
                </div>
              </motion.button>
            ))
        }
      </div>
    </motion.div>
  );
}
