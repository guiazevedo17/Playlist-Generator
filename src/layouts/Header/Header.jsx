import React from 'react';
import NavBar from '../NavBar';
import './Header.css';

const Header = ({toggleSidebar}) => {
  return (
    <header className="header">
      <NavBar toggleSidebar={toggleSidebar} />
    </header>
  );
};

export default Header;
