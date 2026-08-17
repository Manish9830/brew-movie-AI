const express  = require("express");
const cors     = require("cors");
const helmet   = require("helmet");
const morgan   = require("morgan");

const movieRoutes           = require("./routes/movieRoutes");
const { notFound,
        globalErrorHandler } = require("./middleware/errorHandler");
const { apiLimiter }         = require("./middleware/rateLimiter");

const app = express();

// ─── Security ────────────────────────────────────────────────────────────────
app.use(helmet());
app.use(cors({
  origin:         process.env.FRONTEND_URL || "*",
  methods:        ["GET"],
  allowedHeaders: ["Content-Type"],
}));

// ─── Body parsing ─────────────────────────────────────────────────────────────
app.use(express.json({ limit: "10kb" }));

// ─── Logging (skip in test) ───────────────────────────────────────────────────
if (process.env.NODE_ENV !== "test") app.use(morgan("dev"));

// ─── Rate limiting on every /api route ───────────────────────────────────────
app.use("/api", apiLimiter);

// ─── Health check ─────────────────────────────────────────────────────────────
app.get("/health", (_req, res) =>
  res.json({ status: "ok", timestamp: new Date().toISOString() })
);

// ─── API routes ───────────────────────────────────────────────────────────────
app.use("/api/movies", movieRoutes);

// ─── 404 + global error handler ───────────────────────────────────────────────
app.use(notFound);
app.use(globalErrorHandler);

module.exports = app;
