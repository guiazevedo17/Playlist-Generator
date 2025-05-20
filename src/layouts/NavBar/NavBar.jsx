import React from 'react';
import './NavBar.css';
import Button from '../../components/Button';
import { useNavigation } from '../../hooks/useNavigation';
import { useSession } from '../../hooks/useSession';

const NavBar = () => {
  const { navigateToLogin, navigateToCreateAccount } = useNavigation();
  // const { isAuthenticated, userData, logout } = useSession();
  const { isAuthenticated, userData } = useSession();

  const DEFAULT_AVATAR = `https://ui-avatars.com/api/?name=${encodeURIComponent(userData?.name || 'User')}&background=random`;

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <img src="src/assets/vinyl.svg" alt="Logo do Projeto" className="logo-img" />
          <span className="project-name">Juke</span>
        </div>

        {isAuthenticated && userData ? (
          <div className="navbar-user">
            <img
              src={userData.picture || DEFAULT_AVATAR}
              alt={userData.name || 'Usuário'}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="user-avatar"
            />
            {/* <Button onClick={logout}/> */}
          </div>
        ) : (
          <div className="navbar-buttons">
            <Button onClick={navigateToLogin} isPrimary={true}>Entrar</Button>
            <Button onClick={navigateToCreateAccount} isPrimary={false}>Cadastrar</Button>
          </div>
        )}
      </div>
    </header>
  );
};

export default NavBar;
