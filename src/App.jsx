// src/App.jsx
import React from "react";
import "./App.css";
import Button from "./components/Button";
import Input from "./components/Input";
import WelcomeCard from "./components/WelcomeCard";
import Header from "./layout/Header";
import MainLayout from "./layout/MainLayout";

function App() {
  return (
    <>
      <MainLayout>
        <Input style="prompt" placeholder="Digite seu prompt aqui..." type="text" />
        <Button onClick={() => console.log("Clicado!")} isPrimary={true}>Enviar</Button>
      </MainLayout>
    </>
  );
}

export default App;
