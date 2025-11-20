import { createContext, useEffect, useState, type ReactNode } from "react";


interface Movie {
    id : number;
    name : string ;
    image : string;

}



interface MovieContextType{
    favorite : Movie[];
    addFavorite : (movie : Movie)=>void;
    removeFavorite : (id : number)=> void;
}

export const FavoriteContext = createContext<MovieContextType | null>(null);

export function FavoriteProvider({ children } : { children: ReactNode }){

    const [favorite, setFavorite] = useState<Movie[]>([]);



    useEffect(()=>{
        const stored = localStorage.getItem("favorite");
        if(stored){
            setFavorite(JSON.parse(stored));
        }
    }, []);



    const addFavorite = (movie : Movie)=>{
      setFavorite((prev) => {
      const updated = [...prev, movie];
      localStorage.setItem("favorite", JSON.stringify(updated)); // 🔥 Save to localStorage
      return updated;
    });
  };

    const removeFavorite = (id : number)=>{
      setFavorite((prev) => {
      const updated = prev.filter((u) => u.id !== id);
      localStorage.setItem("favorite", JSON.stringify(updated)); // 🔥 Update localStorage
      return updated;
    });
  };



    return (
        <FavoriteContext.Provider value={{favorite, addFavorite, removeFavorite}}>            {children}
        </FavoriteContext.Provider>
    )

}
