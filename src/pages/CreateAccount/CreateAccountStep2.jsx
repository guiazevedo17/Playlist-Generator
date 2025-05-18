import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { handleRegister } from "../../business/authBusiness";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";

export default function CreateAccountStep2() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { email, password } = state || {};
  const [name, setName] = useState("");
  const [birth, setBirth] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!name || !birth) throw new Error("Preencha todos os campos");
      await handleRegister(email, password, name, birth);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <h1>Fale sobre você</h1>

      <form onSubmit={handleSubmit}>
        <Input
          type="text"
          placeholder="Nome completo"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="form-input"
        />
        <Input
          type="date"
          placeholder="Data de nascimento"
          value={birth}
          onChange={(e) => setBirth(e.target.value)}
          className="form-input"
        />

        {error && <p style={{ color: "red", marginTop: 8 }}>{error}</p>}

        <div className="terms-text">
          <p>
            Ao clicar em “Continuar”, você aceita nossos
          </p>
          <p>
            <a> Termos</a> e declara ter lido nossa <a>Política de</a>
          </p>
          <p>
            <a>Privacidade</a>.
          </p>
        </div>

        <Button type="submit" className="form-button">
          Continuar
        </Button>
      </form>
    </>
  );
}
