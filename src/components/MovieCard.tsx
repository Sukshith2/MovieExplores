import { useContext } from "react";
import { FavoriteContext } from "../context/FavorteContext"; // FIX THIS LINE

interface MovieProps {
  id: number;
  name: string;
  image: string;
}

export function MovieCard({ id, name, image }: MovieProps) {
  const MovieTx = useContext(FavoriteContext);

  if (!MovieTx) return null;

  const isFavorite = MovieTx.favorite.some((movie) => movie.id === id);

  const handleClick = () => {
    if (isFavorite) {
      MovieTx.removeFavorite(id);
    } else {
      MovieTx.addFavorite({ id, name, image });
    }
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: "15px", margin: "10px" }}>
      <img src={image} alt={name} width="150" />
      <h3>{name}</h3>

      <button onClick={handleClick}>
        {isFavorite ? "💔 Remove from Favorites" : "💛 Add to Favorites"}
      </button>
    </div>
  );
}
