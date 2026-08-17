import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import useImdbSearch from "../hooks/useImdbSearch";

// ─── IMDb format regex ─────────────────────────────────────────────────────
const IMDB_RE = /^tt\d{7,8}$/i;

describe("IMDb ID regex", () => {
  it("accepts valid 7-digit ID",  () => expect(IMDB_RE.test("tt0133093")).toBe(true));
  it("accepts valid 8-digit ID",  () => expect(IMDB_RE.test("tt12345678")).toBe(true));
  it("rejects missing tt prefix", () => expect(IMDB_RE.test("0133093")).toBe(false));
  it("rejects 6-digit ID",        () => expect(IMDB_RE.test("tt013309")).toBe(false));
  it("rejects 9-digit ID",        () => expect(IMDB_RE.test("tt013309300")).toBe(false));
  it("rejects letters in digits", () => expect(IMDB_RE.test("ttABCDEFG")).toBe(false));
});

// ─── useImdbSearch hook ────────────────────────────────────────────────────
describe("useImdbSearch hook", () => {
  let mockSearch;

  beforeEach(() => {
    mockSearch = vi.fn();
  });

  it("initialises with empty value and no error", () => {
    const { result } = renderHook(() => useImdbSearch(mockSearch));
    expect(result.current.value).toBe("");
    expect(result.current.validationError).toBe("");
  });

  it("updates value on handleChange", () => {
    const { result } = renderHook(() => useImdbSearch(mockSearch));
    act(() => result.current.handleChange({ target: { value: "tt0133093" } }));
    expect(result.current.value).toBe("tt0133093");
  });

  it("shows error and does NOT call onSearch for empty input", () => {
    const { result } = renderHook(() => useImdbSearch(mockSearch));
    act(() => result.current.handleSubmit({ preventDefault: vi.fn() }));
    expect(result.current.validationError).not.toBe("");
    expect(mockSearch).not.toHaveBeenCalled();
  });

  it("shows error and does NOT call onSearch for bad format", () => {
    const { result } = renderHook(() => useImdbSearch(mockSearch));
    act(() => {
      result.current.handleChange({ target: { value: "tt123" } });
      result.current.handleSubmit({ preventDefault: vi.fn() });
    });
    expect(result.current.validationError).not.toBe("");
    expect(mockSearch).not.toHaveBeenCalled();
  });

  it("calls onSearch and clears error for valid ID", () => {
    const { result } = renderHook(() => useImdbSearch(mockSearch));
    act(() => {
      result.current.handleChange({ target: { value: "tt0133093" } });
      result.current.handleSubmit({ preventDefault: vi.fn() });
    });
    expect(result.current.validationError).toBe("");
    expect(mockSearch).toHaveBeenCalledWith("tt0133093");
  });

  it("clears value and error on handleClear", () => {
    const { result } = renderHook(() => useImdbSearch(mockSearch));
    act(() => {
      result.current.handleChange({ target: { value: "tt0133093" } });
      result.current.handleClear();
    });
    expect(result.current.value).toBe("");
    expect(result.current.validationError).toBe("");
  });
});
