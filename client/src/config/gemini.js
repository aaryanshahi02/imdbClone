export async function getMovieRecommendations(watchlist) {
  const res = await fetch("http://localhost:5000/recommend", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ watchlist }),
  });

  return res.json();
}
