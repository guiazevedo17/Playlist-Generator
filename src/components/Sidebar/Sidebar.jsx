// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { usePlaylist } from "../../hooks/usePlaylist";
import { useState, useEffect, useRef } from "react";
import ConfirmationModal from "../ConfirmationModal";
import "./Sidebar.css";

const sidebarVariants = {
  open: { x: 0, transition: { type: "tween", duration: 0.3 } },
  closed: { x: "-100%", transition: { type: "tween", duration: 0.3 } },
};

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { playlists, selectPlaylistById, removePlaylist, activePlaylistId } =
    usePlaylist();

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [playlistToDelete, setPlaylistToDelete] = useState(null);

  const listRef = useRef(null);
  const bottomRef = useRef(null);
  const prevLengthRef = useRef(playlists.length);

  const handlePlaylistClick = (id) => {
    selectPlaylistById(id);
  };

  const handleDeleteClick = (e, playlistId) => {
    e.stopPropagation();
    setPlaylistToDelete(playlistId);
    setShowConfirmModal(true);
  };

  const confirmDeletion = () => {
    if (playlistToDelete) {
      removePlaylist(playlistToDelete);
      setPlaylistToDelete(null);
    }
    setShowConfirmModal(false);
  };

  const cancelDeletion = () => {
    setPlaylistToDelete(null);
    setShowConfirmModal(false);
  };

  useEffect(() => {
    const listEl = listRef.current;
    if (!listEl) return;

    const wrapper = listEl.parentElement;

    const updateFadeVisibility = () => {
      const isOverflowing = listEl.scrollHeight > listEl.clientHeight + 1;
      const isAtBottom =
        listEl.scrollTop + listEl.clientHeight >= listEl.scrollHeight - 1;
      wrapper.classList.toggle("has-scroll", isOverflowing && !isAtBottom);
    };

    requestAnimationFrame(() => {
      updateFadeVisibility();

      if (playlists.length > prevLengthRef.current) {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }

      prevLengthRef.current = playlists.length;
    });

    listEl.addEventListener("scroll", updateFadeVisibility);
    return () => listEl.removeEventListener("scroll", updateFadeVisibility);
  }, [playlists.length]);

  return (
    <>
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
          <div className="scroll-wrapper">
            <ul ref={listRef}>
              {playlists.map((playlist) => (
                <li
                  key={playlist.id}
                  className={playlist.id === activePlaylistId ? "active" : ""}
                >
                  <div
                    className="playlist-entry"
                    onClick={() => handlePlaylistClick(playlist.id)}
                  >
                    <p>
                      {new Date(playlist.createdAt).toLocaleDateString(
                        "pt-BR",
                        {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                        }
                      )}
                    </p>
                    <button
                      className="delete-btn"
                      title="Delete playlist"
                      onClick={(e) => handleDeleteClick(e, playlist.id)}
                    >
                      <img src="src/assets/trash.svg" alt="" />
                    </button>
                  </div>
                </li>
              ))}
              <div ref={bottomRef} />
            </ul>
            <div className="fade-footer" />
          </div>
        </div>
      </motion.aside>

      {showConfirmModal && (
        <ConfirmationModal
          message="Tem certeza que deseja deletar esta playlist?"
          onCancel={cancelDeletion}
          onConfirm={confirmDeletion}
        />
      )}
    </>
  );
};

export default Sidebar;
