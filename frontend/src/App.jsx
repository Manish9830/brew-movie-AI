import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import HeroSearch from "./components/movie/HeroSearch";
import MovieResult from "./components/movie/MovieResult";
import useMovieStore from "./store/movieStore";

export default function App() {
  const { movie, isLoading, error, readUrlParam } = useMovieStore();
  const hasResult = movie || isLoading || error;

  // On first load, check for ?id= in the URL and auto-load it
  useEffect(() => {
    readUrlParam();
  }, []);

  return (
    <div className="grain min-h-screen flex flex-col bg-void">
      <Toaster
        position="top-right"
        toastOptions={{
          className: "!bg-elevated !text-text-primary !border !border-border !font-body !text-sm",
          duration: 4000,
        }}
      />

      {/* Ambient top glow */}
      <div className="fixed inset-x-0 top-0 h-px bg-border-accent pointer-events-none" />
      <div className="fixed inset-x-0 top-0 h-64 bg-hero-gradient pointer-events-none" />

      <Header />

      <main className="flex-1 relative z-10">
        <HeroSearch showHero={!hasResult} />
        {hasResult && <MovieResult />}
      </main>

      <Footer />
    </div>
  );
}
