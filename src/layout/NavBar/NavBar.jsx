import React from 'react';
import './NavBar.css';
import Button from '../../components/Button/Button';

const NavBar = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <img src="/path/to/logo.png" alt="Logo do Projeto" className="logo-img" />
          <span className="project-name">Nome do Projeto</span>
        </div>
        <div className="navbar-buttons">
          <Button primary={true} text="Entrar" />
          <Button primary={false} text="Cadastrar" />
        </div>
      </div>
    </header>
  );
};

export default NavBar;
