import { useCallback } from 'react';
import { motion } from 'framer-motion';
import { Search, Sparkles, X } from 'lucide-react';
import useMovieStore from '../../store/movieStore';
import useImdbSearch from '../../hooks/useImdbSearch';

const EXAMPLE_IDS = [
  { id: 'tt0133093', label: 'The Matrix' },
  { id: 'tt0468569', label: 'The Dark Knight' },
  { id: 'tt1375666', label: 'Inception' },
  { id: 'tt0110912', label: 'Pulp Fiction' },
];

const SearchSection = () => {
  const { searchMovie, clearMovie, isLoading, movie } = useMovieStore();

  const handleSearch = useCallback((id) => {
    searchMovie(id);
  }, [searchMovie]);

  const { inputValue, validationError, handleChange, handleSubmit, handleClear } =
    useImdbSearch(handleSearch);

  const handleExampleClick = (id) => {
    searchMovie(id);
  };

  const handleReset = () => {
    handleClear();
    clearMovie();
  };

  return (
    <section style={{ padding: '4rem 0 3rem' }}>
      <div className="container">
        {/* Hero Text */}
        {!movie && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ textAlign: 'center', marginBottom: '2.5rem' }}
          >
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'var(--gold-glow)',
              border: '1px solid var(--border-accent)',
              borderRadius: 999,
              padding: '0.35rem 1rem',
              marginBottom: '1.25rem',
            }}>
              <Sparkles size={13} color="var(--gold)" />
              <span style={{ fontSize: '0.75rem', color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                AI-Powered Analysis
              </span>
            </div>

            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
              letterSpacing: '0.06em',
              lineHeight: 0.95,
              marginBottom: '1rem',
            }}>
              DECODE ANY<br />
              <span style={{ color: 'var(--gold)' }}>MOVIE</span>
            </h1>

            <p style={{
              color: 'var(--text-secondary)',
              fontSize: '1rem',
              maxWidth: 480,
              margin: '0 auto',
              fontWeight: 300,
            }}>
              Enter an IMDb ID to get cast, ratings, plot, and deep AI-powered
              audience sentiment analysis.
            </p>
          </motion.div>
        )}

        {/* Search Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ maxWidth: 560, margin: '0 auto' }}
        >
          <form onSubmit={handleSubmit} style={{ position: 'relative' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: 'var(--bg-card)',
              border: `1px solid ${validationError ? 'var(--negative)' : 'var(--border)'}`,
              borderRadius: var_radius_xl,
              padding: '0.15rem 0.15rem 0.15rem 1.25rem',
              transition: 'var(--transition)',
              boxShadow: validationError ? '0 0 0 3px rgba(239,68,68,0.12)' : 'none',
            }}
              onFocus={() => {}}
            >
              <Search size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
              <input
                type="text"
                value={inputValue}
                onChange={handleChange}
                placeholder="tt0133093"
                disabled={isLoading}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '1rem',
                  padding: '0.65rem 0.75rem',
                  letterSpacing: '0.04em',
                }}
              />
              {inputValue && (
                <button
                  type="button"
                  onClick={handleReset}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '0.5rem',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <X size={14} />
                </button>
              )}
              <button
                type="submit"
                disabled={isLoading}
                style={{
                  background: 'var(--gold)',
                  color: '#0a0a0f',
                  border: 'none',
                  borderRadius: 'var(--radius-lg)',
                  padding: '0.65rem 1.4rem',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  opacity: isLoading ? 0.7 : 1,
                  transition: 'var(--transition)',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {isLoading ? 'Analyzing…' : 'Analyze'}
              </button>
            </div>

            {validationError && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  color: 'var(--negative)',
                  fontSize: '0.8rem',
                  marginTop: '0.5rem',
                  paddingLeft: '0.25rem',
                }}
              >
                {validationError}
              </motion.p>
            )}
          </form>

          {/* Example IDs */}
          {!movie && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.5rem',
                marginTop: '1.25rem',
                justifyContent: 'center',
              }}
            >
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Try:</span>
              {EXAMPLE_IDS.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => handleExampleClick(id)}
                  disabled={isLoading}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: 999,
                    padding: '0.3rem 0.85rem',
                    color: 'var(--text-secondary)',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                    transition: 'var(--transition)',
                    fontFamily: 'var(--font-body)',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.borderColor = 'var(--gold)';
                    e.target.style.color = 'var(--gold)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.borderColor = 'var(--border)';
                    e.target.style.color = 'var(--text-secondary)';
                  }}
                >
                  {label}
                </button>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

// CSS variable helper (inline style workaround)
const var_radius_xl = 'var(--radius-xl)';

export default SearchSection;
