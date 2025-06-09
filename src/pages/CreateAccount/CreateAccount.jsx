import React, { useState } from "react";
import Input from "../../components/Input"; 
import Button from "../../components/Button"; 
import { handleRegister, useHandleLoginWithGoogle } from "../../business/authBusiness"; 
import { useNavigation } from "../../hooks/useNavigation";

function CreateAccount() {
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const loginWithGoogle = useHandleLoginWithGoogle();
  const { navigateToLogin } = useNavigation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Tentando criar conta com:\n* " + email + "\n* " + password);
      if (!email || !password) {
        throw new Error("Email e senha são obrigatórios");
      }
      const userData = {
        name,
        birthDate,
        email,
        password
      }

      const response = await handleRegister(userData, navigateToLogin);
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
            type="text"
            placeholder="Nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            type="date"
            placeholder="Data de Nascimento"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
          />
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
          <Button type="submit">Cadastrar</Button>
        </form>

        <p>
          Já possui uma conta? <a href="/login">Entrar</a>
        </p>

        <div className="other-line">
          <div className="line"></div>
          <p>ou</p>
          <div className="line"></div>
        </div>

        <Button isPrimary={false} onClick={() => loginWithGoogle()}>
          Continuar com <img src="src/assets/google.svg" alt="Google" />
        </Button>
      </div>
    </>
  );
}

export default CreateAccount;
