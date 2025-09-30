"use server";

import { prisma } from "@/libs/prisma";
import { revalidatePath } from "next/cache";

export const addMovie = async (formData: FormData) => {

  const title = String(formData.get("title"));
  const releaseDate = Number(formData.get("releaseDate"));
  const receivedAnOscar = Boolean(formData.get("receivedAnOscar"));

  await prisma.movie.create({
    data: {
      title,
      releaseDate,
      receivedAnOscar,
    },
  });
};

export const deleteMovie = async (formData: FormData) => {

  const id = Number(formData.get("id"));

  await prisma.movie.delete({
    where: {
      id,
    },
  });

  revalidatePath("/");
};

export const updateMovie = async (formData: FormData) => {

  const id = Number(formData.get("id"));
  const title = String(formData.get("title"));
  const releaseDate = Number(formData.get("releaseDate"));
  const receivedAnOscar = Boolean(formData.get("receivedAnOscar"));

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
};

export const getMovie = async (id: string) => {
  return await prisma.movie.findFirst({
    where: {
      id: Number(id),
    },
  });
};

export const getMovies = async () => await prisma.movie.findMany();

