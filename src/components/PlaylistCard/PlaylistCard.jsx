import { sanitizeSongTitle } from "../../utils/sanitize";
import "./PlaylistCard.css";

function PlaylistCard({ items = [], extract }) {
  return (
    <div className="playlist-card">
      <h3>Playlist</h3>
      <img
        src="src/assets/share.svg"
        alt="Share to Spotify"
        onClick={extract}
        title="Exportar para Spotify"
      />
      <div className="playlist-items">
        {items.map((item, index) => (
          <div key={index} className="playlist-item">
            <span className="playlist-index">{index + 1}.</span>
            <span className="playlist-title">{sanitizeSongTitle(item)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlaylistCard;
