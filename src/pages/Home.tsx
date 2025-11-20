import { useState } from "react";
import { FetchData } from "../hooks/FetchData";
import { Search } from "../components/Search";
import { MovieCard } from "../components/MovieCard";
import "../App.css"

interface Movies {
  id: number;
  title: string;
  posterURL: string;
}

function Home() {
  const [searchTerm, setSearchTerm] = useState("");

 const { data, load, error } = FetchData<Movies[]>(
  "https://api.sampleapis.com/movies/animation"
);

 

console.log("DATA FROM API → ", data);


  if (load) return <p>Loading movies…</p>;
  if (error) return <p>Error: {error}</p>;

  const filtered = data?.filter((m) =>
    m.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h2>All Movies</h2>

      <Search onSearch={setSearchTerm} />

      <div className="movie-grid">
        {filtered?.map((movie) => (
          <MovieCard
            key={movie.id}
            id={movie.id}
            name={movie.title}
            image={movie.posterURL}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
