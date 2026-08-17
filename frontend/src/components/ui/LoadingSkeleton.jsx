/**
 * Full-page shimmer skeleton shown while fetching movie + AI data.
 * Mirrors the exact layout of the real result so there's no layout shift.
 */
function S({ className = "" }) {
  return <div className={`skeleton ${className}`} />;
}

export default function LoadingSkeleton() {
  return (
    <div className="space-y-4 animate-fade-up">

      {/* Hero card skeleton */}
      <div className="card p-5 sm:p-7 flex flex-col sm:flex-row gap-6">
        {/* Poster */}
        <S className="w-36 sm:w-44 shrink-0 rounded-xl mx-auto sm:mx-0" style={{ aspectRatio: "2/3" }} />
        {/* Info */}
        <div className="flex-1 space-y-3 pt-1">
          <S className="h-11 w-3/4" />
          <S className="h-4 w-2/5" />
          <S className="h-11 w-44 rounded-xl" />
          <div className="flex gap-2">
            {[1,2,3].map((i) => <S key={i} className="h-6 w-16 rounded-full" />)}
          </div>
          <S className="h-3.5 w-full" />
          <S className="h-3.5 w-full" />
          <S className="h-3.5 w-4/5" />
          <S className="h-8 w-28 rounded-xl mt-2" />
        </div>
      </div>

      {/* Meta cards skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="card p-5 space-y-3">
            <S className="h-4 w-1/3" />
            <S className="h-3 w-full" />
            <S className="h-3 w-5/6" />
            <S className="h-3 w-4/5" />
          </div>
        ))}
      </div>

      {/* AI insights skeleton */}
      <div className="card p-6 sm:p-7 space-y-4">
        <S className="h-10 w-48 rounded-xl" />
        <S className="h-4 w-full" />
        <S className="h-4 w-11/12" />
        <S className="h-4 w-3/4" />
        <div className="grid grid-cols-3 gap-3 pt-2">
          {[0,1,2].map((i) => <S key={i} className="h-20 rounded-xl" />)}
        </div>
      </div>
    </div>
  );
}
