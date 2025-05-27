import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "../hooks/useSession";
import { v4 as uuidv4 } from "uuid";
import { useNavigation } from "../hooks/useNavigation";
const PlaylistContext = createContext();

export const PlaylistProvider = ({ children }) => {
  const { isAuthenticated, isGuest } = useSession();
  const [currentPlaylist, setCurrentPlaylist] = useState(null);
  const { navigateToHome } = useNavigation();

  // Inicializa a playlist com base na sessão
  useEffect(() => {
    if (isGuest) {
      const stored = sessionStorage.getItem("guestPlaylist");
      if (stored) {
        setCurrentPlaylist(JSON.parse(stored));
      } else {
        createGuestPlaylist();
      }
    }

    if (isAuthenticated) {
      // Aqui pode-se carregar uma playlist inicial do backend, se desejado
      setCurrentPlaylist(createEmptyPlaylist());
    }
  }, [isAuthenticated, isGuest]);

  // Função para criar uma nova playlist
  const startNewPlaylist = () => {
    const newPlaylist = createEmptyPlaylist();

    if (isGuest) {
      sessionStorage.setItem("guestPlaylist", JSON.stringify(newPlaylist));
    }

    setCurrentPlaylist(newPlaylist);
    navigateToHome();
  };

  const createGuestPlaylist = () => {
    const guestPlaylist = createEmptyPlaylist("guest");
    sessionStorage.setItem("guestPlaylist", JSON.stringify(guestPlaylist));
    setCurrentPlaylist(guestPlaylist);
  };

  const createEmptyPlaylist = (id = uuidv4()) => ({
    id,
    createdAt: Date.now(),
    messages: [],
  });

  const addMessageToPlaylist = (message) => {
    setCurrentPlaylist((prev) => {
      const updated = {
        ...prev,
        messages: [...prev.messages, message],
      };

      if (isGuest) {
        sessionStorage.setItem("guestPlaylist", JSON.stringify(updated));
      }

      return updated;
    });
  };

  return (
    <PlaylistContext.Provider
      value={{
        currentPlaylist,
        startNewPlaylist,
        addMessageToPlaylist,
      }}
    >
      {children}
    </PlaylistContext.Provider>
  );
};

// Hook de uso
export const usePlaylist = () => useContext(PlaylistContext);
