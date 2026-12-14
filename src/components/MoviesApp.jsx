import { useState } from "react";
import AddMovieForm from "./AddMovieForm";
import MovieList from "./MovieList";

const startMovies = [
  { id: 1, title: "The Godfather", year: 1972, genre: "Crime", rate: 9.2, liked: false },
  { id: 2, title: "The Shawshank Redemption", year: 1994, genre: "Drama", rate: 9.3, liked: false },
  { id: 3, title: "Pulp Fiction", year: 1994, genre: "Crime", rate: 8.9, liked: false },
  { id: 4, title: "The Dark Knight", year: 2008, genre: "Action", rate: 9.0, liked: false },
  { id: 5, title: "Inception", year: 2010, genre: "Sci-Fi", rate: 8.8, liked: false },
];

function MoviesApp() {
  const [movies, setMovies] = useState(startMovies);
  const [search, setSearch] = useState("");

  const handleAdd = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  const handleRemove = (id) => {
    const filtered = movies.filter((movie) => movie.id !== id);
    setMovies(filtered);
  };

  const handleLike = (id) => {
    const updated = movies.map((movie) =>
      movie.id === id ? { ...movie, liked: !movie.liked } : movie
    );
    setMovies(updated);
  };

  const handleRate = (id, change) => {
    const updated = movies.map((movie) => {
      if (movie.id !== id) return movie;

      let newRate = Math.round((movie.rate + change) * 10) / 10;
      if (newRate > 10) newRate = 10;
      if (newRate < 0) newRate = 0;

      return { ...movie, rate: newRate };
    });
    setMovies(updated);
  };

  const shownMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h1>🎬 My Movies</h1>
      <p>Total movies: {movies.length}</p>
      <div>
      <input
        onChange={(e) => setSearch(e.target.value)} placeholder="search movie name" value={search}    
      />
      </div>

      {movies.length === 0 && <p>אין סרטים ברשימה</p>}
      {movies.length > 0 && shownMovies.length === 0 && <p>לא נמצאו סרטים בחיפוש</p>}

      <MovieList
        movies={shownMovies}
        onRemove={handleRemove}
        onLike={handleLike}
        onRate={handleRate}
      />

      <AddMovieForm onAdd={handleAdd} />
    </>
  );
}

export default MoviesApp;
