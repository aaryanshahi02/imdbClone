import React, { useContext, useEffect, useState } from "react";
import { MovieContext } from "./MovieContext";
import { getMovieRecommendations } from "../config/gemini";
import { Loader2 } from "lucide-react";

const MovieRecommendations = () => {
  const { watchlist = [] } = useContext(MovieContext);

  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!Array.isArray(watchlist) || watchlist.length < 2) return;

    const fetchRecommendations = async () => {
      setLoading(true);
      setError(null);

      try {
        const result = await getMovieRecommendations(watchlist);
        setRecommendations(result?.recommendations || []);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch recommendations.");
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [watchlist]);

  if (!Array.isArray(watchlist) || watchlist.length < 2) {
    return (
      <div className="flex justify-center items-center h-[60vh] text-gray-400 text-lg">
        Add at least 2 movies to your watchlist to get AI recommendations
      </div>
    );
  }

  return (
    <div className="px-6 py-8">
      <h2 className="text-2xl font-bold text-white mb-6">
        🎬 AI Recommended Movies
      </h2>

      {loading ? (
        <div className="flex items-center justify-center py-12 text-gray-300">
          <Loader2 className="w-8 h-8 animate-spin text-blue-400 mr-2" />
          <span>Generating recommendations...</span>
        </div>
      ) : error ? (
        <div className="text-red-400 text-center">{error}</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((movie, index) => (
            <div
              key={index}
              className="bg-[#020617] border border-gray-800 rounded-xl p-5 shadow-md hover:shadow-xl hover:scale-[1.02] transition-all"
            >
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold text-white">
                  {movie.title}
                </h3>
                <span className="bg-blue-500/10 text-blue-400 text-sm font-medium px-3 py-1 rounded-full">
                  {movie.confidence}% Match
                </span>
              </div>

              <p className="mt-3 text-gray-400 text-sm leading-relaxed">
                {movie.reason}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MovieRecommendations;
