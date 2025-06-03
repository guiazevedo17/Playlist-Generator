import { sendPromptStream } from "../services/aiService";

export const processPromptStream = async ({
  promptText,
  setChatMessages,
  currentPlaylist,
  addMessageToPlaylist,
  setChatIdCallback,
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

  const handleChatId = (newId) => {
    if (!currentPlaylist?.id) {
      setChatIdCallback(newId); // será tratado no PlaylistProvider
    }
  };

  await sendPromptStream(
    {
      mensagem: promptText,
      chat_id: currentPlaylist?.id || undefined,
      name: currentPlaylist?.name || undefined,
    },
    handleResponseChunk,
    handleChatId
  );

  if (addMessageToPlaylist) {
    addMessageToPlaylist({ content: fullAIText, role: "ai" });
  }
};
