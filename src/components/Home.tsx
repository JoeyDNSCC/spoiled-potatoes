import { useState, useEffect } from "react";
import type { Movie } from "../types";
import { Link } from "react-router";
import logo from "../assets/poisonous_potato.png";

export default function Home() {
  const [movies, setMovies] = useState<Movie[] | null>(null);
  const apiUrl = "https://localhost:7162/api/movies";

  useEffect(() => {
    fetch(apiUrl)
      .then((response) => response.json())
      .then((data) => setMovies(data));
  }, []);

  // loading screen
  if (!movies) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <p className="text-xl text-white">Loading movies...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-yellow-100 text-gray-800">
      {/* banner */}
      <header className="bg-yellow-400 border-b border-yellow-600 shadow-lg max-w-7xl mx-auto px-6 py-5 flex items-center gap-4">
        <img
          src={logo}
          alt="Spoiled Potatoes logo"
          className="w-16 h-16 object-contain"
        />

        <div>
          <h1 className="text-4xl font-bold">
            <span className="text-lime-700">Spoiled </span> Potatoes
          </h1>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Popular Movies</h2>
        </div>

        {/* Movie grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {movies.map((movie) => (
            <Link to={`/movies/${movie.id}`}>
              <div
                key={movie.id}
                className="relative min-h-[420px] rounded-3xl overflow-hidden shadow-md hover:shadow-yellow-900/20 hover:-translate-y-1 transition-all duration-300 group"
                style={{
                  backgroundImage: `url(${movie.imageUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              ></div>
            </Link>
          ))}
        </div>

        {movies.length === 0 && (
          <p className="text-gray-400 text-center py-16">
            Your all outta movies buster!
          </p>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-12 py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Spoiled Potatoes. All rights reserved.
      </footer>
    </div>
  );
}
