import React, { createContext, useState } from "react";

export const MovieContext = createContext();

function MovieContextProvider({ children }) {
  const [watchlist, setWatchlist] = useState([]);

 
  const handleAddtoWatchList = (movie) => {
    if (!movie || !movie.id) return;

    const exists = watchlist.some(
      (m) => m && m.id === movie.id
    );

    if (!exists) {
      setWatchlist([...watchlist, movie]);
    }
  };

 
  const DeleteFromWatchList = (movie) => {
    if (!movie || !movie.id) return;

    const filtered = watchlist.filter(
      (m) => m && m.id !== movie.id
    );
    setWatchlist(filtered);
  };

  return (
    <MovieContext.Provider
      value={{
        watchlist,
        setWatchlist,
        handleAddtoWatchList,
        DeleteFromWatchList,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
}

export default MovieContextProvider;
