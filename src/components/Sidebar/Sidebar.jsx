// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { usePlaylist } from "../../hooks/usePlaylist";
import { useEffect, useRef } from "react";
import "./Sidebar.css";

const sidebarVariants = {
  open: { x: 0, transition: { type: "tween", duration: 0.3 } },
  closed: { x: "-100%", transition: { type: "tween", duration: 0.3 } },
};

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { playlists, selectPlaylistById, removePlaylist, activePlaylistId } =
    usePlaylist();

  const listRef = useRef(null);
  const bottomRef = useRef(null);
  const prevLengthRef = useRef(playlists.length); // armazenar o tamanho anterior

  const handlePlaylistClick = (id) => {
    selectPlaylistById(id);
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

      // Só faz scroll animado se a lista tiver crescido
      if (playlists.length > prevLengthRef.current) {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }

      // Atualiza o tamanho anterior após a verificação
      prevLengthRef.current = playlists.length;
    });

    listEl.addEventListener("scroll", updateFadeVisibility);
    return () => listEl.removeEventListener("scroll", updateFadeVisibility);
  }, [playlists.length]);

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
                    {new Date(playlist.createdAt).toLocaleDateString("pt-BR", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })}
                  </p>
                  <button
                    className="delete-btn"
                    title="Delete playlist"
                    onClick={(e) => {
                      e.stopPropagation();
                      const confirmed = window.confirm(
                        "Are you sure you want to delete this playlist?"
                      );
                      if (confirmed) removePlaylist(playlist.id);
                    }}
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
  );
};

export default Sidebar;
