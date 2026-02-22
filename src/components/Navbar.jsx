import React, { useState, useEffect, useRef } from "react";
import { useMovies } from "../context/MoviesContext";

function Navbar() {
  const { trendingMovies } = useMovies();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const searchContainerRef = useRef(null);

  // Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-white/10 ${
        isScrolled
          ? "bg-neutral-900/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center">
            <span className="text-yellow-500 font-bold text-2xl">
              Andi<span className="text-white">Mov</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a
              href="#"
              className="text-white hover:text-yellow-400 transition-all font-bold"
            >
              Home
            </a>
            <a
              href="#trending"
              className="text-white hover:text-yellow-400 transition-all font-bold"
            >
              Trending
            </a>
            <a
              href="#popular"
              className="text-white hover:text-yellow-400 transition-all font-bold"
            >
              Popular
            </a>
            <a
              href="#top-rated"
              className="text-white hover:text-yellow-400 transition-all font-bold"
            >
              Top Rated
            </a>
          </nav>

          {/* Desktop Search */}
          <div className="hidden md:block relative" ref={searchContainerRef}>
            <input
              type="text"
              placeholder="Cari Film..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowSearchResults(true)}
              className="bg-neutral-800 text-white px-4 py-2 pr-10 rounded-full text-sm w-48
              focus:w-64 transition-all duration-200 focus:outline-none
              focus:ring-2 focus:ring-gray-700/50"
            />

            {/* Spinner */}
            {isSearching && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin">
                <div className="w-4 h-4 border-2 border-neutral-400 border-t-transparent rounded-full" />
              </div>
            )}

            {/* Search Icon */}
            {!isSearching && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <svg
                  className="w-4 h-4 text-neutral-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            )}

            {/* Search Results */}
            {showSearchResults && searchQuery && (
              <div className="absolute mt-2 w-72 bg-neutral-800 rounded-lg shadow-lg overflow-hidden z-50">
                {searchResult.length > 0 ? (
                  <ul className="divide-y divide-neutral-700">
                    {searchResult.map((movie) => (
                      <li key={movie.id} className="hover:bg-neutral-700">
                        <button className="flex items-center p-3 w-full text-left">
                          <div className="w-10 h-14 bg-neutral-700 rounded overflow-hidden shrink-0">
                            {movie.poster_path ? (
                              <img
                                src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                                alt={movie.title}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-neutral-500 text-xs">
                                No Image
                              </div>
                            )}
                          </div>

                          <div className="ml-3 flex-1">
                            <p className="text-sm font-medium text-white truncate">
                              {movie.title}
                            </p>
                            <p className="text-xs text-neutral-500">
                              {movie.release_date}
                            </p>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="p-4 text-center text-neutral-400 text-sm">
                    No Movie found...
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white"
          >
            {isMobileMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="mt-4 md:hidden flex flex-col gap-4 pb-4">
            <a
              href="#"
              className="block text-white hover:text-yellow-400 transition-all font-bold "
            >
              Beranda
            </a>

            <a
              href="#trending"
              className="block text-white hover:text-yellow-400 transition-all font-bold"
            >
              Trending
            </a>

            <a
              href="#popular"
              className="block text-white hover:text-yellow-400 transition-all font-bold"
            >
              Popular
            </a>

            <a
              href="#top-rated"
              className="block text-white hover:text-yellow-400 transition-all font-bold"
            >
              Top Rated
            </a>
            <div className="relative">
              <input
                type="text"
                placeholder="Cari Film..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowSearchResults(true)}
                className="bg-neutral-800 text-white px-4 py-2 pr-10 rounded-full text-sm w-full focus:outline-none focus:ring-2 focus:ring-gray-500/50"
              />

              {/* Spinner */}
              {isSearching && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin">
                  <div className="w-4 h-4 border-2 border-neutral-400 border-t-transparent rounded-full" />
                </div>
              )}

              {/* Icon */}
              {!isSearching && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <svg
                    className="w-4 h-4 text-neutral-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
              )}

              {/* Search Result */}
              {showSearchResults && searchQuery && (
                <div className="absolute left-0 right-0 mt-2 bg-neutral-800 rounded-lg shadow-lg overflow-hidden z-50">
                  {searchResult.length > 0 ? (
                    <ul className="divide-y divide-neutral-700">
                      {searchResult.map((movie) => (
                        <li key={movie.id} className="hover:bg-neutral-700">
                          <button className="flex items-center p-3 w-full text-left">
                            <div className="w-10 h-14 bg-neutral-700 rounded overflow-hidden shrink-0">
                              {movie.poster_path ? (
                                <img
                                  src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                                  alt={movie.title}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-neutral-500 text-xs">
                                  No Image
                                </div>
                              )}
                            </div>

                            <div className="ml-3 flex-1">
                              <p className="text-sm font-medium text-white truncate">
                                {movie.title}
                              </p>
                              <p className="text-xs text-neutral-500">
                                {movie.release_date}
                              </p>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-4 text-center text-neutral-400 text-sm">
                      No Movie found...
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
