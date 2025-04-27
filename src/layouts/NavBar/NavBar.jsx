import React from 'react';
import './NavBar.css';
import Button from '../../components/Button';
import { useNavigation } from '../../hooks/useNavigation';

const NavBar = () => {
  const { navigateToLogin, navigateToCreateAccount } = useNavigation();

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <img src="src/assets/vinyl.svg" alt="Logo do Projeto" className="logo-img" />
          <span className="project-name">Nome do Projeto</span>
        </div>
        <div className="navbar-buttons">
          <Button onClick={navigateToLogin} isPrimary={true}>Entrar</Button>
          <Button onClick={navigateToCreateAccount} isPrimary={false}>Cadastrar</Button>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
