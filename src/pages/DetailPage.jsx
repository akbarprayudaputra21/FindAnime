import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function DetailPage() {
  const { id } = useParams();
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    async function ambilDetailAnime() {
      setLoading(true);
      try {
        const response = await fetch(`https://api.jikan.moe/v4/anime/${id}`);
        const data = await response.json();
        setAnime(data.data);
      } catch (err) {
        console.log("Gagal ambil detail:", err);
      } finally {
        setLoading(false);
      }
    }

    ambilDetailAnime();
  }, [id]);

  if (loading) return <p>Memuat...</p>;
  if (!anime) return <p>Data tidak ditemukan</p>;

  return (
    <div className="detail-page">
      <button onClick={() => navigate(-1)}>← Kembali</button>
      <img src={anime.images.jpg.image_url} alt={anime.title} />
      <h1>{anime.title}</h1>
      <p>Skor: {anime.score ?? "N/A"}</p>
      <p>{anime.synopsis}</p>
    </div>
  );
}

export default DetailPage;
