"use server";

import { prisma } from "@/libs/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

interface Movie {
  id?: number;
  title: string;
  releaseDate: number;
  receivedAnOscar: boolean;
}

export const addMovie = async (movie: Movie) => {
  const { title, releaseDate, receivedAnOscar } = movie;

  await prisma.movie.create({
    data: {
      title,
      releaseDate,
      receivedAnOscar,
    },
  });
  revalidatePath("/");
};

export const deleteMovie = async (id: number) => {
  await prisma.movie.delete({
    where: {
      id,
    },
  });

  revalidatePath("/");
};

export const updateMovie = async (id: number, movie: Movie) => {
  const { title, releaseDate, receivedAnOscar } = movie;

  await prisma.movie.update({
    where: {
      id,
    },
    data: {
      title,
      releaseDate,
      receivedAnOscar,
    },
  });

  redirect("/");
};

export const getMovies = async () => await prisma.movie.findMany();
