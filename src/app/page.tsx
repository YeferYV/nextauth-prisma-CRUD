"use client";

import {
  addMovie,
  getMovie,
  updateMovie,
  deleteMovie,
  getMovies,
} from "@/actions/movie-actions";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

interface Movie {
  id: number;
  title: string;
  releaseDate: number;
  receivedAnOscar: boolean;
}

const Form = ({ onMovieAdded }: { onMovieAdded: () => void }) => {
  const searchParams = useSearchParams();
  const editParam = searchParams.get("edit");
  const [movie, setMovie] = useState<Movie | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const data = await getMovie(editParam as string);
        setMovie(data);
      } catch (err) {
        console.error("failed to fetch movie", err);
      }
    };

    if (editParam) {
      fetchMovie();
    }
  }, []);

  const handleSubmit = async (formData: FormData) => {
    const functionAction = movie?.id ? updateMovie : addMovie;
    await functionAction(formData);

    onMovieAdded();
    setMovie(null);
    router.push("/");
  };

  return (
    <form action={handleSubmit}>
      {movie?.id && <input type="hidden" name="id" value={movie.id} />}
      <input
        className="border p-2"
        type="text"
        name="title"
        defaultValue={movie?.title || ""}
      />
      <input
        className="border p-2"
        type="number"
        name="releaseDate"
        defaultValue={movie?.releaseDate || ""}
      />
      <input
        className="border p-2"
        type="checkbox"
        name="receivedAnOscar"
        defaultChecked={movie?.receivedAnOscar || false}
      />

      <button className="border p-2" type="submit">
        {movie?.id ? "Update Movie" : "Add Movie"}
      </button>

      {movie?.id && (
        <a href="/" className="border p-2">
          Cancel
        </a>
      )}
    </form>
  );
};

const Card = ({
  movies,
  onMovieDeleted,
}: {
  movies: Movie[];
  onMovieDeleted: () => void;
}) => {
  const handleDelete = async (formData: FormData) => {
    await deleteMovie(formData);
    onMovieDeleted();
  };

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
            <form action={handleDelete}>
              <input type="hidden" name="id" value={movie?.id} />
              <button type="submit" className="border p-2">
                Delete
              </button>
            </form>

            <a href={`/?edit=${movie.id}`} className="border p-2">
              Edit
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

const Home = () => {
  const [movies, setMovies] = useState<Movie[]>([]);

  const fetchMovies = async () => {
    try {
      const data = await getMovies();
      setMovies(data);
    } catch (err) {
      console.error("Failed to fetch movies", err);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <div className="flex flex-col gap-4 h-screen items-center justify-center">
      <Form onMovieAdded={fetchMovies} />
      <Card movies={movies} onMovieDeleted={fetchMovies} />
    </div>
  );
};

export default Home;
