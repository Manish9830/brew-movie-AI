const IMDB_RE = /^tt\d{7,8}$/;

/**
 * Request middleware — validates the :imdbId route parameter.
 *
 * Accepted format: "tt" followed by exactly 7 or 8 digits.
 * Examples: tt0133093  tt12345678
 *
 * Rejects with 400 if the format doesn't match, so controllers
 * can safely assume the param is valid.
 */
const validateImdbId = (req, res, next) => {
  const raw = req.params.imdbId;

  if (!raw) {
    return res.status(400).json({ success: false, message: "IMDb ID is required." });
  }

  const cleaned = raw.trim().toLowerCase();

  if (!IMDB_RE.test(cleaned)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid IMDb ID. Expected format: "tt" + 7–8 digits (e.g. tt0133093).',
    });
  }

  req.params.imdbId = cleaned;
  next();
};

module.exports = { validateImdbId };
