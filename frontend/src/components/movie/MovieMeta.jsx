import { motion } from "framer-motion";
import { Users, BarChart2, DollarSign, PenLine } from "lucide-react";

function MetaCard({ icon: Icon, title, children }) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
        <Icon size={13} className="text-gold" />
        <span className="section-label text-xs">{title}</span>
      </div>
      {children}
    </div>
  );
}

/** Converts "8.7/10", "85%", "72/100" → 0–100 */
function toPercent(value) {
  if (!value) return 0;
  if (value.includes("%"))   return parseFloat(value);
  if (value.includes("/")) {
    const [n, d] = value.split("/");
    return Math.round((parseFloat(n) / parseFloat(d)) * 100);
  }
  return parseFloat(value) * 10; // e.g. "8.7" → 87
}

export default function MovieMeta({ movie }) {
  const { actors, ratings, boxOffice, writer } = movie;
  const castList   = actors?.split(", ").filter(Boolean) ?? [];
  const writerList = writer?.split(", ").filter(Boolean) ?? [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.08 }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {/* Cast */}
      {castList.length > 0 && (
        <MetaCard icon={Users} title="Cast">
          <div className="flex flex-col gap-3">
            {castList.map((actor, i) => (
              <div key={actor} className="flex items-center gap-3">
                <div
                  className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-[11px] font-semibold text-text-muted shrink-0"
                  style={{ background: `hsl(${(i * 53) % 360} 18% 18%)` }}
                >
                  {actor.charAt(0)}
                </div>
                <span className="text-sm text-text-secondary">{actor}</span>
              </div>
            ))}
          </div>
        </MetaCard>
      )}

      {/* Ratings */}
      {ratings?.length > 0 && (
        <MetaCard icon={BarChart2} title="Ratings">
          <div className="flex flex-col gap-4">
            {ratings.map((r) => {
              const pct = Math.min(toPercent(r.Value), 100);
              const label = r.Source.replace("Internet Movie Database", "IMDb");
              return (
                <div key={r.Source}>
                  <div className="flex justify-between items-baseline mb-1.5">
                    <span className="text-xs text-text-secondary">{label}</span>
                    <span className="text-xs text-gold font-medium font-mono">{r.Value}</span>
                  </div>
                  <div className="h-1.5 bg-elevated rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
                      className="h-full bg-gold-gradient rounded-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </MetaCard>
      )}

      {/* Box Office + Writer stacked */}
      <div className="flex flex-col gap-4">
        {boxOffice && (
          <MetaCard icon={DollarSign} title="Box Office">
            <p className="font-display text-2xl text-gold tracking-widest">
              {boxOffice}
            </p>
          </MetaCard>
        )}

        {writerList.length > 0 && (
          <MetaCard icon={PenLine} title="Written By">
            <div className="flex flex-col gap-1.5">
              {writerList.map((w) => (
                <span key={w} className="text-sm text-text-secondary">{w}</span>
              ))}
            </div>
          </MetaCard>
        )}
      </div>
    </motion.div>
  );
}
