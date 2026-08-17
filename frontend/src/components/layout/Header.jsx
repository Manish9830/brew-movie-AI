import { useState } from "react";
import { motion } from "framer-motion";
import { Film, Bookmark } from "lucide-react";
import useMovieStore from "../../store/movieStore";
import { useWatchlist } from "../movie/WatchlistButton";
import WatchlistPanel from "../movie/WatchlistPanel";

export default function Header() {
  const reset = useMovieStore((s) => s.reset);
  const { watchlist } = useWatchlist();
  const [panelOpen, setPanelOpen] = useState(false);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="sticky top-0 z-50 border-b border-border backdrop-blur-md bg-void/80"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          {/* Logo → home */}
          <button onClick={reset} className="flex items-center gap-3 group cursor-pointer" aria-label="Home">
            <div className="w-8 h-8 rounded-full bg-gold-gradient flex items-center justify-center shadow-glow shrink-0 group-hover:shadow-glow-lg transition-shadow duration-300">
              <Film size={16} className="text-void" strokeWidth={2.5} />
            </div>
            <div className="leading-none text-left">
              <span className="font-display text-xl tracking-[0.12em] text-text-primary block group-hover:text-gold transition-colors duration-200">
                BREW
              </span>
              <span className="text-[10px] tracking-[0.22em] text-text-muted uppercase block mt-0.5">
                AI Movie Insights
              </span>
            </div>
          </button>

          <div className="flex items-center gap-3">
            <span className="hidden sm:flex badge-gold text-[10px] tracking-widest uppercase">
              Powered by Groq
            </span>

            {/* Watchlist toggle */}
            <button
              onClick={() => setPanelOpen(true)}
              className="relative flex items-center gap-2 px-3 py-2 rounded-xl border border-border bg-surface text-text-secondary hover:border-gold/30 hover:text-gold transition-all duration-200"
            >
              <Bookmark size={14} />
              <span className="text-xs font-medium hidden sm:inline">Watchlist</span>
              {watchlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-gold text-void text-[10px] font-bold flex items-center justify-center">
                  {watchlist.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </motion.header>

      <WatchlistPanel open={panelOpen} onClose={() => setPanelOpen(false)} />
    </>
  );
}
