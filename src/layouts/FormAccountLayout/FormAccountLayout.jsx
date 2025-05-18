import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import "../../styles/base/colors.css";
import "../../styles/form-pages.css";
import PlayGen from "../../assets/PlayGen.svg";

const FormAccountLayout = () => {
  const navigate = useNavigate();

  return (
    <>
      <header className="form-header">
        <img
          src={PlayGen}
          alt="PlayGen Logo"
          className="logo"
          onClick={() => navigate("/")}
        />
      </header>
      <div className="form-container">
        <Outlet />
      </div>
    </>
  );
};

export default FormAccountLayout;
