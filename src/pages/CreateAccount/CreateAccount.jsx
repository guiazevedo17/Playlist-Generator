import React from 'react';
import Input from '../../components/Input';
import Button from '../../components/Button';

function CreateAccount() {
  return (
    <>
      <h1>Create Account</h1>
      <p>Crie sua conta para salvar playlists personalizadas.</p>

      <Input placeholder="Email" type="email" />
      <Input placeholder="Senha" type="password" />
      <Button>Criar Conta</Button>
    </>
  );
}

export default CreateAccount;
