import React, { useState } from 'react';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { handleLogin } from '../../business/authBusiness';

function Login() {
  // Estado para armazenar os valores dos inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Chama a função de lógica de negócio para o login
      const response = await handleLogin(email, password);
      console.log(response);  // Aqui você pode redirecionar ou mostrar um feedback
    } catch (err) {
      setError(err.message || "Erro ao fazer login");
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <p>Entre com seu email e senha ou use sua conta Google.</p>
      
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

        <Button type="submit">Entrar</Button>
      </form>
    </div>
  );
}

export default Login;
