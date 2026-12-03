import { useState, useEffect } from "react";

export default function Home() {
  // still need to define movie somewhere else
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch("https://localhost:7162/api/movies")
      .then((response) => response.json())
      .then((data) => setMovie(data));
  }, []);

  if (!movie) return <p>Loading...</p>;

  return (
    <>
      <header>
        <nav>
          <img
            src="src\assets\poisonous_potato.png"
            alt="spoiled potatoes logo"
          />
          <h1>Spoiled Potatoes Home</h1>
        </nav>
      </header>
      <main>
        <h2>all movies would appear here</h2>
      </main>
      <footer>
        <p>some random crap about copyright or something</p>
      </footer>
    </>
  );
}
