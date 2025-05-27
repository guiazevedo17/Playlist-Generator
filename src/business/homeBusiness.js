import { sendPromptStream } from "../services/aiService";

export const processPromptStream = async ({
  promptText,
  setChatMessages,
  addMessageToPlaylist,
}) => {
  const userMessage = { text: promptText, sender: "user" };
  const aiMessage = { text: "", sender: "ai" };

  setChatMessages((prev) => [...prev, userMessage, aiMessage]);
  if (addMessageToPlaylist) addMessageToPlaylist(userMessage);

  let fullAIText = "";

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

  const handleResponseChunk = (chunk) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        fullAIText += chunk;
        addTextWithDelay(chunk);
        resolve();
      }, 50);
    });
  };

  await sendPromptStream({ mensagem: promptText }, handleResponseChunk);

  if (addMessageToPlaylist) {
    addMessageToPlaylist({ text: fullAIText, sender: "ai" });
  }
};
