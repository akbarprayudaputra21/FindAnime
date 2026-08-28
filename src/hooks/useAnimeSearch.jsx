import { useState, useEffect } from "react";

function useAnimeSearch(query) {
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
        } catch (err) {
          console.log("Gagal ambil data:", err);
          setError(
            "Gagal memuat data anime. Server sedang bermasalah, coba lagi nanti.",
          );
          setHasilAnime([]);
        } finally {
          setLoading(false);
        }
      }
      ambilDataAnime();
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return { hasilAnime, loading, error };
}

export default useAnimeSearch;
