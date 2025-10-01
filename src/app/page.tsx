import { getMovies } from "@/actions/movie-actions";
import Form from "@/components/MovieForm";
import Card from "@/components/MovieCard";

const Home = async () => {
  const movies = await getMovies();

  return (
    <div className="flex flex-col gap-4 h-screen items-center justify-center">
      <Form />
      <Card movies={movies} />
    </div>
  );
};

export default Home;
