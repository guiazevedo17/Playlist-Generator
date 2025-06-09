import "./NavBar.css";
import { useState, useRef, useEffect } from "react";
import Button from "../../components/Button";
import UserMenuDropdown from "../../components/UserMenuDropdown";
import ConfirmationModal from "../../components/ConfirmationModal";
import { useNavigation } from "../../hooks/useNavigation";
import { useSession } from "../../hooks/useSession";
import { AnimatePresence } from "framer-motion";
import NewPlaylistButton from "../../components/NewPlaylistButton/NewPlaylistButton";
import { usePlaylist } from "../../hooks/usePlaylist";
import Sidebar from "../../components/Sidebar";

const NavBar = ({ toggleSidebar }) => {
  const { navigateToLogin, navigateToCreateAccount } = useNavigation();
  const { isGuest, isAuthenticated, userData, logout } = useSession();
  const { startNewPlaylist, playlists } = usePlaylist();

  const DEFAULT_AVATAR = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    userData?.name || "User"
  )}&background=random`;

  const [showDropdown, setShowDropdown] = useState(false);

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showGuestConfirmModal, setShowGuestConfirmModal] = useState(false);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const avatarRef = useRef(null);

  const handleClickOutside = (event) => {
    if (avatarRef.current && !avatarRef.current.contains(event.target)) {
      setShowDropdown(false);
    }
  };

  const handleNewPlaylistClick = () => {
    if (isAuthenticated) {
      startNewPlaylist();
    } else if (isGuest) {
      const hasMessages = playlists[0]?.messages?.length > 0;

      if(hasMessages){
        setShowGuestConfirmModal(true);
      } else {
        return
      }
    }
  };

  useEffect(() => {
    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showDropdown]);

  return (
    <>
      <header className="navbar">
        <div className="navbar-container">
          <div className="logo">
            {isAuthenticated && playlists.length > 0 && (
              <button className="sidebar-toggle-button" onClick={toggleSidebar}>
                <img src="src/assets/sidebar.svg" alt="Sidebar" />
              </button>
            )}
            <NewPlaylistButton onClick={handleNewPlaylistClick} />
            <img
              src="src/assets/vinyl.svg"
              alt="Logo do Projeto"
              className="logo-img"
            />
            <span className="project-name">Juke</span>
          </div>

          {isAuthenticated && userData ? (
            <div className="navbar-user" ref={avatarRef}>
              <img
                src={userData.picture || DEFAULT_AVATAR}
                alt={userData.name || "Usuário"}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="user-avatar"
                onClick={() => setShowDropdown((prev) => !prev)}
              />
              <AnimatePresence>
                {showDropdown && (
                  <UserMenuDropdown
                    onLogoutClick={() => {
                      setShowDropdown(false);
                      setShowLogoutModal(true);
                    }}
                  />
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="navbar-buttons">
              <Button onClick={navigateToLogin} isPrimary={true}>
                Entrar
              </Button>
              <Button onClick={navigateToCreateAccount} isPrimary={false}>
                Cadastrar
              </Button>
            </div>
          )}
        </div>
      </header>

      <AnimatePresence>
        {isSidebarOpen && (
          <Sidebar key="sidebar" onClose={() => setIsSidebarOpen(false)} />
        )}
      </AnimatePresence>

      {showLogoutModal && (
        <ConfirmationModal
          message="Tem certeza que deseja sair?"
          onCancel={() => setShowLogoutModal(false)}
          onConfirm={() => {
            logout();
            setShowLogoutModal(false);
          }}
        />
      )}

      {showGuestConfirmModal && (
        <ConfirmationModal
          message="Iniciar uma nova playlist irá apagar seu progresso atual. Deseja continuar?"
          onCancel={() => setShowGuestConfirmModal(false)}
          onConfirm={() => {
            startNewPlaylist();
            setShowGuestConfirmModal(false);
          }}
        />
      )}
    </>
  );
};

export default NavBar;
