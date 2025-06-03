import React, { useState } from "react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { handleLogin, useHandleLoginWithGoogle } from "../../business/authBusiness";
import { useSession } from "../../hooks/useSession";
import { useNavigation } from "../../hooks/useNavigation";

function Login() {
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const loginWithGoogle = useHandleLoginWithGoogle();

  const { navigateToHome } = useNavigation();
  const { startAuthenticatedSession } = useSession();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Tentando fazer login com:\n* " + email + "\n* " + password);
      if (!email || !password) {
        throw new Error("Email e senha são obrigatórios");
      }
      const response = await handleLogin(email, password, navigateToHome, startAuthenticatedSession);
      console.log(response);
    } catch (err) {
      setError(err.message || "Erro ao fazer login");
    }
  };

  return (
    <>
      <h1>Legal que veio curtir com a gente novamente</h1>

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
          Ainda não possui uma conta? <a href="/create-account">Cadastre-se</a>
        </p>

        <div className="other-line">
          <div className="line"></div>
          <p>ou</p>
          <div className="line"></div>
        </div>

        <Button isPrimary={false} onClick={() => loginWithGoogle()}>Continuar com <img src="src/assets/google.svg" alt="Google"/></Button>
      </div>
    </>
  );
}

export default Login;
