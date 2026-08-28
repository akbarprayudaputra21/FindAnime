import { useState, useEffect } from "react";
import "./App.css";
import AnimeCard from "./components/AnimeCard";
import SearchInput from "./components/SearchInput";

function App() {
  const [query, setQuery] = useState("");
  const [hasilAnime, setHasilAnime] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (query === "") {
      setHasilAnime([]);
      return;
    }

    const timer = setTimeout(() => {
      async function ambilDataAnime() {
        setLoading(true);

        try {
          const response = await fetch(
            `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}`,
          );

          if (!response.ok) {
            throw new Error("Gagal mengambil data, coba lagi nanti");
          }

          const data = await response.json();
          setHasilAnime(data.data ?? []);
          setError(null);
          setLoading(false);
        } catch (err) {
          console.log("Gagal ambil data:", err);
          setError(
            "Gagal memuat data anime. Server sedang bermasalah, coba lagi nanti.",
          );
          setHasilAnime([]);
          setLoading(false);
        }
      }
      ambilDataAnime();
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="app">
      <h1>Anime Search</h1>
      <SearchInput query={query} onQueryChange={setQuery} />

      {loading && <p>Mencari...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="hasil-list">
        {hasilAnime.map((anime) => (
          <AnimeCard key={anime.mal_id} anime={anime} />
        ))}
      </div>
    </div>
  );
}

export default App;
