import React from "react";
import { Outlet } from "react-router-dom";
import "./FormAccountLayout.css";
import { useNavigate } from "react-router-dom";

const FormAccountLayout = () => {
  const navigate = useNavigate();

  return (
    <div className="form-account-layout">
      <header className="form-account-header" onClick={() => navigate("/")}>
        <img
          src="src/assets/vinyl.svg"
          alt="Logo do Projeto"
          className="logo-img"
        />
        <span className="project-name">Nome do Projeto</span>
      </header>

      <main className="form-account-content">
        <Outlet />
      </main>
    </div>
  );
};

export default FormAccountLayout;
