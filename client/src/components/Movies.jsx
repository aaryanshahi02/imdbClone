
import React, { useEffect, useState } from "react";
import axios from "axios";
import MovieCard from "./MovieCard";
import Pagination from "./Pagination";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/trending/movie/day`,
          {
            params: {
              api_key: import.meta.env.VITE_TMDB_API_KEY,
              page: pageNumber,
            },
          }
        );

  
        setMovies(Array.isArray(res.data.results) ? res.data.results : []);
      } catch (error) {
        console.error("Failed to fetch movies:", error);
      }
    };

    fetchMovies();
  }, [pageNumber]);

  const nextPageFn = () => {
    setPageNumber((prev) => prev + 1);
  };

  const previosuPageFn = () => {
    setPageNumber((prev) => Math.max(prev - 1, 1));
  };

  return (
    <div className="px-6 py-8">
      <h2 className="text-2xl font-bold text-white mb-6">
        Trending Movies
      </h2>


      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {movies.map((movie) =>
          movie && movie.id ? (
            <MovieCard key={movie.id} movie={movie} />
          ) : null
        )}
      </div>


      <Pagination
        nextPageFn={nextPageFn}
        previosuPageFn={previosuPageFn}
        pageNumber={pageNumber}
      />
    </div>
  );
}

export default Movies;
