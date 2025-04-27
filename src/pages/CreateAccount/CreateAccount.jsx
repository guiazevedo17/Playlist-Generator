import React, { useState } from "react";
import { handleRegister } from "../../business/authBusiness";  // Função de lógica de negócio
import Input from "../../components/Input";  // Seu componente de input
import Button from "../../components/Button";  // Seu componente de botão

function CreateAccount() {
  // Estado para armazenar os valores dos inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Chama a função de lógica de negócio para o registro
      const response = await handleRegister(email, password);
      console.log(response);  // Aqui você pode redirecionar ou mostrar um feedback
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
        
        {error && <p style={{ color: "red" }}>{error}</p>}  {/* Exibe o erro caso aconteça */}

        <Button type="submit">Criar Conta</Button>
      </form>
    </div>
  );
}

export default CreateAccount;
