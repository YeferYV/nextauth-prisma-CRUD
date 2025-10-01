"use server";

import { prisma } from "@/libs/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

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
  revalidatePath("/");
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

  redirect("/");
};

// export const getMovie = async (id: number) => {
//   return await prisma.movie.findFirst({
//     where: {
//       id: Number(id),
//     },
//   });
// };

export const getMovies = async () => await prisma.movie.findMany();

