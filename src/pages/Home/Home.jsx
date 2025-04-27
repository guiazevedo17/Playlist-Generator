import React, { useState } from "react";
import Input from "../../components/Input/";
import Button from "../../components/Button";
import { handleSendPrompt } from "../../business/homeBusiness";
import "./Home.css";

function Home() {
  const [promptText, setPromptText] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    try {
      const response = await handleSendPrompt(promptText);
      console.log(response); // Aqui você pode processar a resposta como quiser
    } catch (err) {
      setError(err.message || "Erro ao enviar o prompt");
    }
  };

  return (
    <div>
      <h1>Home</h1>
      <p>Gerar playlists a partir de uma conversa!</p>

      <Input
        style="prompt"
        placeholder="Digite algo aqui..."
        type="text"
        value={promptText}
        onChange={(e) => setPromptText(e.target.value)}
      />

      {error && <p style={{ color: "red" }}>{error}</p>} {/* Exibe erro se houver */}

      <Button className="btn-send-prompt" onClick={handleSubmit}>
        <img src="src/assets/arrow_up.svg" alt="" />
      </Button>
    </div>
  );
}

export default Home;
