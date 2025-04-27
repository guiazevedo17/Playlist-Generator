import React from 'react';
import Input from '../../components/Input';
import Button from '../../components/Button';

function Login() {
  return (
    <>
      <h1>Login</h1>
      <p>Entre com seu email e senha ou use sua conta Google.</p>

      <Input placeholder="Email" type="email" />
      <Input placeholder="Senha" type="password" />
      <Button>Entrar</Button>
    </>
  );
}

export default Login;
