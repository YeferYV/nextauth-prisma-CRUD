import { prisma } from "@/libs/prisma";
import { revalidatePath } from "next/cache";

interface Movie {
  id: number;
  title: string;
  releaseDate: number;
  receivedAnOscar: boolean;
}

const addMovie = async (formData: FormData) => {
  "use server";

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

const deleteMovie = async (formData: FormData) => {
  "use server";

  const id = Number(formData.get("id"));

  await prisma.movie.delete({
    where: {
      id,
    },
  });

  revalidatePath("/");
};

const updateMovie = async (formData: FormData) => {
  "use server";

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

const getMovie = async (id: string) => {
  return await prisma.movie.findFirst({
    where: {
      id: Number(id),
    },
  });
};

const Form = async ({ searchParams }: { searchParams?: { edit?: string } }) => {
  let movie: Movie | null = null;

  if (searchParams?.edit) {
    movie = await getMovie(searchParams.edit);
  }

  const functionAction = movie?.id ? updateMovie : addMovie;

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

const Card = async ({ movies }: { movies: Movie[] }) => {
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
            <form action={deleteMovie}>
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

const Home = async ({ searchParams }: { searchParams?: { edit?: string } }) => {
  const movies = await prisma.movie.findMany();

  return (
    <div className="flex flex-col gap-4 h-screen items-center justify-center">
      <Form searchParams={searchParams} />
      <Card movies={movies} />
    </div>
  );
};

export default Home;
