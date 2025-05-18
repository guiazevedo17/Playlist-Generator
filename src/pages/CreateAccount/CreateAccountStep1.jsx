import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";
import GoogleIcon from "../../assets/google.svg";

export default function CreateAccountStep1() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleContinue = (e) => {
    e.preventDefault();
    if (!email || !password) {
      return alert("Preencha email e senha para continuar");
    }
    navigate("/create-account/step-2", { state: { email, password } });
  };

  return (
    <>
      <h1>Criar Conta</h1>

      <form onSubmit={handleContinue}>
        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="form-input"
        />
        <Input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="form-input"
        />

        <Button type="submit" className="form-button">
          Continuar
        </Button>
      </form>

      <div className="form-footer">
        Já tem uma conta?
        <Link to="/login">Entrar</Link>
      </div>

      <div className="separator">
        <hr /><span>ou</span><hr />
      </div>

      <button className="google-button">
        Continuar com
        <img src={GoogleIcon} alt="Google" />
      </button>
    </>
  );
}
