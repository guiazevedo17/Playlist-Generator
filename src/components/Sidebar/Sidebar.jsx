// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { usePlaylist } from "../../hooks/usePlaylist";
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
  const { playlists, selectPlaylistById, removePlaylist, activePlaylistId } = usePlaylist();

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
      <button onClick={toggleSidebar} className="close-btn">
        <img src="src/assets/sidebar.svg" alt="" />
      </button>
      <div className="sidebar-content">
        <ul>
          {playlists.map((playlist) => (
  <li key={playlist.id} className={playlist.id === activePlaylistId ? "active" : ""}>
    <div className="playlist-entry" onClick={() => handlePlaylistClick(playlist.id)}>
      {new Date(playlist.createdAt).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })}
    </div>
    <button
      className="delete-btn"
      title="Delete playlist"
      onClick={(e) => {
        e.stopPropagation();
        const confirmed = window.confirm("Are you sure you want to delete this playlist?");
        if (confirmed) removePlaylist(playlist.id);
      }}
    >
      🗑️
    </button>
  </li>
))}

        </ul>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
