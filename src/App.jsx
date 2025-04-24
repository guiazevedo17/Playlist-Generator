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
        <Button onClick={() => console.log("Clicado!")} isPrimary={true}>
          Clique aqui
        </Button>
        <Input style="form" placeholder="Data de nascimento" type="phone" />
        <WelcomeCard />
      </MainLayout>
    </>
  );
}

export default App;
