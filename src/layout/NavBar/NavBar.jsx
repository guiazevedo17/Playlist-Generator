import React from 'react';
import './NavBar.css';
import Button from '../../components/Button';

const NavBar = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <img src="/path/to/logo.png" alt="Logo do Projeto" className="logo-img" />
          <span className="project-name">Nome do Projeto</span>
        </div>
        <div className="navbar-buttons">
          <Button isPrimary={true}>Entrar</Button>
          <Button isPrimary={false}>Cadastrar</Button>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
