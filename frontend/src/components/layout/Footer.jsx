export default function Footer() {
  return (
    <footer className="border-t border-border mt-20 py-6">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2 text-text-muted text-xs">
        <span>© {new Date().getFullYear()} Brew — AI Movie Insight Builder</span>
        <span className="flex items-center gap-2">
          Data by OMDB
          <span className="w-1 h-1 rounded-full bg-text-disabled inline-block" />
          AI by Groq compound-beta
        </span>
      </div>
    </footer>
  );
}
