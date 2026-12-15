import { useParams } from "react-router";
import { useState, useEffect } from "react";
import type { Movie } from "../types";
import logo from "../assets/poisonous_potato.png";
import Carousel from "../components/Carousel";

export default function Details() {
  const { id } = useParams();

  const [movie, setMovie] = useState<Movie | null>(null);
  const apiUrl = `https://localhost:7162/api/movies/${id}`;

  useEffect(() => {
    if (!id) return;

    fetch(apiUrl)
      .then((response) => response.json())
      .then((data) => setMovie(data));
  }, [id]);

  // there is bug where if movie has no reviews it returns null
  // will fix next sprint

  // loading screen
  if (!movie) {
    return (
      <div className="min-h-screen bg-yellow-100 flex items-center justify-center">
        <div className="bg-yellow-200 p-8 rounded-xl shadow-md text-center">
          <p className="text-xl font-semibold text-yellow-800">
            Loading movie...
          </p>
        </div>
      </div>
    );
  }

  const hours = Math.floor(movie.runtime / 60);
  const minutes = movie.runtime % 60;

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-yellow-100 text-gray-800">
      {/* banner */}
      <header className="bg-yellow-400 border-b border-yellow-600 shadow-lg mb-3 mx-auto px-6 py-5 flex items-center gap-4">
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

      {/* main body */}
      <main className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-5xl font-bold text-center mb-8">{movie.title}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* poster */}
          <div className="flex justify-center items-start">
            <img
              src={movie.imageUrl}
              alt="Movie poster"
              className="w-full max-w-md rounded-xl shadow-lg border-4 border-yellow-400"
            ></img>
          </div>

          {/* info */}
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-bold">Movie Details</h2>
            <p className="whitespace-pre-line">{movie.description}</p>

            <div className="flex justify-between">
              <span className="font-semibold">Genre</span>
              <p>{movie.genre.title}</p>
            </div>

            <div className="flex justify-between">
              <span className="font-semibold">Rated</span>
              <p>{movie.audienceRating.title}</p>
            </div>

            <div className="flex justify-between">
              <span className="font-semibold">Runtime</span>
              <p>
                {hours}h {minutes}m
              </p>
            </div>

            <div className="flex justify-between">
              <span className="font-semibold">Release Date</span>
              <p>{formatDate(movie.releaseDate)}</p>
            </div>
          </div>
        </div>

        <Carousel
          items={(movie.reviews ?? []).filter((review) => review.isPublished)}
          title="Critic Reviews"
          renderItem={(review) => (
            <div
              className="bg-yellow-200 rounded-2xl p-8 shadow-md
    min-h-[280px] flex flex-col justify-between"
            >
              {/* Review header */}
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-xl font-bold">
                    {review.user?.name ?? "Anonymous"}
                  </h3>

                  <p className="text-sm text-gray-600">
                    {new Date(review.createdDate).toLocaleDateString()}
                  </p>
                </div>

                <span
                  className="bg-yellow-400 px-4 py-2 rounded-full
        font-bold text-lg"
                >
                  ★ {review.rating}/10
                </span>
              </div>

              {/* Review description */}
              <p className="text-gray-700 text-lg whitespace-pre-line">
                {review.description}
              </p>
            </div>
          )}
        />
      </main>
    </div>
  );
}
