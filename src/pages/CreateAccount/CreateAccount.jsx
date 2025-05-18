import React, { useState } from "react";
import { handleRegister } from "../../business/authBusiness"; // Função de lógica de negócio
import Input from "../../components/Input"; // Seu componente de input
import Button from "../../components/Button"; // Seu componente de botão

function CreateAccount() {
  // Estado para armazenar os valores dos inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Tentando criar conta com:\n* " + email + "\n* " + password);
      if (!email || !password) {
        throw new Error("Email e senha são obrigatórios");
      }

      const response = await handleRegister(email, password);
      console.log(response);
    } catch (err) {
      setError(err.message || "Erro ao criar conta");
    }
  };

  return (
    <>
      <h1>Criar Conta</h1>

      <div>
        <form onSubmit={handleSubmit}>
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p style={{ color: "red", width: "100%" }}>{error}</p>}{" "}
          <Button type="submit">Entrar</Button>
        </form>

        <p>
          Já possui uma conta? <a href="/login">Entrar</a>
        </p>

        <div className="other-line">
          <div className="line"></div>
          <p>ou</p>
          <div className="line"></div>
        </div>

        <Button isPrimary={false}>
          Continuar com <img src="src/assets/google.svg" alt="Google" />
        </Button>
      </div>
    </>
  );
}

export default CreateAccount;
