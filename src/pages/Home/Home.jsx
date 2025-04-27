import React from "react";
import Input from "../../components/Input/";
import "./Home.css";

function Home() {
  return (
    <div>
      <h1>Home</h1>
      <p>Gerar playlists a partir de uma conversa!</p>
      <Input style="prompt" placeholder="Digite algo aqui..." type="text"/>
    </div>
  );
}

export default Home;
