const Groq = require("groq-sdk");
const { createError } = require("../utils/asyncHandler");

let _client = null;

/** Lazily initialises the Groq SDK client (avoids startup crash if key missing during tests) */
const getClient = () => {
  if (!_client) {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw createError("GROQ_API_KEY is not configured.", 500);
    _client = new Groq({ apiKey });
  }
  return _client;
};

// ─────────────────────────────────────────────────────────────────────────────
// generateInsights
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Calls Groq `compound-beta` to synthesise structured audience sentiment
 * insights from the movie's metadata.
 *
 * Returns a fully parsed JS object — no raw strings handed to the frontend.
 *
 * @param  {MovieData} movie  Normalised OMDB movie object
 * @returns {Promise<InsightsData>}
 */
const generateInsights = async (movie) => {
  const client = getClient();

  let completion;
  try {
    completion = await client.chat.completions.create({
      model:       "compound-beta",
      max_tokens:  1024,
      temperature: 0.7,
      messages: [
        {
          role:    "system",
          content:
            "You are a professional film critic and audience data analyst. " +
            "Respond ONLY with a valid JSON object — no markdown, no code fences, no extra text.",
        },
        {
          role:    "user",
          content: buildPrompt(movie),
        },
      ],
    });
  } catch (err) {
    console.error("Groq API error:", err.message);
    throw createError("AI analysis is temporarily unavailable. Please try again.", 503);
  }

  const raw = completion.choices?.[0]?.message?.content ?? "";
  if (!raw) throw createError("AI returned an empty response.", 502);

  return parseJSON(raw);
};

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

/** Builds a rich, data-dense prompt from movie metadata */
const buildPrompt = (m) => {
  const ratingsStr =
    m.ratings.map((r) => `${r.Source}: ${r.Value}`).join(" | ") ||
    "No third-party ratings available";

  return `Analyze this film and produce structured audience sentiment insights.

Title:     "${m.title}" (${m.year})
Director:  ${m.director || "Unknown"}
Cast:      ${m.actors   || "Unknown"}
Genre:     ${m.genre    || "Unknown"}
IMDb:      ${m.imdbRating ?? "N/A"}/10  (${m.imdbVotes ?? "?"} votes)
Ratings:   ${ratingsStr}
Awards:    ${m.awards   || "None listed"}
Plot:      ${m.plot     || "No plot available"}

Return exactly this JSON structure (no other text):
{
  "sentimentClassification": "positive" | "mixed" | "negative",
  "sentimentScore": <float 0–10>,
  "audienceSummary": "<2–3 sentences on overall audience reception>",
  "criticalConsensus": "<1–2 sentences on critical reception>",
  "keyThemes": ["<theme1>", "<theme2>", "<theme3>"],
  "audienceProfile": "<who will enjoy this most>",
  "standoutElements": ["<element1>", "<element2>", "<element3>"],
  "representativeQuote": "<fabricated but representative audience/critic quote>",
  "legacyImpact": "<one sentence on lasting cultural or cinematic significance>"
}`;
};

/** Strips optional markdown code fences then parses JSON safely */
const parseJSON = (raw) => {
  try {
    const cleaned = raw
      .replace(/```json\s*/gi, "")
      .replace(/```\s*/g,      "")
      .trim();
    return JSON.parse(cleaned);
  } catch {
    console.error("Failed to parse Groq response:", raw);
    throw createError("Could not parse AI response. Please try again.", 502);
  }
};

module.exports = { generateInsights };
