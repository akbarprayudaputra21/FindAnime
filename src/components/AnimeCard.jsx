import { Link } from "react-router-dom";

function AnimeCard({ anime }) {
  return (
    <Link to={`/anime/${anime.mal_id}`} className="anime-card">
      <img src={anime.images.jpg.image_url} alt={anime.title} />
      <h3>{anime.title}</h3>
      <p>Skor: {anime.score ?? "N/A"}</p>
    </Link>
  );
}

export default AnimeCard;
