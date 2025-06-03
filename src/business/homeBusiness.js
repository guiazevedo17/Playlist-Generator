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

  let fullAIText = "";
  let newChatId = null;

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

  // const handleChatId = (newId) => {
  //   newChatId = newId;
  //   if (!currentPlaylist?.id) {
  //     setChatIdCallback(newId);
  //   }
  // };

  await sendPromptStream(
    {
      mensagem: promptText,
      chat_id: currentPlaylist?.id || undefined,
      name: currentPlaylist?.name || undefined,
    },
    handleResponseChunk,
    (receivedChatId) => {
      newChatId = receivedChatId;
      // Atualiza somente se o playlist ainda não tem ID
      if (!currentPlaylist?.id) {
        setChatIdCallback(receivedChatId);
      }
    }
  );

  // Garante que `newChatId` esteja definido
  const chatIdToUse = newChatId || currentPlaylist?.id;

  if (addMessageToPlaylist && chatIdToUse) {
    addMessageToPlaylist({ content: promptText, role: "user" }, chatIdToUse);
    addMessageToPlaylist({ content: fullAIText, role: "ai" }, chatIdToUse);
  } else {
    console.warn("❌ Nenhum chatId disponível para adicionar mensagens!");
  }
};
