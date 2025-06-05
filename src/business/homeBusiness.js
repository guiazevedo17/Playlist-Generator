import { sendPromptStream } from "../services/aiService";

export const processPromptStream = async ({
  promptText,
  setChatMessages,
  currentPlaylist,
  addMessageToPlaylist,
  updateActivePlaylistId,
}) => {
  const userMessage = { content: promptText, role: "user" };
  const aiMessage = { content: "", role: "ai" };

  setChatMessages((prev) => [...prev, userMessage, aiMessage]);

  let fullAIText = "";

  const handleResponseChunk = (chunk) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        fullAIText += chunk;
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
        resolve();
      }, 50);
    });
  };

  // ✅ Aguarda o chatId ser retornado
  const newChatId = await sendPromptStream(
    {
      mensagem: promptText,
      chat_id: currentPlaylist?.id || undefined,
      name: currentPlaylist?.name || undefined,
    },
    handleResponseChunk,
    (receivedChatId) => {
      if (!currentPlaylist?.id && typeof updateActivePlaylistId === "function") {
        updateActivePlaylistId(receivedChatId);
      }
    }
  );

  const chatIdToUse = newChatId || currentPlaylist?.id;
  console.log(chatIdToUse);

  if (!chatIdToUse) {
    console.warn("❌ Nenhum chatId disponível para adicionar mensagens!");
    return;
  }

  addMessageToPlaylist({ content: promptText, role: "user" }, chatIdToUse);
  addMessageToPlaylist({ content: fullAIText, role: "ai" }, chatIdToUse);
};


