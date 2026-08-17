/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', "sans-serif"],
        body: ['"DM Sans"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        // Base surfaces
        void:    "#08080d",
        ink:     "#0d0d14",
        surface: "#13131c",
        elevated:"#1a1a26",
        overlay: "#222230",
        // Gold accent
        gold: {
          DEFAULT: "#e9b824",
          light:   "#f5d060",
          dark:    "#b8900f",
          muted:   "#5a420a",
        },
        // Sentiment
        positive: "#22c55e",
        mixed:    "#f59e0b",
        negative: "#ef4444",
        // Text
        text: {
          primary:   "#edecea",
          secondary: "#9b9aab",
          muted:     "#57566a",
          disabled:  "#3a3a4a",
        },
        // Borders
        border: {
          DEFAULT: "rgba(255,255,255,0.07)",
          accent:  "rgba(233,184,36,0.30)",
          strong:  "rgba(255,255,255,0.13)",
        },
      },
      boxShadow: {
        card:    "0 4px 24px rgba(0,0,0,0.45)",
        glow:    "0 0 40px rgba(233,184,36,0.12)",
        "glow-lg":"0 0 80px rgba(233,184,36,0.18)",
        poster:  "0 12px 40px rgba(0,0,0,0.6)",
        inset:   "inset 0 1px 0 rgba(255,255,255,0.06)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #e9b824, #f5d060)",
        "card-gradient": "linear-gradient(145deg, #1a1a26, #13131c)",
        "hero-gradient": "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(233,184,36,0.12) 0%, transparent 60%)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      animation: {
        shimmer: "shimmer 1.8s infinite",
        "fade-up": "fadeUp 0.5s ease both",
        pulse2: "pulse2 2s cubic-bezier(0.4,0,0.6,1) infinite",
      },
      keyframes: {
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition:  "200% 0" },
        },
        fadeUp: {
          from: { opacity: 0, transform: "translateY(16px)" },
          to:   { opacity: 1, transform: "translateY(0)" },
        },
        pulse2: {
          "0%,100%": { opacity: 1 },
          "50%":     { opacity: 0.5 },
        },
      },
    },
  },
  plugins: [],
};
