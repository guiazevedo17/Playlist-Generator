// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { usePlaylist } from "../../hooks/usePlaylist"
import "./Sidebar.css";

const sidebarVariants = {
  open: {
    x: 0,
    transition: { type: "tween", duration: 0.3 },
  },
  closed: {
    x: "-100%",
    transition: { type: "tween", duration: 0.3 },
  },
};

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { playlists, selectPlaylistById, activePlaylistId } = usePlaylist();

  const handlePlaylistClick = (id) => {
    selectPlaylistById(id);
    // toggleSidebar(); // Fecha a sidebar ao clicar
  };

  return (
    <motion.aside
      className="sidebar"
      variants={sidebarVariants}
      initial={false}
      animate={isOpen ? "open" : "closed"}
    >
        <button onClick={toggleSidebar} className="close-btn"><img src="src/assets/sidebar.svg" alt="" /></button>
      <div className="sidebar-content">
        <ul>
            {playlists.map((playlist) => (
              <li
                key={playlist.id}
                className={playlist.id === activePlaylistId ? "active" : ""}
                onClick={() => handlePlaylistClick(playlist.id)}
              >
                {new Date(playlist.createdAt).toLocaleDateString()} - {playlist.messages.length}
              </li>
            ))}
        </ul>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
