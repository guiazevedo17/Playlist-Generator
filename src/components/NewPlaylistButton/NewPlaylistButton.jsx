// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./NewPlaylistButton.css";

const NewPlaylistButton = ({ onClick }) => {
  return (
    <motion.button
      className="new-playlist-btn"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <img
        src="src/assets/new_playlist.svg"
        alt="Ícone de adicionar nova playlist"
      />
    </motion.button>
  );
};

export default NewPlaylistButton;
