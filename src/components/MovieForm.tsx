"use client";

import { addMovie, updateMovie } from "@/actions/movie-actions";
import { useMovie } from "@/context/MovieContext";

const Form = () => {
  const { selectedMovie: movie, setSelectedMovie } = useMovie();

  // const functionAction = movie?.id ? updateMovie : addMovie;
  const functionAction = (formData: FormData) => {
    if (movie?.id) {
      updateMovie(formData);
      setSelectedMovie(null);
    } else {
      addMovie(formData);
    }
  };

  return (
    <form action={functionAction}>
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

export default Form;
