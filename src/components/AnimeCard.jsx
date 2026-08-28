import { Link } from "react-router-dom";

function AnimeCard({ anime }) {
  return (
    <Link
      to={`/anime/${anime.mal_id}`}
      className="block w-40 border border-gray-200 rounded-lg p-3 hover:shadow-lg transition-shadow"
    >
      <img
        src={anime.images.jpg.image_url}
        alt={anime.title}
        className="w-full rounded-md mb-2"
      />
      <h3 className="font-semibold text-sm truncate">{anime.title}</h3>
      <p className="text-gray-500 text-xs">Skor: {anime.score ?? "N/A"}</p>
    </Link>
  );
}

export default AnimeCard;
