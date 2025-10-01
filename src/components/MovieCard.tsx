"use client";

import { deleteMovie } from "@/actions/movie-actions";
import { useMovie } from "@/context/MovieContext";

interface Movie {
  id: number;
  title: string;
  releaseDate: number;
  receivedAnOscar: boolean;
}

const Card = ({ movies }: { movies: Movie[] }) => {
  const { setSelectedMovie } = useMovie();
  return (
    <div>
      {movies.map((movie) => (
        <div className="border p-2" key={movie.id}>
          <h2>{movie.title}</h2>
          <p>{movie.releaseDate}</p>
          <p>
            {movie.receivedAnOscar
              ? "Received an Oscar"
              : "Did not receive an Oscar"}
          </p>

          <div className="flex gap-2">
            <button
              className="border p-2"
              onClick={async () => {
                await deleteMovie(movie.id);
              }}
            >
              Delete
            </button>

            <button
              className="border p-2"
              onClick={() => {
                setSelectedMovie(movie);
              }}
            >
              Edit
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card;
