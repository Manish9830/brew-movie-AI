import { motion, AnimatePresence } from "framer-motion";
import { X, Bookmark, Trash2, ArrowRight } from "lucide-react";
import { useWatchlist } from "./WatchlistButton";
import useMovieStore from "../../store/movieStore";

export default function WatchlistPanel({ open, onClose }) {
  const { watchlist, toggle } = useWatchlist();
  const searchMovie = useMovieStore((s) => s.searchMovie);

  const handleOpen = (imdbId) => {
    searchMovie(imdbId);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed right-0 top-0 h-full w-80 bg-ink border-l border-border z-50 flex flex-col"
            aria-label="Watchlist"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-border shrink-0">
              <div className="flex items-center gap-2">
                <Bookmark size={14} className="text-gold" />
                <span className="font-display tracking-[0.1em] text-base">WATCHLIST</span>
              </div>
              <button
                onClick={onClose}
                className="text-text-muted hover:text-text-primary transition-colors"
                aria-label="Close watchlist"
              >
                <X size={18} />
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-1">
              {watchlist.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-3 text-center text-text-muted py-16">
                  <Bookmark size={36} className="opacity-15" />
                  <p className="text-sm">Your watchlist is empty.</p>
                  <p className="text-xs text-text-disabled leading-relaxed max-w-48">
                    Hit "Watchlist" on any movie to save it here for later.
                  </p>
                </div>
              ) : (
                watchlist.map((m) => (
                  <div
                    key={m.imdbId}
                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-elevated transition-colors group"
                  >
                    <button
                      onClick={() => handleOpen(m.imdbId)}
                      className="flex items-center gap-3 flex-1 min-w-0 text-left"
                    >
                      {m.poster ? (
                        <img src={m.poster} alt={m.title}
                          className="w-9 h-12 object-cover rounded shrink-0" />
                      ) : (
                        <div className="w-9 h-12 bg-overlay rounded flex items-center justify-center text-sm shrink-0">
                          🎬
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-text-primary text-sm font-medium truncate group-hover:text-gold transition-colors">
                          {m.title}
                        </p>
                        <p className="text-text-muted text-xs">{m.year}</p>
                      </div>
                      <ArrowRight size={13} className="text-text-disabled group-hover:text-gold transition-colors shrink-0" />
                    </button>

                    <button
                      onClick={() => toggle(m)}
                      className="text-text-disabled hover:text-negative transition-colors shrink-0 opacity-0 group-hover:opacity-100"
                      aria-label={`Remove ${m.title}`}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {watchlist.length > 0 && (
              <div className="p-4 border-t border-border shrink-0">
                <p className="text-text-muted text-xs text-center">
                  {watchlist.length} movie{watchlist.length !== 1 ? "s" : ""} saved
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
