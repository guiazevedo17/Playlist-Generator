import { sendPromptStream } from "../services/aiService";

export const processPromptStream = async ({
  promptText,
  setChatMessages,
  addMessageToPlaylist,
}) => {
  const userMessage = { content: promptText, role: "user" };
  const aiMessage = { content: "", role: "ai" };

  setChatMessages((prev) => [...prev, userMessage, aiMessage]);
  if (addMessageToPlaylist) addMessageToPlaylist(userMessage);

  let fullAIText = "";

  const addTextWithDelay = (chunk) => {
    setChatMessages((prevMessages) => {
      const updated = [...prevMessages];
      const lastIndex = updated.length - 1;

      if (updated[lastIndex].role === "ai") {
        updated[lastIndex] = {
          ...updated[lastIndex],
          content: updated[lastIndex].content + chunk,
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
    addMessageToPlaylist({ content: fullAIText, role: "ai" });
  }
};
