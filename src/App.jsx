// src/App.jsx
import React from 'react';
import './App.css';
import Button from './components/Button';
import Input from './components/Input';
import WelcomeCard from './components/WelcomeCard';

function App() {
  return (
    <>
      <Button onClick={() => console.log('Clicado!')} isPrimary={true}>
        Clique aqui
      </Button>
      <Input style="form" placeholder="Data de nascimento" type="phone" />
      <WelcomeCard />
    </>
  );
}

export default App;
