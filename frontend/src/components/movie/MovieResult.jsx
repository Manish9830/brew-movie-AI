import { AnimatePresence, motion } from "framer-motion";
import useMovieStore from "../../store/movieStore";
import MovieHero from "./MovieHero";
import MovieMeta from "./MovieMeta";
import AIInsights from "./AIInsights";
import SimilarMovies from "./SimilarMovies";
import LoadingSkeleton from "../ui/LoadingSkeleton";
import ErrorState from "../ui/ErrorState";

export default function MovieResult() {
  const { movie, insights, isLoading, error } = useMovieStore();

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <LoadingSkeleton />
          </motion.div>
        )}

        {error && !isLoading && (
          <motion.div key="error" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <ErrorState message={error} />
          </motion.div>
        )}

        {movie && !isLoading && !error && (
          <motion.div
            key={movie.imdbId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-4"
          >
            <MovieHero movie={movie} />
            <MovieMeta movie={movie} />
            {insights && <AIInsights insights={insights} />}
            <SimilarMovies movie={movie} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
