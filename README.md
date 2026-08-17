# 🎬 Brew — AI Movie Insight Builder

> Enter any IMDb movie ID and instantly get full movie details — cast, ratings, plot, awards — plus deep AI-powered audience sentiment analysis powered by Groq's `compound-beta` model.

---

## What does this works?

1. Fetches the movie's metadata from OMDB (poster, cast, ratings, plot, box office)
2. Passes that data to Groq AI, which synthesises an audience sentiment analysis
3. Returns everything to a clean, cinematic UI in a single response

It's built with a clean backend/frontend separation, secure APIs, smart caching, and a premium dark-mode UI using Tailwind CSS.


## Features

### Movie Details (from OMDB)
- **Poster** with fallback placeholder
- **Title, year, content rating, runtime**
- **IMDb rating** with vote count and animated gold badge
- **Genre tags**, director, writer, language, awards
- **Full plot summary**
- **Multi-source ratings** (IMDb, Rotten Tomatoes, Metacritic) with animated progress bars
- **Box office** revenue

### AI Insights (from Groq `compound-beta`)
- **Sentiment classification**: Positive / Mixed / Negative with colour-coded banner
- **Sentiment score**: 0–10 displayed in an animated SVG ring
- **Audience summary**: 2–3 sentence overview of public reception
- **Critical consensus**: Separate note on how critics received it
- **Key themes**: AI-extracted thematic tags
- **Audience profile**: Who will enjoy this most
- **Standout elements**: Top 3 things that made the film memorable
- **Representative quote**: A synthesised audience/critic voice
- **Legacy impact**: One-sentence cultural significance

### UX & Performance
- **Example IDs** to try instantly (The Matrix, Dark Knight, etc.)
- **Shimmer skeleton** during loading — no jarring layout shifts
- **Framer Motion** page transitions and staggered animations
- **Smart caching**: movie data for 1 hour, AI insights for 6 hours — no redundant calls
- **Deduplication**: won't re-fetch if same IMDb ID is already loaded
- **Responsive** — works cleanly from 320px mobile to wide desktop
- **Film-grain CSS texture** for cinematic atmosphere

---

## Tech Stack

### Frontend

| Technology | Why We Chose It |
|---|---|
| **React 18 + Vite** | Fast dev HMR, optimised production builds, modern React features |
| **Tailwind CSS v3** | Utility-first styling with custom design tokens; no CSS files to maintain |
| **Zustand** | Minimal state management — 1/10th the boilerplate of Redux, perfect for this scale |
| **Axios** | HTTP client with interceptors for normalising all API errors to a consistent shape |
| **Framer Motion** | Declarative animations that are easy to tune; handles enter/exit transitions |
| **clsx** | Clean conditional class merging for Tailwind |
| **Vitest** | Vite-native test runner; fast, zero config |

### Backend

| Technology | Why We Chose It |
|---|---|
| **Node.js + Express** | Lightweight, well-understood, excellent middleware ecosystem |
| **Groq SDK** | First-class SDK for `compound-beta`; handles auth, retries, response parsing |
| **OMDB API** | Free tier returns all metadata in a single request — zero N+1 queries |
| **node-cache** | Zero-dependency in-memory cache; perfect for a free-tier deployment without Redis |
| **helmet** | Sets a complete set of security HTTP headers with one line |
| **express-rate-limit** | Two-tier limiting: general API + stricter AI endpoint guard |
| **Jest + Supertest** | Industry-standard Express integration testing |


## Setup Instructions

### Prerequisites
- Node.js **≥ 18**
- OMDB API key — free at [omdbapi.com](https://www.omdbapi.com/apikey.aspx)
- Groq API key — free at [console.groq.com](https://console.groq.com)

### 1. Clone

```bash
git clone https://github.com/yourusername/brew-movie-app.git
cd brew-movie-app
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
# → Edit .env and fill OMDB_API_KEY and GROQ_API_KEY
npm run dev          # starts on http://localhost:5000
npm test             # run Jest tests
```

### 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env
# → VITE_API_BASE_URL=http://localhost:5000/api  (default, usually no change needed)
npm run dev          # starts on http://localhost:3000
npm test             # run Vitest tests
```

The Vite dev server proxies `/api` requests to `localhost:5000`, so no CORS issues locally.