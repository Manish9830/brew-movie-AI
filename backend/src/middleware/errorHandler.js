/**
 * Catches requests to unknown routes and returns a structured 404.
 */
const notFound = (req, res, next) => {
  const err = new Error(`Route not found: ${req.originalUrl}`);
  err.statusCode = 404;
  next(err);
};

/**
 * Global Express error handler.
 * - Hides stack traces in production
 * - Logs full error in development
 * - Always returns a consistent { success, message } JSON shape
 */
// eslint-disable-next-line no-unused-vars
const globalErrorHandler = (err, req, res, next) => {
  const status = err.statusCode || 500;
  const isProd = process.env.NODE_ENV === "production";

  if (!isProd) console.error("❌", err);
  else console.error(`[${status}] ${err.message}`);

  res.status(status).json({
    success: false,
    message: err.message || "Internal Server Error",
    ...(isProd ? {} : { stack: err.stack }),
  });
};

module.exports = { notFound, globalErrorHandler };
