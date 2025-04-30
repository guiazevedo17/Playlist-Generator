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
      console.log("Tentando criar conta com:\n* " + email +"\n* "+ password);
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
    <div>
      <h1>Create Account</h1>
      <p>Crie sua conta para salvar playlists personalizadas.</p>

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
        <Button type="submit">Criar Conta</Button>
      </form>
    </div>
  );
}

export default CreateAccount;
