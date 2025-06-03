import { useState, useEffect } from "react";
import { PlaylistContext } from "./PlaylistContext";
import { useSession } from "../hooks/useSession";
import { v4 as uuidv4 } from "uuid";
import { getChatsHistory } from "../services/aiService";

export const PlaylistProvider = ({ children }) => {
  const { isAuthenticated, isGuest } = useSession();

  const [playlists, setPlaylists] = useState([]);
  const [activePlaylistId, setActivePlaylistId] = useState(null);

  useEffect(() => {
    const fetchPlaylists = async () => {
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
        try {
          const userPlaylists = await getChatsHistory();
          console.log("Histórico de playlists do usuário:", userPlaylists);

          const formatted = userPlaylists.map((pl) => ({
            id: pl.chat_id,
            createdAt: pl.created_at,
            messages: formatMessages(pl.messages),
          }));
          setPlaylists(formatted);
          setActivePlaylistId(formatted.length > 0 ? formatted[0].id : null);
        } catch (error) {
          console.error("Erro ao carregar histórico do backend:", error);
        }
      }
    };

    fetchPlaylists();
  }, [isGuest, isAuthenticated]);

  const formatMessages = (messages) => {
    if (!Array.isArray(messages)) return [];
    const formatted = [];
    messages.forEach((msgPair) => {
      if (msgPair.user && typeof msgPair.user === "string") {
        formatted.push({ role: "user", content: msgPair.user });
      }
      if (msgPair.AI && typeof msgPair.AI === "string") {
        formatted.push({ role: "assistant", content: msgPair.AI });
      }
    });
    return formatted;
  };

  const updateActivePlaylistId = (newId) => {
    setPlaylists((prev) => {
      return prev.map((pl) =>
        pl.id === activePlaylistId ? { ...pl, id: newId } : pl
      );
    });

    setActivePlaylistId(newId);
  };

  const createEmptyPlaylist = () => ({
    id: uuidv4(),
    createdAt: Date.now(),
    messages: [],
  });

  const startNewPlaylist = () => {
    const newPlaylist = createEmptyPlaylist();

    if (isGuest) {
      const updatedPlaylists = [newPlaylist];
      setPlaylists(updatedPlaylists);
      setActivePlaylistId(newPlaylist.id);
      sessionStorage.setItem(
        "guestPlaylists",
        JSON.stringify(updatedPlaylists)
      );
    } else {
      const updatedPlaylists = [newPlaylist, ...playlists];
      setPlaylists(updatedPlaylists);
      setActivePlaylistId(newPlaylist.id);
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

  const activePlaylist =
    playlists.find((pl) => pl.id === activePlaylistId) || null;

  return (
    <PlaylistContext.Provider
      value={{
        playlists,
        currentPlaylist: activePlaylist,
        activePlaylistId,
        setChatIdCallback: updateActivePlaylistId,
        startNewPlaylist,
        addMessageToPlaylist: addMessageToActivePlaylist,
        selectPlaylistById,
      }}
    >
      {children}
    </PlaylistContext.Provider>
  );
};