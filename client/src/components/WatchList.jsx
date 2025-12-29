import React, { useContext, useEffect, useState } from "react";
import genreids from "../utility/genre";
import { MovieContext } from "./MovieContext";

function WatchList() {
  const { watchlist, setWatchlist, DeleteFromWatchList } =
    useContext(MovieContext);

  const [search, setSearch] = useState("");
  const [genreList, setGenreList] = useState([]);
  const [currGenre, setCurrGenre] = useState("All Genres");

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const handleFilter = (genre) => {
    setCurrGenre(genre);
  };

  useEffect(() => {
    let temp = watchlist.map(
      (movieObj) => genreids[movieObj.genre_ids[0]]
    );
    temp = new Set(temp);
    setGenreList(["All Genres", ...temp]);
  }, [watchlist]);


  const handleAscnedingRatings = () => {
    const sorted = [...watchlist].sort(
      (a, b) => a.vote_average - b.vote_average
    );
    setWatchlist(sorted);
  };

  const handleDescendingRatings = () => {
    const sorted = [...watchlist].sort(
      (a, b) => b.vote_average - a.vote_average
    );
    setWatchlist(sorted);
  };

  return (
    <div className="px-6 py-8">

      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {genreList.map((genre) => (
          <button
            key={genre}
            onClick={() => handleFilter(genre)}
            className={`px-5 py-2 rounded-xl font-semibold transition-all
              ${
                currGenre === genre
                  ? "bg-blue-500 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
          >
            {genre}
          </button>
        ))}
      </div>


      <div className="flex justify-center mb-10">
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={handleSearch}
          className="w-[20rem] px-4 py-2 bg-[#020617] border border-gray-700 rounded-lg outline-none text-gray-200 placeholder-gray-400"
        />
      </div>


      <div className="overflow-x-auto">
        <table className="w-full border border-gray-800 rounded-lg overflow-hidden">
          <thead className="bg-[#020617] text-gray-300">
            <tr>
              <th className="py-3">Movie</th>
              <th className="py-3 cursor-pointer">
                <i
                  onClick={handleAscnedingRatings}
                  className="fa-solid fa-arrow-up mx-1 text-blue-400"
                ></i>
                Rating
                <i
                  onClick={handleDescendingRatings}
                  className="fa-solid fa-arrow-down mx-1 text-blue-400"
                ></i>
              </th>
              <th className="py-3">Popularity</th>
              <th className="py-3">Genre</th>
              <th className="py-3">Remove</th>
            </tr>
          </thead>

          <tbody>
            {watchlist
              .filter((movieObj) =>
                currGenre === "All Genres"
                  ? true
                  : genreids[movieObj.genre_ids[0]] === currGenre
              )
              .filter((movieObj) =>
                movieObj.title
                  .toLowerCase()
                  .includes(search.toLowerCase())
              )
              .map((movieObj) => (
                <tr
                  key={movieObj.id}
                  className="border-b border-gray-800 hover:bg-[#020617]/60 transition"
                >
                  <td className="flex items-center gap-4 px-6 py-4">
                    <img
                      className="h-[6rem] w-[4rem] rounded-md object-cover"
                      src={`https://image.tmdb.org/t/p/original/${movieObj.poster_path}`}
                      alt={movieObj.title}
                    />
                    <span className="text-gray-200">
                      {movieObj.title}
                    </span>
                  </td>

                  <td className="text-gray-300">
                    ⭐ {movieObj.vote_average}
                  </td>
                  <td className="text-gray-300">
                    {movieObj.popularity}
                  </td>
                  <td className="text-gray-300">
                    {genreids[movieObj.genre_ids[0]]}
                  </td>

                  <td
                    onClick={() => DeleteFromWatchList(movieObj)}
                    className="text-red-400 cursor-pointer hover:text-red-600"
                  >
                    Delete
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default WatchList;
