import React, { useEffect, useState } from "react";
import { useMovies } from "../context/MoviesContext";
import { getImageURL } from "../services/api";

function HeroSection() {
  const { trendingMovies, loading } = useMovies();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  console.log(getImageURL);

  const filteredMovies = trendingMovies.filter((movie) => !movie.adult);

  const featuredMovies =
    filteredMovies.length > 0
      ? filteredMovies.slice(0, 5)
      : trendingMovies.slice(0, 5);
      
  useEffect(() => {
    if (loading || featuredMovies.length === 0) return;

    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % featuredMovies.length);
        setIsTransitioning(false);
      }, 500);
    }, 8000);

    return () => clearInterval(interval);
  }, [loading, featuredMovies.length]);

  if (loading || featuredMovies.length === 0) {
    return (
      <div className="relative w-full h-screen flex items-center justify-center bg-neutral-900">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-neutral-400">Loading movies...</p>
        </div>
      </div>
    );
  }

  const currentMovie = featuredMovies[currentSlide];

  const formatRating = (rating) => {
    return (Math.round(rating * 10) / 10).toFixed(1);
  };

  return (
    <div className="relative w-full h-screen">
      {/* Movies Backdrop */}
      <div className="absolute inset-0">
        {featuredMovies.map((movie, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${getImageURL(movie.backdrop_path)})`,
            }}
          >
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-linear-to-r from-neutral-900 via-neutral-900/70 to-neutral-900/20" />
            <div className="absolute inset-0 bg-linear-to-r from-neutral-900 to-transparent" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center-safe z-10 container mx-auto px-4">
        <div className="max-w-3xl">
          {/* Movies info */}
          <div
            className={`transition-all duration-300 hover:scale-110 hover:-translate-y-2 hover:shadow-2xl ${isTransitioning ? "opacity-0" : "opacity-100"}`}
          >
            <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mb-4">
              <span className="bg-yellow-500/90 text-white text-xs font-semibold px-2 py-1 rounded-sm">
                FEATURED
              </span>
              {/* kondidi rendering */}
              {currentMovie.vote_average > 0 && (
                <div className="flex items-center gap-1 text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-yellow-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.951.69h3.461c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.539 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.719c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                  </svg>
                  <span>{formatRating(currentMovie.vote_average)}</span>
                </div>
              )}
              {/* Conditional Rendering Close */}
              <span className="text-neutral-400">•</span>
              <span className="text-neutral-300 text-sm">
                {currentMovie.release_date?.substring(0, 4) || "N/A"}
              </span>

              {currentMovie.adult && (
                <>
                  <span className="text-neutral-400">•</span>
                  <span className="bg-neutral-700 text-neutral-300 text-xs px-1.5 py-0.5 rounded">
                    18+
                  </span>
                </>
              )}
            </div>
            {/* Conditional Rendering Close */}
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {currentMovie.title}
          </h1>

          <p className="text-neutral-300 text-base md:text-base mb-8 line-clamp-3 md:line-clamp-4 max-w-2xl">
            {currentMovie.overview}
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-yellow-500 hover:bg-yellow-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-all">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                  clipRule="evenodd"
                />
              </svg>
              Watch Now
            </button>
          </div>
        </div>
      </div>
      {/* pignation */}
      <div className="absolute bottom-10 left-0 right-0 z-10">
        <div className="container mx-auto px-4">
          <div className="flex gap-2">
            {featuredMovies.map((_, index) => {
              return (
                <button
                  key={index}
                  onClick={() => {
                    setIsTransitioning(true);
                    setTimeout(() => {
                      setCurrentSlide(index);
                      setIsTransitioning(false);
                    }, 400);
                  }}
                  className={`h-1.5 rounded-full transition-all ${
                    currentSlide === index
                      ? "w-8 bg-yellow-400"
                      : "w-4 bg-neutral-600/50"
                  }`}
                ></button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
