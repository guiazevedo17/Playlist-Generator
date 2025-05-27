import { sendPromptStream } from "../services/aiService";

export const processPromptStream = async ({ promptText, setChatMessages, addMessageToPlaylist }) => {
  const userMessage = { text: promptText, sender: "user" };
  const aiMessage = { text: "", sender: "ai" };

  setChatMessages((prev) => [...prev, userMessage, aiMessage]);

  if (addMessageToPlaylist) addMessageToPlaylist(userMessage);

  const addTextWithDelay = (chunk) => {
    setChatMessages((prevMessages) => {
      const updated = [...prevMessages];
      const lastIndex = updated.length - 1;

      if (updated[lastIndex].sender === "ai") {
        updated[lastIndex] = {
          ...updated[lastIndex],
          text: updated[lastIndex].text + chunk,
        };
      }

      return updated;
    });
  };

  let fullAIText = "";

  const handleResponseChunk = async (chunk) => {
    await new Promise((resolve) => setTimeout(resolve, 50));
    fullAIText += chunk;
    addTextWithDelay(chunk);
  };

  await sendPromptStream({ mensagem: promptText }, handleResponseChunk);

  // 🧠 Armazena mensagem final da IA
  if (addMessageToPlaylist) {
    addMessageToPlaylist({ text: fullAIText, sender: "ai" });
  }
};
