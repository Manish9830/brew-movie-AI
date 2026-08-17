/**
 * Wraps an async Express route handler so any rejected promise is
 * automatically forwarded to Express's error middleware.
 * Eliminates the need for try/catch in every controller.
 *
 * Usage:
 *   router.get("/foo", asyncHandler(async (req, res) => { ... }));
 */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

/**
 * Creates a structured Error with an HTTP status code attached.
 * Thrown errors bubble up to globalErrorHandler via asyncHandler.
 *
 * @param {string} message    Human-readable error description
 * @param {number} statusCode HTTP status code (default 500)
 */
const createError = (message, statusCode = 500) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};

module.exports = { asyncHandler, createError };
