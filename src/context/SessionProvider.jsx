import { useEffect, useState } from 'react';
import { SessionContext } from './SessionContext';

export const SessionProvider = ({ children }) => {
  const [sessionType, setSessionType] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedAuth = localStorage.getItem('authUser');
    if (storedAuth) {
      setSessionType('authenticated');
      setUserData(JSON.parse(storedAuth));
      return;
    }

    const guestSession = sessionStorage.getItem('guestSession');
    if (guestSession) {
      setSessionType('guest');
    }

    setLoading(false);
  }, []);

  const startGuestSession = () => {
    sessionStorage.setItem('guestSession', 'true');
    setSessionType('guest');
  };

  const startAuthenticatedSession = (userInfo) => {
    localStorage.setItem('authUser', JSON.stringify(userInfo));
    setSessionType('authenticated');
    setUserData(userInfo);
  };

  const logout = () => {
    localStorage.removeItem('authUser');
    sessionStorage.removeItem('guestSession');
    setSessionType(null);
    setUserData(null);
  };

  return (
    <SessionContext.Provider
      value={{
        sessionType,
        isAuthenticated: sessionType === 'authenticated',
        isGuest: sessionType === 'guest',
        userData,
        startGuestSession,
        startAuthenticatedSession,
        logout,
        loading
      }}
    >
      {!loading && children}
    </SessionContext.Provider>
  );
};
