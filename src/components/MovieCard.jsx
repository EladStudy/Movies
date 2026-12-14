function MovieCard({ movie, onRemove, onLike, onRate }) {
  return (
    <div>
      <h3>{movie.title}</h3>
      <p>{movie.year} | {movie.genre}</p>
      <p>⭐ {movie.rate}/10</p>

      <button onClick={() => onLike(movie.id)}>{movie.liked ? "❤️" : "🤍"}</button>
      <button onClick={() => onRate(movie.id, 0.1)}>⬆️ Rate</button>
      <button onClick={() => onRate(movie.id, -0.1)}>⬇️ Rate</button>
      <button onClick={() => onRemove(movie.id)}>🗑️</button>
    </div>
  );
}

export default MovieCard;
