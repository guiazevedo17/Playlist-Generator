import { useEffect, useState } from "react";
import { SessionContext } from "./SessionContext";
import { logout } from "../services/authService"

export const SessionProvider = ({ children }) => {
  const [sessionType, setSessionType] = useState(null);
  const [userData, setUserData] = useState(null);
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
    localStorage.setItem("authUser", JSON.stringify(userInfo));
    setSessionType("authenticated");
    setUserData(userInfo.user);
  };

  const logoutUser = async () => {
    await logout();
    localStorage.removeItem("authUser");
    localStorage.removeItem("userHistory");
    setSessionType(null);
    setUserData(null);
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
        loading,
      }}
    >
      {!loading && children}
    </SessionContext.Provider>
  );
};
