"use client";

import { addMovie, updateMovie } from "@/actions/movie-actions";
import { useMovie } from "@/context/MovieContext";
import { useEffect, useState } from "react";

const Form = () => {
  const { selectedMovie, setSelectedMovie } = useMovie();
  const [title, setTitle] = useState("");
  const [releaseDate, setReleaseDate] = useState(1);
  const [receivedAnOscar, setReceivedAnOscar] = useState(false);

  useEffect(() => {
    if (selectedMovie) {
      setTitle(selectedMovie.title);
      setReleaseDate(selectedMovie.releaseDate);
      setReceivedAnOscar(selectedMovie.receivedAnOscar);
    }
  }, [selectedMovie]);

  const handleSubmit = async () => {
    if (selectedMovie) {
      await updateMovie(selectedMovie.id, {
        title,
        releaseDate,
        receivedAnOscar,
      });
      setSelectedMovie(null);
    } else {
      await addMovie({ title, releaseDate, receivedAnOscar });
    }

    setTitle("");
    setReleaseDate(1);
    setReceivedAnOscar(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        className="border p-2"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        className="border p-2"
        type="number"
        value={releaseDate}
        onChange={(e) => setReleaseDate(parseInt(e.target.value))}
      />
      <input
        className="border p-2"
        type="checkbox"
        value={receivedAnOscar ? "true" : "false"}
        onChange={(e) => setReceivedAnOscar(e.target.checked)}
      />

      <button className="border p-2" type="submit">
        {selectedMovie ? "Update Movie" : "Add Movie"}
      </button>

      {selectedMovie && (
        <button
          className="border p-2"
          type="button"
          onClick={() => {
            setSelectedMovie(null);
            setTitle("");
            setReleaseDate(1);
            setReceivedAnOscar(false);
          }}
        >
          Cancel
        </button>
      )}
    </form>
  );
};

export default Form;
