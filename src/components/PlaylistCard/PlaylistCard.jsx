import { sanitizeSongTitle } from "../../utils/sanitize";
import { exportPlaylistToSpotify } from "../../services/spotifyService";
import "./PlaylistCard.css";

function PlaylistCard({ items = [] }) {
  const handleExtract = async () => {
    try {
      const response = await exportPlaylistToSpotify(items);

      if (response?.url) {
        // Usuário precisa autenticar com o Spotify
        console.log("Redirecionando para:", response.url);
        window.location.href = response.url;
      } else {
        alert("🎵 Playlist exportada com sucesso para o Spotify!");
        window.open(response.playlist_url, "_blank");
      }
    } catch (error) {
      console.error("Erro ao exportar para Spotify:", error);
      alert("❌ Ocorreu um erro ao exportar para o Spotify.");
    }
  };

  return (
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
  );
}

export default PlaylistCard;
