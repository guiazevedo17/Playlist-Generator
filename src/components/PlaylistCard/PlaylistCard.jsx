import { useState } from "react";
import { sanitizeSongTitle } from "../../utils/sanitize";
import { exportPlaylistToSpotify } from "../../services/spotifyService";
import SpotifyModal from "../SpotifyModal";
import "./PlaylistCard.css";

function PlaylistCard({ items = [] }) {
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [playlistUrl, setPlaylistUrl] = useState("");

  const handleExtract = async () => {
    // const token = localStorage.getItem("spotify_token");
    // if (!token) return;
    setShowModal(true);
    setIsLoading(true);
    try {
      const response = await exportPlaylistToSpotify(items);

      if (response?.url) {
        window.location.href = response.url;
        return;
      }

      setPlaylistUrl(response.playlist_url);
    } catch (error) {
      console.error("Erro ao exportar para Spotify:", error);
      alert("❌ Ocorreu um erro ao exportar para o Spotify.");
      setShowModal(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="playlist-card">
        <h3>Playlist</h3>
        <img
          src="src/assets/share.svg"
          alt="Share to Spotify"
          onClick={handleExtract}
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

      <SpotifyModal
        isOpen={showModal}
        loading={isLoading}
        playlistUrl={playlistUrl}
        onClose={() => setShowModal(false)}
      />
    </>
  );
}

export default PlaylistCard;
