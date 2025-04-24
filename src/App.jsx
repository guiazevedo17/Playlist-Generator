// src/App.jsx
import React from 'react';
import './App.css';
import Button from './components/Button';
import Input from './components/Input';
import WelcomeCard from './components/WelcomeCard';
import NavBar from './layout/NavBar';

function App() {
  return (
    <>
      <NavBar />
      <Button onClick={() => console.log('Clicado!')} isPrimary={true}>
        Clique aqui
      </Button>
      <Input style="form" placeholder="Data de nascimento" type="phone" />
      <WelcomeCard />
    </>
  );
}

export default App;
