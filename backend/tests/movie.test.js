const request = require("supertest");
const app = require("../src/app");

jest.mock("../src/services/omdbService");
jest.mock("../src/services/groqService");

const { fetchMovieById }  = require("../src/services/omdbService");
const { generateInsights } = require("../src/services/groqService");

const MOVIE = {
  imdbId: "tt0133093", title: "The Matrix", year: "1999",
  director: "Lana Wachowski", actors: "Keanu Reeves", genre: "Action, Sci-Fi",
  imdbRating: "8.7", imdbVotes: "1,900,000",
  plot: "A hacker discovers reality is a simulation.",
  ratings: [{ Source: "Internet Movie Database", Value: "8.7/10" }],
  poster: "https://example.com/matrix.jpg", awards: "Won 4 Oscars",
};

const INSIGHTS = {
  sentimentClassification: "positive", sentimentScore: 9.2,
  audienceSummary: "Universally acclaimed.", criticalConsensus: "A landmark film.",
  keyThemes: ["Reality", "Freedom", "Technology"],
  audienceProfile: "Sci-fi fans", standoutElements: ["Bullet-time", "Philosophy"],
  representativeQuote: '"Mind-blowing."', legacyImpact: "Redefined action cinema.",
};

// ─── Health ────────────────────────────────────────────────────────────────────
describe("Health", () => {
  it("GET /health → 200", async () => {
    const r = await request(app).get("/health");
    expect(r.status).toBe(200);
    expect(r.body.status).toBe("ok");
  });
});

// ─── Validation ───────────────────────────────────────────────────────────────
describe("IMDb ID Validation", () => {
  it("rejects bare string → 400", async () => {
    expect((await request(app).get("/api/movies/thematrix")).status).toBe(400);
  });
  it("rejects too-short ID → 400", async () => {
    expect((await request(app).get("/api/movies/tt12345")).status).toBe(400);
  });
  it("rejects too-long ID → 400", async () => {
    expect((await request(app).get("/api/movies/tt123456789")).status).toBe(400);
  });
});

// ─── Movie Details ─────────────────────────────────────────────────────────────
describe("GET /api/movies/:imdbId", () => {
  beforeEach(() => fetchMovieById.mockResolvedValue(MOVIE));
  afterEach(() => jest.clearAllMocks());

  it("returns movie data → 200", async () => {
    const r = await request(app).get("/api/movies/tt0133093");
    expect(r.status).toBe(200);
    expect(r.body.success).toBe(true);
    expect(r.body.data.title).toBe("The Matrix");
  });

  it("returns 404 when OMDB says not found", async () => {
    const { createError } = require("../src/utils/asyncHandler");
    fetchMovieById.mockRejectedValue(createError("Movie not found!", 404));
    const r = await request(app).get("/api/movies/tt9999999");
    expect(r.status).toBe(404);
    expect(r.body.success).toBe(false);
  });
});

// ─── Insights ─────────────────────────────────────────────────────────────────
describe("GET /api/movies/:imdbId/insights", () => {
  beforeEach(() => {
    fetchMovieById.mockResolvedValue(MOVIE);
    generateInsights.mockResolvedValue(INSIGHTS);
  });
  afterEach(() => jest.clearAllMocks());

  it("returns movie + insights → 200", async () => {
    const r = await request(app).get("/api/movies/tt0133093/insights");
    expect(r.status).toBe(200);
    expect(r.body.data).toHaveProperty("movie");
    expect(r.body.data).toHaveProperty("insights");
    expect(r.body.data.insights.sentimentClassification).toBe("positive");
  });
});

// ─── 404 Route ────────────────────────────────────────────────────────────────
describe("Unknown Routes", () => {
  it("returns 404 for unknown path", async () => {
    expect((await request(app).get("/api/unknown")).status).toBe(404);
  });
});
