import { useState, useEffect } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const KEY = "brew_watchlist";

const load  = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } };
const save  = (list) => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {} };

/**
 * Shared hook — use in any component that needs watchlist state.
 * Re-renders automatically when the list changes via a storage event
 * so Header badge and this button stay in sync.
 */
export const useWatchlist = () => {
  const [list, setList] = useState(load);

  // Keep in sync if another tab modifies localStorage
  useEffect(() => {
    const handler = () => setList(load());
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const toggle = (movie) => {
    const exists = list.some((m) => m.imdbId === movie.imdbId);
    const next = exists
      ? list.filter((m) => m.imdbId !== movie.imdbId)
      : [
          { imdbId: movie.imdbId, title: movie.title, year: movie.year, poster: movie.poster },
          ...list,
        ];
    save(next);
    setList(next);
    return !exists; // true = was added
  };

  const inList = (imdbId) => list.some((m) => m.imdbId === imdbId);

  return { watchlist: list, toggle, inList };
};

export default function WatchlistButton({ movie }) {
  const { toggle, inList } = useWatchlist();
  const saved = inList(movie.imdbId);
  const [flash, setFlash] = useState(null);

  const handleClick = () => {
    const added = toggle(movie);
    setFlash(added ? "added" : "removed");
    setTimeout(() => setFlash(null), 2000);
  };

  return (
    <div className="relative inline-block">
      <button
        onClick={handleClick}
        className={[
          "flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all duration-200",
          saved
            ? "bg-gold/10 border-gold/30 text-gold hover:bg-gold/5"
            : "bg-surface border-border text-text-secondary hover:border-gold/30 hover:text-gold",
        ].join(" ")}
        aria-label={saved ? "Remove from watchlist" : "Add to watchlist"}
      >
        {saved
          ? <BookmarkCheck size={14} />
          : <Bookmark size={14} />
        }
        <span className="text-xs">{saved ? "Saved" : "Watchlist"}</span>
      </button>

      <AnimatePresence>
        {flash && (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-[11px] whitespace-nowrap text-text-muted pointer-events-none"
          >
            {flash === "added" ? "✓ Added to watchlist" : "Removed"}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
