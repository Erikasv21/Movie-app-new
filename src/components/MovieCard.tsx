import { useState } from "react";

interface Movie {
  title: string;
  rating: number;
  genre: string;
  director: string;
  releaseYear: number;
}

interface Props {
  movie: Movie;
}

const MovieCard = ({ movie }: Props) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <>
      <div className="movie-card">
        <h3>{movie.title}</h3>
        <p>Rating: {movie.rating}</p>
        <p>Genre: {movie.genre}</p>
        <button onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? "Hide Details" : "Show Details"}
        </button>
        {showDetails && (
          <div>
            <p>{movie.director}</p>
            <p>{movie.releaseYear}</p>
          </div>
        )}
      </div>
    </>
  );
};

export default MovieCard;
