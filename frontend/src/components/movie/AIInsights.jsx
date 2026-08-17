import { motion } from "framer-motion";
import {
  Sparkles, TrendingUp, Users, Zap, Star,
  MessageSquareQuote, Flame, ThumbsUp,
} from "lucide-react";
import { cn } from "../../utils/cn";

const SENTIMENT = {
  positive: { color: "text-positive", bg: "bg-positive/8", border: "border-positive/25", ring: "#22c55e", label: "POSITIVE", icon: "✦" },
  mixed:    { color: "text-mixed",    bg: "bg-mixed/8",    border: "border-mixed/25",    ring: "#f59e0b", label: "MIXED",    icon: "◈" },
  negative: { color: "text-negative", bg: "bg-negative/8", border: "border-negative/25", ring: "#ef4444", label: "NEGATIVE", icon: "✕" },
};

function InsightCard({ icon: Icon, title, children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={cn("card p-5", className)}
    >
      <div className="flex items-center gap-2 mb-3">
        <Icon size={13} className="text-gold" />
        <span className="section-label text-xs">{title}</span>
      </div>
      {children}
    </motion.div>
  );
}

/** Animated SVG circular score gauge */
function ScoreRing({ score, color }) {
  const r    = 38;
  const circ = 2 * Math.PI * r;
  const pct  = Math.min((score / 10) * 100, 100);

  return (
    <div className="relative w-24 h-24 shrink-0">
      <svg width="96" height="96" className="-rotate-90" aria-hidden="true">
        <circle cx="48" cy="48" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="7" />
        <motion.circle
          cx="48" cy="48" r={r}
          fill="none" stroke={color} strokeWidth="7" strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ - (pct / 100) * circ }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-[1.6rem] leading-none" style={{ color }}>
          {score?.toFixed(1)}
        </span>
        <span className="text-[9px] tracking-widest text-text-muted uppercase">Score</span>
      </div>
    </div>
  );
}

export default function AIInsights({ insights }) {
  const {
    sentimentClassification,
    sentimentScore,
    audienceSummary,
    criticalConsensus,
    keyThemes,
    audienceProfile,
    standoutElements,
    representativeQuote,
    legacyImpact,
    watchRecommendation,
  } = insights;

  const s = SENTIMENT[sentimentClassification] ?? SENTIMENT.mixed;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.15 }}
      className="space-y-4"
    >
      {/* ── Section label ── */}
      <div className="flex items-center gap-3 pt-2">
        <div className="badge-gold">
          <Sparkles size={11} />
          <span className="text-[10px] tracking-[0.16em] uppercase">AI Insights</span>
        </div>
        <div className="flex-1 h-px bg-border" />
      </div>

      {/* ── Sentiment banner ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className={cn("rounded-2xl border p-6 sm:p-7", s.bg, s.border)}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-3 mb-3">
              <span className={cn("font-display text-[clamp(2rem,5vw,3rem)] leading-none tracking-[0.08em]", s.color)}>
                {s.icon}&nbsp;{s.label}
              </span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed font-light max-w-xl">
              {audienceSummary}
            </p>
          </div>
          <ScoreRing score={sentimentScore} color={s.ring} />
        </div>
      </motion.div>

      {/* ── Watch recommendation ── */}
      {watchRecommendation && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card p-4 flex items-center gap-3"
        >
          <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
            <ThumbsUp size={14} className="text-gold" />
          </div>
          <p className="text-text-secondary text-sm font-light">
            <span className="text-gold font-medium text-xs tracking-widest uppercase mr-2">Verdict</span>
            {watchRecommendation}
          </p>
        </motion.div>
      )}

      {/* ── Insight grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {criticalConsensus && (
          <InsightCard icon={TrendingUp} title="Critical Consensus" delay={0.12}>
            <p className="text-text-secondary text-sm leading-relaxed font-light">{criticalConsensus}</p>
          </InsightCard>
        )}

        {audienceProfile && (
          <InsightCard icon={Users} title="Audience Profile" delay={0.17}>
            <p className="text-text-secondary text-sm leading-relaxed font-light">{audienceProfile}</p>
          </InsightCard>
        )}

        {keyThemes?.length > 0 && (
          <InsightCard icon={Zap} title="Key Themes" delay={0.22}>
            <div className="flex flex-wrap gap-2">
              {keyThemes.map((t) => (
                <span key={t} className="badge bg-gold/10 border-gold/25 text-gold text-[11px]">{t}</span>
              ))}
            </div>
          </InsightCard>
        )}

        {standoutElements?.length > 0 && (
          <InsightCard icon={Star} title="Standout Elements" delay={0.27}>
            <div className="flex flex-col gap-2">
              {standoutElements.map((el, i) => (
                <div key={el} className="flex items-center gap-2.5">
                  <span className="font-mono text-gold text-[10px] w-5 shrink-0 opacity-60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-text-secondary text-sm">{el}</span>
                </div>
              ))}
            </div>
          </InsightCard>
        )}
      </div>

      {/* ── Representative quote ── */}
      {representativeQuote && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card p-5 sm:p-6 flex gap-4 items-start border-l-2 border-l-gold rounded-l-none"
        >
          <MessageSquareQuote size={20} className="text-gold shrink-0 mt-0.5" />
          <div>
            <p className="text-text-primary text-[15px] italic font-light leading-relaxed mb-2">
              {representativeQuote}
            </p>
            <span className="text-[10px] tracking-[0.14em] text-text-muted uppercase">
              Representative Audience Voice
            </span>
          </div>
        </motion.div>
      )}

      {/* ── Legacy impact ── */}
      {legacyImpact && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="card p-5 flex items-center gap-4"
        >
          <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
            <Flame size={16} className="text-gold" />
          </div>
          <div>
            <span className="text-[10px] tracking-[0.14em] text-text-muted uppercase block mb-0.5">
              Legacy &amp; Impact
            </span>
            <p className="text-text-secondary text-sm font-light">{legacyImpact}</p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
