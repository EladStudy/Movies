import MovieCard from "./MovieCard";

function MovieList({ movies, onRemove, onLike, onRate }) {
  return (
    <>
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onRemove={onRemove}
          onLike={onLike}
          onRate={onRate}
        />
      ))}
    </>
  );
}

export default MovieList;
