import api from "./api";
import {
  getPromptEndpoint,
  getChatsHistoryEndpoint,
  getDeleteChatEndpoint,
} from "./endpoints";

// ⚠️ fetch() é usado aqui no lugar de axios porque precisamos de streaming real-time
// axios no navegador não lida corretamente com StreamingResponse (ele aguarda o corpo completo)
export const sendPromptStream = async (
  prompt,
  onDataChunk,
  onChatIdDetected
) => {
  try {
    const response = await fetch(getPromptEndpoint(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(prompt),
    });

    if (!response.ok || !response.body) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    let detectedChatId = null;
    let firstChunkHandled = false;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      console.log("Chunk recebido: ", chunk);

      if (!firstChunkHandled) {
        const firstLineEnd = chunk.indexOf("\n");
        const firstLine =
          firstLineEnd !== -1 ? chunk.slice(0, firstLineEnd) : chunk;

        try {
          const parsed = JSON.parse(firstLine.trim());

          if (parsed.chat_id) {
            console.log("✅ chat_id detectado:", parsed.chat_id);
            detectedChatId = parsed.chat_id;
            if (onChatIdDetected) onChatIdDetected(parsed.chat_id);

            const remainingChunk = chunk.slice(firstLineEnd + 1).trim();
            if (remainingChunk) {
              await onDataChunk(remainingChunk);
            }

            firstChunkHandled = true;
            continue;
          }
        } catch (err) {
          console.warn("⚠️ Falha ao interpretar chunk inicial como JSON:", err.message);
          await onDataChunk(chunk);
        }

        firstChunkHandled = true;
        continue;
      } else {
        await onDataChunk(chunk);
      }
    }

    return detectedChatId;
  } catch (error) {
    console.error("Erro ao enviar o prompt (stream):", error);
    throw error;
  }
};

export const getChatsHistory = async () => {
  try {
    const response = await api.get(getChatsHistoryEndpoint());
    return response.data;
  } catch (error) {
    console.error("Detailed History Error:", error.response || error);
    throw (
      error.response?.data || { message: "Erro ao obter histórico do usuário" }
    );
  }
};

export const deleteChat = async (chatId) => {
  try {
    const response = await api.delete(getDeleteChatEndpoint(chatId));
    return response.data;
  } catch (error) {
    console.error("Error deleting chat:", error.response || error);
    throw error.response?.data || { message: "Failed to delete chat" };
  }
};
