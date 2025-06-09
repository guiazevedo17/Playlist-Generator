import { useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import Input from "../../components/Input/";
import Button from "../../components/Button";
import Chat from "../../components/Chat";
import "./Home.css";
import { processPromptStream } from "../../business/homeBusiness";
import { usePlaylist } from "../../hooks/usePlaylist";
import AnimatedWave from "../../components/AnimatedWave";
import ErrorToast from "../../components/ErrorToast";

function Home() {
  const [promptText, setPromptText] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const [errorToast, setErrorToast] = useState({ message: "", visible: false });

  const { updateActivePlaylistId, currentPlaylist, addMessageToPlaylist } =
    usePlaylist();

  const hasStarted = chatMessages.length > 0;

  useEffect(() => {
    if (!currentPlaylist) {
      setChatMessages([]);
      return;
    }

    setChatMessages(currentPlaylist.messages || []);
  }, [currentPlaylist]);

  const handleSubmit = async () => {
    try {
      if (!promptText.trim()) {
        return setErrorToast({
          message: "Digite algo para gerar a playlist",
          visible: true,
        });
      }

      setPromptText("");

      await processPromptStream({
        promptText,
        setChatMessages,
        currentPlaylist,
        addMessageToPlaylist,
        updateActivePlaylistId,
      });
    } catch (err) {
      const msg = "Erro inesperado ao enviar o prompt";
      console.error(err?.message);
      setErrorToast({ message: msg, visible: true });
    }
  };

  return (
    <div className="container">
      <AnimatePresence mode="wait">
        {!hasStarted ? (
          <motion.div
            key="intro"
            className="home-intro"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <AnimatedWave />
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              Qual a Playlist de Hoje?
            </motion.h1>

            <motion.div layoutId="chat-input" className="chat-input">
              <Input
                style="prompt"
                placeholder="Digite algo aqui..."
                type="text"
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
              />
              <Button onClick={handleSubmit} className="btn-send-prompt">
                <img src="src/assets/arrow_up.svg" alt="Enviar" />
              </Button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="chat"
            className="home-chat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="chat-wrapper">
              <Chat messages={chatMessages} />
            </div>

            <motion.div layoutId="chat-input" className="chat-input">
              <Input
                style="prompt"
                placeholder="Digite algo aqui..."
                type="text"
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
              />
              <Button onClick={handleSubmit} className="btn-send-prompt">
                <img src="src/assets/arrow_up.svg" alt="Enviar" />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ErrorToast
        message={errorToast.message}
        isVisible={errorToast.visible}
        onClose={() => setErrorToast({ ...errorToast, visible: false })}
      />
    </div>
  );
}

export default Home;
