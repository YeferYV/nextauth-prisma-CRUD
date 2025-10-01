"use client";

import React, { useState, useContext } from "react";
import { Movie } from "@prisma/client";

const MovieContext = React.createContext<{
  selectedMovie: Movie | null;
  setSelectedMovie: (selected: Movie | null) => void;
}>({
  selectedMovie: null,
  setSelectedMovie: (selected: Movie | null) => { },
});

//the provider component that wraps around other components to give them access to the context’s values
export const MovieProvider = ({
  children,
}: {
  children: React.ReactElement;
}) => {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  return (
    <MovieContext.Provider value={{ selectedMovie, setSelectedMovie }}>
      {children}
    </MovieContext.Provider>
  );
};

//is a custom hook that provides easy access to MovieContext values.
export const useMovie = () => useContext(MovieContext);
