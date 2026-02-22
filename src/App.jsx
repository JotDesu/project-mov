import React from "react";
import Navbar from "./components/Navbar";
import MovieContent from "./components/MovieContent";
import Footer from "./components/Footer";
import { MoviesProvider } from "./context/MoviesContext";

function App() {
  return (
    <MoviesProvider>
      <div className="min-h-screen text-white">
        <Navbar />
        <main>
          <MovieContent />
        </main>
        <Footer />
      </div>
    </MoviesProvider>
  );
}

export default App;
