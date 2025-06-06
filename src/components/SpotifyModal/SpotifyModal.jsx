import "./SpotifyModal.css";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion";
import spotifyLogo from "../../assets/spotify.svg";

const spinnerFadeOut = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 0,
    transition: { duration: 0.3, ease: "easeInOut" },
  },
};

const logoAnim = {
  hidden: { opacity: 0, y: 0, scale: 1 },
  visible: {
    opacity: 1,
    y: -20,
    scale: 1.2,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const buttonAnim = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 20,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const SpotifyModal = ({ isOpen, loading, playlistUrl, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="spotify-modal-backdrop">
      <motion.div
        className="spotify-modal-box"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="modal-content">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="spinner"
                className="spinner"
                exit="visible"
                variants={spinnerFadeOut}
              />
            ) : (
              <motion.div
                key="final"
                className="animated-final"
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                <motion.img
                  src={spotifyLogo}
                  alt="Spotify"
                  className="spotify-icon"
                  variants={logoAnim}
                />
                <motion.a
                  href={playlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="open-playlist-button"
                  variants={buttonAnim}
                >
                  Abrir no Spotify
                </motion.a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!loading && (
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        )}
      </motion.div>
    </div>
  );
};

export default SpotifyModal;
