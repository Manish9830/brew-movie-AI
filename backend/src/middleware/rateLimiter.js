const rateLimit = require("express-rate-limit");

/**
 * General API rate limiter.
 * Applied to ALL /api/* routes — 100 requests per IP per 15 minutes.
 */
const apiLimiter = rateLimit({
  windowMs:       15 * 60 * 1000,
  max:            100,
  standardHeaders: true,
  legacyHeaders:   false,
  message: {
    success: false,
    message: "Too many requests. Please try again in 15 minutes.",
  },
});

/**
 * Stricter limiter for the AI insights endpoint.
 * Groq calls are expensive — 20 requests per IP per 15 minutes.
 */
const aiLimiter = rateLimit({
  windowMs:       15 * 60 * 1000,
  max:            20,
  standardHeaders: true,
  legacyHeaders:   false,
  message: {
    success: false,
    message: "AI insight quota reached. Please wait 15 minutes.",
  },
});

module.exports = { apiLimiter, aiLimiter };
