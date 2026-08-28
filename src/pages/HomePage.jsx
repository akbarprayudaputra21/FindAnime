import { useState } from "react";
import AnimeCard from "../components/AnimeCard";
import SearchInput from "../components/SearchInput";
import useAnimeSearch from "../hooks/useAnimeSearch";

function HomePage() {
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
      <div className="flex flex-wrap gap-4">
        {hasilAnime.map((anime) => (
          <AnimeCard key={anime.mal_id} anime={anime} />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Anime Search</h1>
      <SearchInput query={query} onQueryChange={setQuery} />
      <div className="mt-4">{konten}</div>
    </div>
  );
}

export default HomePage;
