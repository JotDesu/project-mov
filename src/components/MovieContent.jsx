import React from "react";
import HeroSection from "./HeroSection";
import MovieSlider from "./MovieSlider";
import Footer from "./Footer";
import { useMovies } from "../context/MoviesContext";

function MovieContent() {
  const {
    trendingMovies,
    popularMovies,
    topRatedMovies,
    selectedMovieId,
    closeMovieDetails,
    error,
  } = useMovies();
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-900 text-white">
        <div className="text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16 mx-auto text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856
               C18.732 21 20 19.732 20 18.268V5.732
               C20 4.268 18.732 3 17.268 3H6.732
               C5.268 3 4 4.268 4 5.732v12.536
               C4 19.732 5.268 21 6.732 21z"
            />
          </svg>

          <h2 className="text-2xl font-bold mt-4">Error Loading Movies</h2>

          <p className="mt-2 text-neutral-400">{error}</p>

          <button
            onClick={() => window.location.reload()}
            className="mt-6 bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-2 rounded-md"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <HeroSection />
      <div className="bg-linear-to-b from-neutral-900 to-neutral-950 min-h-screen">
        <MovieSlider
          title="Trending This Week"
          movies={trendingMovies}
          id="trending"
        />
        <MovieSlider
          title="Popular"
          movies={popularMovies}
          id="popular"
        />
        <MovieSlider
          title="Top Rated"
          movies={topRatedMovies}
          id="toprated"
        />
      </div>
    </>
  );
}

export default MovieContent;
