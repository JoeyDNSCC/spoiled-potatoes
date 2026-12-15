import { useState, useEffect } from "react";
import type { Movie } from "../types";
import { Link } from "react-router";
import logo from "../assets/poisonous_potato.png";
import Carousel from "../components/Carousel";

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
      <div className="min-h-screen bg-yellow-100 flex items-center justify-center">
        <div className="bg-yellow-200 p-8 rounded-xl shadow-md text-center">
          <p className="text-xl font-semibold text-yellow-800">
            Loading movies...
          </p>
        </div>
      </div>
    );
  }

  const topMovies = [...movies]
    .filter((movie) => movie.averageRating !== null && movie.reviewCount > 0)
    .sort((a, b) => b.averageRating! - a.averageRating!)
    .slice(0, 5);

  console.log("All movies:", movies);
  console.log("Top movies:", topMovies);

  return (
    <div className="min-h-screen bg-yellow-100 text-gray-800">
      {/* banner */}
      <header className="bg-yellow-400 border-b border-yellow-600 shadow-lg mx-auto px-6 py-5 flex items-center gap-4">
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
      <main className="py-10">
        <Carousel
          items={topMovies}
          title="Highest Rated Movies"
          renderItem={(movie) => (
            <Link to={`/movies/${movie.id}`}>
              <div
                className="h-[420px] rounded-3xl overflow-hidden shadow-lg
        hover:shadow-yellow-900/30 hover:scale-[1.02]
        transition-all duration-300 relative"
                style={{
                  backgroundImage: `url(${movie.imageUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div
                  className="absolute inset-0 bg-gradient-to-t
        from-black/80 via-transparent to-transparent flex
        flex-col justify-end p-8"
                >
                  <h3 className="text-white text-3xl font-bold">
                    {movie.title}
                  </h3>

                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-yellow-400 font-bold text-xl">
                      ★ {movie.averageRating?.toFixed(1)}/5
                    </span>

                    <span className="text-white">
                      ({movie.reviewCount} reviews)
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          )}
        />

        {/* Movie grid */}
        <div className="max-w-7xl mx-auto pl-8">
          <h2 className="text-3xl font-bold mb-6">All Movies</h2>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
