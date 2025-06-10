import { useState, useEffect } from "react";
import { PlaylistContext } from "./PlaylistContext";
import { useSession } from "../hooks/useSession";
import { v4 as uuidv4 } from "uuid";
import { getChatsHistory, deleteChat } from "../services/aiService";

export const PlaylistProvider = ({ children }) => {
  const { isAuthenticated, isGuest } = useSession();

  const [playlists, setPlaylists] = useState([]);
  const [activePlaylistId, setActivePlaylistId] = useState(null);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const [shouldOpenSidebar, setShouldOpenSidebar] = useState(false);

  useEffect(() => {
    if (!isGuest && !isAuthenticated) {
      clearPlaylists();
      return;
    }

    if (isGuest) {
      const stored = sessionStorage.getItem("guestPlaylists");
      if (stored) {
        const parsed = JSON.parse(stored);

        setPlaylists(parsed);
        setActivePlaylistId(parsed.length > 0 ? parsed[0].id : null);
        setShouldOpenSidebar(false);
      } else {
        const first = createEmptyPlaylist();
        sessionStorage.setItem("guestPlaylists", JSON.stringify([first]));

        setPlaylists([first]);
        setActivePlaylistId(first.id);
        setShouldOpenSidebar(false);
      }
      return;
    }

    if (isAuthenticated) {
      const load = async () => {
        try {
          const cached = localStorage.getItem("userHistory");
          const storedActive = localStorage.getItem("activePlaylistId");
          const firstLoginFlag = localStorage.getItem("hasLoggedInOnce");

          if (cached) {
            const parsed = JSON.parse(cached);
            const ordered = sortPlaylistsByDateDesc(parsed);
            setPlaylists(ordered);

            const isValid = ordered.find((pl) => pl.id === storedActive);
            setActivePlaylistId(isValid ? storedActive : null);

            setHistoryLoaded(true);

            if (firstLoginFlag === "false" && ordered.length > 0) {
              setShouldOpenSidebar(true);
            }
          }

          const userPlaylists = await getChatsHistory();
          const formatted = userPlaylists.map((pl) => ({
            id: pl.chat_id,
            createdAt: pl.created_at,
            messages: formatMessages(pl.messages),
          }));
          const orderedBackend = sortPlaylistsByDateDesc(formatted);
          setPlaylists(orderedBackend);

          const isValidBackend = orderedBackend.find(
            (pl) => pl.id === storedActive
          );
          setActivePlaylistId(isValidBackend ? storedActive : null);

          localStorage.setItem("userHistory", JSON.stringify(formatted));
          setHistoryLoaded(true);

          if (firstLoginFlag === "false" && orderedBackend.length > 0) {
            setShouldOpenSidebar(true);
          }

          localStorage.setItem("hasLoggedInOnce", "true");
        } catch (error) {
          console.error("Erro ao carregar histórico do backend:", error);
        }
      };
      load();
    }
  }, [isGuest, isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated && !isGuest) {
      clearPlaylists();
    }
  }, [isAuthenticated, isGuest]);

  const sortPlaylistsByDateDesc = (list) => {
    return [...list].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  };

  const formatMessages = (messages) => {
    if (!Array.isArray(messages)) return [];
    return messages.flatMap((msgPair) => [
      ...(msgPair.user ? [{ role: "user", content: msgPair.user }] : []),
      ...(msgPair.AI ? [{ role: "assistant", content: msgPair.AI }] : []),
    ]);
  };

  const updateActivePlaylistId = (newId) => {
    setActivePlaylistId(newId);
    localStorage.setItem("activePlaylistId", newId);
  };

  const createEmptyPlaylist = () => ({
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    messages: [],
  });

  const startNewPlaylist = () => {
    if (isGuest) {
      const first = createEmptyPlaylist();
      setPlaylists([first]);
      setActivePlaylistId(first.id);
      sessionStorage.setItem("guestPlaylists", JSON.stringify([first]));
      setShouldOpenSidebar(false);
      return;
    }

    setActivePlaylistId(null);
    localStorage.removeItem("activePlaylistId");
  };

  const addMessageToPlaylist = (message, chatId = activePlaylistId) => {
    setPlaylists((prev) => {
      const idx = prev.findIndex((p) => p.id === chatId);
      if (idx === -1 && chatId) {
        const newPlaylist = {
          id: chatId,
          messages: [message],
          createdAt: new Date().toISOString(),
        };
        const updated = sortPlaylistsByDateDesc([newPlaylist, ...prev]);
        persistPlaylists(updated);
        setActivePlaylistId(chatId);
        localStorage.setItem("activePlaylistId", chatId);
        return updated;
      }
      if (idx !== -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          messages: [...updated[idx].messages, message],
        };
        persistPlaylists(updated);
        return updated;
      }
      return prev;
    });
  };

  const removePlaylist = async (chatId) => {
    try {
      await deleteChat(chatId);
      setPlaylists((prev) => {
        const updated = prev.filter((pl) => pl.id !== chatId);
        persistPlaylists(updated);
        return updated;
      });
      if (chatId === activePlaylistId) {
        const next = playlists.find((pl) => pl.id !== chatId);
        setActivePlaylistId(next?.id || null);
        localStorage.setItem("activePlaylistId", next?.id || "");
      }
    } catch (err) {
      console.error("Failed to delete playlist:", err);
    }
  };

  const selectPlaylistById = (id) => {
    setActivePlaylistId(id);
    localStorage.setItem("activePlaylistId", id);
  };

  const persistPlaylists = (updated) => {
    if (isGuest) {
      sessionStorage.setItem("guestPlaylists", JSON.stringify(updated));
    } else if (isAuthenticated) {
      localStorage.setItem("userHistory", JSON.stringify(updated));
    }
  };

  const clearPlaylists = () => {
    setPlaylists([]);
    setActivePlaylistId(null);
    setShouldOpenSidebar(null);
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
        addMessageToPlaylist,
        removePlaylist,
        selectPlaylistById,
        clearPlaylists,
        historyLoaded,
        shouldOpenSidebar,
      }}
    >
      {children}
    </PlaylistContext.Provider>
  );
};
