import api from "./api";
// import { getChatsHistoryEndpoint } from "./endpoints";
import { getPromptEndpoint, getChatsHistoryEndpoint } from "./endpoints";

export const sendPromptStream = async (
  prompt,
  onDataChunk,
  onChatIdDetected
) => {
  console.log(prompt)
  try {
    const response = await fetch(getPromptEndpoint(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(prompt),
    });

    if (!response.ok || !response.body) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    let receivedFirstChunk = false;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });

      if (!receivedFirstChunk) {
        receivedFirstChunk = true;
        try {
          const parsed = JSON.parse(chunk.trim());
          if (parsed.chat_id && onChatIdDetected) {
            onChatIdDetected(parsed.chat_id);
          }
          continue; // não exibir isso como texto do AI
        } catch {
          // fallback: não era JSON válido
        }
      }
      await onDataChunk(chunk);
    }
  } catch (error) {
    console.error("Erro ao enviar o prompt (stream):", error);
    throw error;
  }
};

// ⚠️ fetch() é usado aqui no lugar de axios porque precisamos de streaming real-time
// axios no navegador não lida corretamente com StreamingResponse (ele aguarda o corpo completo)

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
