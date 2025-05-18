import React from "react";
import { Link } from "react-router-dom";
import GoogleIcon from "../../assets/google.svg";

export default function Login() {
  return (
    <>
      <h1>Legal que veio curtir com a gente novamente</h1>

      <input type="email" placeholder="Email" className="form-input" />
      <input type="password" placeholder="Senha" className="form-input" />

      <button className="form-button">Entrar</button>

      <div className="form-footer">
        Ainda não possui uma conta?
        <Link to="/create-account">Cadastre-se</Link>
      </div>

      <div className="separator">
        <hr /><span>ou</span><hr />
      </div>

      <button className="google-button">
        Entrar com
        <img src={GoogleIcon} alt="Google" />
      </button>
    </>
  );
}
