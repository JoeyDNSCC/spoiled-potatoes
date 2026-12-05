import { useParams } from "react-router";
import { useState, useEffect } from "react";
import type { Movie } from "../types";
import logo from "../assets/poisonous_potato.png";

export default function Details() {
  const { id } = useParams();

  const [movie, setMovie] = useState<Movie | null>(null);
  const apiUrl = `https://localhost:7162/api/movies/${id}`;

  useEffect(() => {
    fetch(apiUrl)
      .then((response) => response.json())
      .then((data) => setMovie(data));
  }, []);

  // loading screen
  if (!movie) {
    return (
      <div className="min-h-screen bg-yellow-200 flex items-center justify-center">
        <p className="text-xl text-gray-800">Loading movie...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-yellow-200 text-gray-800">
      {/* banner */}
      <header className="bg-yellow-400 border-b border-yellow-600 shadow-lg max-w-7xl mx-auto px-6 py-5 flex items-center gap-4">
        <img
          src={logo}
          alt="Spoiled Potatoes logo"
          className="w-16 h-16 object-contain"
        />

        <div>
          <h1 className="text-4xl font-bold">{movie.title}</h1>
        </div>
      </header>

      {/* main body */}
      <main>
        {/* need 2 columns */}
        {/* but collapse into 1 column for mobile view */}
        {/* details on one, poster on the other */}
      </main>
    </div>
  );
}
