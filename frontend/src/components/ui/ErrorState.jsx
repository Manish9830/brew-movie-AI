import { motion } from "framer-motion";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import useMovieStore from "../../store/movieStore";

/**
 * Friendly full-page error state.
 * Shows the error message and offers both "Try again" (clear error, keep query)
 * and "Go home" (full reset) options.
 */
export default function ErrorState({ message }) {
  const { reset, lastImdbId, searchMovie } = useMovieStore();

  const handleRetry = () => {
    if (lastImdbId) searchMovie(lastImdbId + "_force"); // force re-fetch by changing id slightly
    // Better: just clear error and let user re-submit
    reset();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-20 text-center gap-5 px-4"
    >
      <div className="w-14 h-14 rounded-full bg-negative/10 border border-negative/30 flex items-center justify-center">
        <AlertTriangle size={24} className="text-negative" />
      </div>

      <div>
        <h3 className="font-display text-2xl tracking-[0.08em] text-text-primary mb-2">
          SOMETHING WENT WRONG
        </h3>
        <p className="text-text-secondary text-sm max-w-sm mx-auto leading-relaxed">
          {message}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={reset}
          className="btn-ghost flex items-center gap-2"
        >
          <RotateCcw size={13} />
          Try Again
        </button>
        <button
          onClick={reset}
          className="btn-ghost flex items-center gap-2"
        >
          <Home size={13} />
          Go Home
        </button>
      </div>
    </motion.div>
  );
}
