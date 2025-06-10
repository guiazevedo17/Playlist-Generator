import "./NewPlaylistButton.css";

const NewPlaylistButton = ({ onClick }) => {
  return (
    <button className="new-playlist-btn" onClick={onClick}>
      <img
        src="src/assets/new_playlist.svg"
        alt="Ícone de adicionar nova playlist"
      />
    </button>
  );
};

export default NewPlaylistButton;
