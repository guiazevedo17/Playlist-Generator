import React from "react";
import { Outlet } from "react-router-dom";
import "./FormAccountLayout.css";
import { useNavigate } from "react-router-dom";

const FormAccountLayout = () => {
  const navigate = useNavigate();

  return (
    <>
      <header className="form-account-header" onClick={() => navigate("/")}>
        <img
          src="src/assets/dark_vinyl.svg"
          alt="Logo do Projeto"
          className="logo-img"
        />
        <span className="project-name">Juke</span>
      </header>

      <main className="form-account-content">
        <Outlet />
      </main>
    </>
  );
};

export default FormAccountLayout;
