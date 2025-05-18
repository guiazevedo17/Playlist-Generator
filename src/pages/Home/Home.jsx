import React, { useState } from "react";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";
import Chat from "../../components/Chat/Chat";
import "./Home.css";
import { processPromptStream } from "../../business/homeBusiness";
import ArrowUpIcon from "../../assets/arrow_up.svg";

function Home() {
  const [promptText, setPromptText] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    try {
      setPromptText("");
      await processPromptStream({ promptText, setChatMessages });
    } catch (err) {
      console.error(err);
      setError("Erro ao enviar o prompt");
    }
  };

  return (
    <div className="container">
      <div className="chat-wrapper">
        <Chat messages={chatMessages} />
      </div>

      <Input
        style="prompt"
        placeholder="Digite algo aqui..."
        type="text"
        value={promptText}
        onChange={(e) => setPromptText(e.target.value)}
      />

      {error && <p style={{ color: "red", width: "100%" }}>{error}</p>}

      <Button onClick={handleSubmit} className="btn-send-prompt">
        <img src={ArrowUpIcon} alt="Enviar" />
      </Button>
    </div>
  );
}

export default Home;
