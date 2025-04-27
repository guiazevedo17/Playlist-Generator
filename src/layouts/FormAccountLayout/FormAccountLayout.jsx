import React from 'react';
import { Outlet } from 'react-router-dom';
import './FormAccountLayout.css';

const FormAccountLayout = () => {
  return (
    <div className="form-account-layout">
      <header className="form-account-header">
        <img src="/logo.png" alt="Logo" className="logo" />
      </header>

      <main className="form-account-content">
        <Outlet />
      </main>
    </div>
  );
};

export default FormAccountLayout;
