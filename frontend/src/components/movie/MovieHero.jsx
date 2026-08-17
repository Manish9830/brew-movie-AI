import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Clock, Globe, Trophy, Share2, Check } from "lucide-react";
import WatchlistButton from "./WatchlistButton";

export default function MovieHero({ movie }) {
  const {
    title, year, rated, runtime, genre,
    imdbRating, imdbVotes, poster, director, plot, awards, language,
  } = movie;

  const genres = genre?.split(", ") ?? [];
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden card p-5 sm:p-7"
    >
      {/* Poster blur ambient background */}
      {poster && (
        <div
          className="absolute inset-0 opacity-[0.07] scale-110 blur-2xl pointer-events-none"
          style={{ backgroundImage: `url(${poster})`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
      )}

      <div className="relative flex flex-col sm:flex-row gap-6">
        {/* Poster */}
        <div className="shrink-0 mx-auto sm:mx-0">
          {poster ? (
            <img src={poster} alt={`${title} poster`}
              className="w-36 sm:w-44 aspect-[2/3] object-cover rounded-xl shadow-poster" />
          ) : (
            <div className="w-36 sm:w-44 aspect-[2/3] bg-elevated rounded-xl flex flex-col items-center justify-center gap-2 text-text-muted">
              <span className="text-3xl">🎬</span>
              <span className="text-xs">No Poster</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          {/* Title row */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[0.92] tracking-[0.04em] text-balance">
              {title}
            </h2>
            <button onClick={handleShare}
              className="shrink-0 mt-1 w-8 h-8 rounded-lg bg-elevated border border-border flex items-center justify-center text-text-muted hover:text-gold hover:border-gold/40 transition-colors"
              title="Copy link">
              {copied ? <Check size={13} className="text-positive" /> : <Share2 size={13} />}
            </button>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-4">
            <span className="font-medium text-text-primary text-sm">{year}</span>
            {rated && <span className="badge-outline text-[11px]">{rated}</span>}
            {runtime && (
              <span className="flex items-center gap-1 text-text-muted text-xs">
                <Clock size={11} />{runtime}
              </span>
            )}
            {language && (
              <span className="flex items-center gap-1 text-text-muted text-xs">
                <Globe size={11} />{language.split(",")[0]}
              </span>
            )}
          </div>

          {/* IMDb rating */}
          {imdbRating && (
            <div className="inline-flex items-center gap-3 bg-gold/8 border border-gold/25 rounded-xl px-4 py-2.5 mb-4">
              <Star size={16} className="text-gold fill-gold" />
              <span className="font-display text-2xl text-gold tracking-wider leading-none">{imdbRating}</span>
              <span className="text-text-muted text-sm">/&nbsp;10</span>
              {imdbVotes && (
                <span className="text-text-muted text-xs pl-2 border-l border-border">{imdbVotes} votes</span>
              )}
            </div>
          )}

          {/* Genres */}
          {genres.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {genres.map((g) => <span key={g} className="badge-outline">{g}</span>)}
            </div>
          )}

          {director && (
            <p className="text-sm text-text-secondary mb-1">
              <span className="text-text-muted">Directed by </span>
              <span className="text-text-primary font-medium">{director}</span>
            </p>
          )}

          {awards && (
            <p className="flex items-center gap-1.5 text-xs text-text-muted mb-4">
              <Trophy size={11} className="text-gold shrink-0" />
              {awards.length > 70 ? awards.slice(0, 70) + "…" : awards}
            </p>
          )}

          {plot && (
            <p className="text-text-secondary text-sm leading-relaxed font-light max-w-xl mb-5">{plot}</p>
          )}

          {/* Watchlist CTA */}
          <WatchlistButton movie={movie} />
        </div>
      </div>
    </motion.div>
  );
}
