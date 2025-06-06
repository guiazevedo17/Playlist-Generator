import { useState, useEffect } from "react";
import { PlaylistContext } from "./PlaylistContext";
import { useSession } from "../hooks/useSession";
import { v4 as uuidv4 } from "uuid";
import { getChatsHistory, deleteChat } from "../services/aiService";

export const PlaylistProvider = ({ children }) => {
  const { isAuthenticated, isGuest } = useSession();

  const [playlists, setPlaylists] = useState([]);
  const [activePlaylistId, setActivePlaylistId] = useState(null);

  useEffect(() => {
    if (!isGuest && !isAuthenticated) {
      console.log("⚠️ Aguardando definição de sessão...");
      return;
    }

    const fetchPlaylists = async () => {
      if (isGuest) {
        console.log("🟡 Sessão Guest detectada.");
        const stored = sessionStorage.getItem("guestPlaylists");
        console.log("📦 guestPlaylists recuperado do sessionStorage:", stored);

        if (stored) {
          const parsed = JSON.parse(stored);
          setPlaylists(parsed);
          setActivePlaylistId(parsed.length > 0 ? parsed[0].id : null);
          console.log("✅ guestPlaylists carregado:", parsed);
        } else {
          const first = createEmptyPlaylist();
          sessionStorage.setItem("guestPlaylists", JSON.stringify([first]));
          setPlaylists([first]);
          setActivePlaylistId(first.id);
          console.log("🆕 guestPlaylists criado e salvo:", first);
        }
      }

      if (isAuthenticated) {
        console.log("🟢 Sessão autenticada detectada.");

        try {
          const cached = localStorage.getItem("userHistory");
          if (cached) {
            const parsed = JSON.parse(cached);
            const ordered = sortPlaylistsByDateDesc(parsed);
            setPlaylists(ordered);
            setActivePlaylistId(ordered.length > 0 ? ordered[0].id : null);
            console.log("📦 userHistory recuperado do localStorage:", parsed);
          }

          const userPlaylists = await getChatsHistory();
          const formatted = userPlaylists.map((pl) => ({
            id: pl.chat_id,
            createdAt: pl.created_at,
            messages: formatMessages(pl.messages),
          }));
          const ordered = sortPlaylistsByDateDesc(formatted);
          setPlaylists(ordered);
          setActivePlaylistId(ordered.length > 0 ? ordered[0].id : null);

          localStorage.setItem("userHistory", JSON.stringify(formatted));
          console.log("✅ userHistory atualizado via backend:", formatted);
        } catch (error) {
          console.error("❌ Erro ao carregar histórico do backend:", error);
        }
      }
    };

    fetchPlaylists();
  }, [isGuest, isAuthenticated]);

  const sortPlaylistsByDateDesc = (list) => {
    return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  };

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
    console.log("📝 Atualizando activePlaylistId para:", newId);
    setPlaylists((prev) => {
      return prev.map((pl) =>
        pl.id === activePlaylistId ? { ...pl, id: newId } : pl
      );
    });
    setActivePlaylistId(newId);
  };

  const createEmptyPlaylist = () => {
    const empty = {
      id: uuidv4(),
      createdAt: Date.now(),
      messages: [],
    };
    console.log("📀 Playlist vazia criada:", empty);
    return empty;
  };

  const startNewPlaylist = () => {
    console.log("🆕 Iniciando nova playlist (sem chatId ainda)");
    setActivePlaylistId(null);
    if (isGuest) {
      localStorage.removeItem("userHistory");
    }
  };

  const addMessageToPlaylist = (message, chatId = activePlaylistId) => {
    console.log("📨 Adicionando mensagem à playlist:", { chatId, message });

    setPlaylists((prev) => {
      const idx = prev.findIndex((p) => p.id === chatId);

      if (idx === -1 && chatId) {
        console.log("🔧 Playlist inexistente, criando nova.");
        const newPlaylist = {
          id: chatId,
          messages: [message],
          createdAt: new Date().toISOString(),
        };
        const updated = [...prev, newPlaylist];

        if (isGuest) {
          sessionStorage.setItem("guestPlaylists", JSON.stringify(updated));
          console.log("💾 guestPlaylists salvo no sessionStorage:", updated);
        } else if (isAuthenticated) {
          localStorage.setItem("userHistory", JSON.stringify(updated));
          console.log("💾 userHistory salvo no localStorage:", updated);
        }

        // Atualiza também o ID da playlist ativa
        setActivePlaylistId(chatId);

        return updated;
      }

      if (idx !== -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          messages: [...updated[idx].messages, message],
        };

        if (isGuest) {
          sessionStorage.setItem("guestPlaylists", JSON.stringify(updated));
          console.log("💾 guestPlaylists atualizado:", updated);
        } else if (isAuthenticated) {
          localStorage.setItem("userHistory", JSON.stringify(updated));
          console.log("💾 userHistory atualizado:", updated);
        }

        return updated;
      }

      console.warn("⚠️ Nenhuma playlist encontrada e chatId indefinido.");
      return prev;
    });

    if (chatId) {
      setActivePlaylistId(chatId);
    }
  };

  const removePlaylist = async (chatId) => {
    try {
      await deleteChat(chatId);
      setPlaylists((prev) => {
        const updated = prev.filter((pl) => pl.id !== chatId);
        localStorage.setItem("userHistory", JSON.stringify(updated));
        return updated;
      });

      // Ajustar activePlaylistId se a atual foi removida
      if (chatId === activePlaylistId) {
        const next = playlists.find((pl) => pl.id !== chatId);
        setActivePlaylistId(next?.id || null);
      }
    } catch (err) {
      console.error("Failed to delete playlist:", err);
      throw err;
    }
  };

  const selectPlaylistById = (id) => {
    console.log("🎯 Selecionando playlist por ID:", id);
    setActivePlaylistId(id);
  };

  const activePlaylist =
    playlists.find((pl) => pl.id === activePlaylistId) || null;

  const clearPlaylists = () => {
    console.log("🧹 Limpando todas as playlists e estado ativo...");
    setPlaylists([]);
    setActivePlaylistId(null);
    localStorage.removeItem("userHistory");
    sessionStorage.removeItem("guestPlaylists");
  };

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
      }}
    >
      {children}
    </PlaylistContext.Provider>
  );
};
