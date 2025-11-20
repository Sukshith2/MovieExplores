import { useEffect, useState } from "react";
import "../App.css"

interface Movie {
  id: number;
  name: string;
  image: string;
}
export function Favorte(){
    const [favorite, setFavorite,] = useState<Movie[]>([]);
    


    useEffect(()=>{
        const stored = localStorage.getItem("favorite");
        const favs = stored ? JSON.parse(stored):[];
        setFavorite(favs);
    }, []);


    return (
        <div>
            <h1>Favorite Movies ❤️</h1>
            {favorite.length === 0 ? (
  <p>No favorite movies added yet.</p>
) : (
  <div className="movie-grid">
    {favorite.map((movies) => (
      <div key={movies.id} className="movie-card">
        <img src={movies.image} alt={movies.name} />
        <h3>{movies.name}</h3>
      </div>
    ))}
  </div>
)}
</div>
)

}