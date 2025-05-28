import { useState, useEffect } from "react";
import { PlaylistContext } from "./PlaylistContext";
import { useSession } from "../hooks/useSession";
import { v4 as uuidv4 } from "uuid";
import { mockPlaylists } from "../data/mockPlaylists";

export const PlaylistProvider = ({ children }) => {
  const { isAuthenticated, isGuest } = useSession();

  const [playlists, setPlaylists] = useState([]);
  const [activePlaylistId, setActivePlaylistId] = useState(null);

  useEffect(() => {
    if (isGuest) {
      const stored = sessionStorage.getItem("guestPlaylists");
      if (stored) {
        const parsed = JSON.parse(stored);
        setPlaylists(parsed);
        setActivePlaylistId(parsed.length > 0 ? parsed[0].id : null);
      } else {
        const first = createEmptyPlaylist();
        sessionStorage.setItem("guestPlaylists", JSON.stringify([first]));
        setPlaylists([first]);
        setActivePlaylistId(first.id);
      }
    }

    if (isAuthenticated) {
      // Para autenticados, pode carregar playlists do backend ou iniciar vazio
      // Por hora, cria um vazio
      // const first = createEmptyPlaylist();
      setPlaylists(mockPlaylists);
      setActivePlaylistId(mockPlaylists.length > 0 ? mockPlaylists[0].id : null);
    }
  }, [isGuest, isAuthenticated]);

  const createEmptyPlaylist = () => ({
    id: uuidv4(),
    createdAt: Date.now(),
    messages: [],
  });

  const startNewPlaylist = () => {
    const newPlaylist = createEmptyPlaylist();

    if (isGuest) { // Reset Playlist
      const updatedPlaylists = [newPlaylist];
      setPlaylists(updatedPlaylists);
      setActivePlaylistId(newPlaylist.id);
      sessionStorage.setItem("guestPlaylists", JSON.stringify(updatedPlaylists));
    } else { // Add new playlist for authenticated users
      const updatedPlaylists = [newPlaylist, ...playlists];
      setPlaylists(updatedPlaylists);
      setActivePlaylistId(newPlaylist.id);
      // sync backend?
    }
  };

  const addMessageToActivePlaylist = (message) => {
    setPlaylists((prev) => {
      const updated = prev.map((pl) =>
        pl.id === activePlaylistId
          ? { ...pl, messages: [...pl.messages, message] }
          : pl
      );

      if (isGuest) {
        sessionStorage.setItem("guestPlaylists", JSON.stringify(updated));
      }

      return updated;
    });
  };

  const selectPlaylistById = (id) => {
    setActivePlaylistId(id);
  };

  const activePlaylist = playlists.find((pl) => pl.id === activePlaylistId) || null;

  return (
    <PlaylistContext.Provider
      value={{
        playlists,
        currentPlaylist: activePlaylist,
        activePlaylistId,
        startNewPlaylist,
        addMessageToPlaylist: addMessageToActivePlaylist,
        selectPlaylistById,
      }}
    >
      {children}
    </PlaylistContext.Provider>
  );
};