import React, { useContext } from "react";
import { Heart, Info } from "lucide-react";
import { MovieContext } from "./MovieContext";
import { useNavigate } from "react-router-dom";

function MovieCard({ movie }) {
  const { handleAddtoWatchList, watchlist = [] } = useContext(MovieContext);
  const navigate = useNavigate();


  if (!movie || !movie.id) return null;

  const isInWatchlist = Array.isArray(watchlist)
    ? watchlist.some((m) => m && m.id === movie.id)
    : false;


  const isShortTitle = movie.title && movie.title.length <= 12;

  return (
    <div className="relative rounded-xl overflow-hidden bg-[#020617] shadow-lg hover:scale-[1.03] transition-transform duration-300">
      
     
      <img
        src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
        alt={movie.title}
        className="w-full h-[350px] object-cover"
      />

    
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

   
      <button
        onClick={() => navigate(`/details/${movie.id}`)}
        className="absolute top-3 left-3 bg-black/60 hover:bg-black text-white p-2 rounded-full transition"
        aria-label="Details"
      >
        <Info size={18} />
      </button>

      <button
        onClick={() => handleAddtoWatchList(movie)}
        className={`absolute top-3 right-3 p-2 rounded-full transition
          ${
            isInWatchlist
              ? "bg-red-500 text-white"
              : "bg-black/60 text-gray-300 hover:text-red-400"
          }`}
        aria-label="Add to watchlist"
      >
        <Heart size={18} fill={isInWatchlist ? "white" : "none"} />
      </button>

      <div className="absolute bottom-0 w-full px-4 py-3">
        <h3
          className={`text-white font-semibold truncate
            ${isShortTitle ? "text-center text-lg" : "text-left text-lg"}
          `}
        >
          {movie.title}
        </h3>
      </div>
    </div>
  );
}

export default MovieCard;
