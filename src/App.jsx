import { useState } from "react";
import "./App.css";
import AnimeCard from "./components/AnimeCard";
import SearchInput from "./components/SearchInput";
import useAnimeSearch from "./hooks/useAnimeSearch";

function App() {
  const [query, setQuery] = useState("");
  const { hasilAnime, loading, error } = useAnimeSearch(query);

  let konten;

  if (loading) {
    konten = <p>Mencari...</p>;
  } else if (error) {
    konten = <p style={{ color: "red" }}>{error}</p>;
  } else if (hasilAnime.length === 0 && query !== "") {
    konten = <p>Tidak ada hasil untuk "{query}"</p>;
  } else {
    konten = (
      <div className="hasil-list">
        {hasilAnime.map((anime) => (
          <AnimeCard key={anime.mal_id} anime={anime} />
        ))}
      </div>
    );
  }

  return (
    <div className="app">
      <h1>Anime Search</h1>
      <SearchInput query={query} onQueryChange={setQuery} />
      {konten}
    </div>
  );
}

export default App;
