import { useState, useCallback } from "react";

const IMDB_RE = /^tt\d{7,8}$/i;

/**
 * Manages IMDb search input state and client-side validation.
 *
 * @param {(id: string) => void} onSearch  Called with the cleaned ID on valid submit
 */
const useImdbSearch = (onSearch) => {
  const [value, setValue]             = useState("");
  const [validationError, setError]   = useState("");

  const handleChange = useCallback((e) => {
    setValue(e.target.value);
    if (validationError) setError("");
  }, [validationError]);

  const handleSubmit = useCallback((e) => {
    e?.preventDefault();
    const trimmed = value.trim();

    if (!trimmed) {
      setError("Please enter an IMDb ID.");
      return;
    }
    if (!IMDB_RE.test(trimmed)) {
      setError('Expected format: "tt" + 7–8 digits  (e.g. tt0133093)');
      return;
    }

    setError("");
    onSearch(trimmed.toLowerCase());
  }, [value, onSearch]);

  const handleClear = useCallback(() => {
    setValue("");
    setError("");
  }, []);

  return { value, validationError, handleChange, handleSubmit, handleClear };
};

export default useImdbSearch;
