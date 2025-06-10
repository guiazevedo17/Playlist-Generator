import { useEffect, useState } from "react";
import { SessionContext } from "./SessionContext";
import { logout as apiLogout } from "../services/authService";

export const SessionProvider = ({ children }) => {
  const [sessionType, setSessionType] = useState(null);
  const [userData, setUserData] = useState(null);
  const [spotifyToken, setSpotifyToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initSession = () => {
      const storedAuth = localStorage.getItem("authUser");
      const guestSession = sessionStorage.getItem("guestSession");

      if (storedAuth) {
        setSessionType("authenticated");
        setUserData(JSON.parse(storedAuth).user);
      } else if (guestSession) {
        setSessionType("guest");
      }

      const urlParams = new URLSearchParams(window.location.search);
      const tokenFromUrl = urlParams.get("spotify_token");
      if (tokenFromUrl) {
        localStorage.setItem("spotify_token", tokenFromUrl);
        setSpotifyToken(tokenFromUrl);

        urlParams.delete("spotify_token");
        const newUrl =
          window.location.pathname +
          (urlParams.toString() ? `?${urlParams.toString()}` : "");
        window.history.replaceState({}, document.title, newUrl);
      } else {
        const storedToken = localStorage.getItem("spotify_token");
        if (storedToken) setSpotifyToken(storedToken);
      }

      setLoading(false);
    };

    initSession();
  }, []);

  const startGuestSession = () => {
    sessionStorage.setItem("guestSession", "true");
    setSessionType("guest");
  };

  const startAuthenticatedSession = (userInfo) => {
    sessionStorage.removeItem("guestSession");
    sessionStorage.removeItem("guestPlaylists");

    localStorage.setItem("hasLoggedInOnce", "false");

    localStorage.setItem("authUser", JSON.stringify(userInfo));
    setSessionType("authenticated");
    setUserData(userInfo.user);
  };

  const logoutUser = async () => {
    await apiLogout();

    localStorage.removeItem("authUser");
    localStorage.removeItem("userHistory");
    localStorage.removeItem("spotify_token");
    localStorage.removeItem("hasLoggedInOnce");
    localStorage.removeItem("sidebarState");
    localStorage.removeItem("activePlaylistId");

    setSessionType(null);
    setUserData(null);
    setSpotifyToken(null);
  };

  return (
    <SessionContext.Provider
      value={{
        sessionType,
        isAuthenticated: sessionType === "authenticated",
        isGuest: sessionType === "guest",
        userData,
        startGuestSession,
        startAuthenticatedSession,
        logout: logoutUser,
        spotifyToken,
        loading,
      }}
    >
      {!loading && children}
    </SessionContext.Provider>
  );
};
