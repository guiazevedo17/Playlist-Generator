import { getPromptEndpoint } from './endpoints';

export const sendPromptStream = async (prompt, onDataChunk) => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(getPromptEndpoint(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(prompt),
    });

    if (!response.ok || !response.body) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      onDataChunk(chunk);
    }
  } catch (error) {
    console.error("Erro ao enviar o prompt (stream):", error);
    throw error;
  }
};

// ⚠️ fetch() é usado aqui no lugar de axios porque precisamos de streaming real-time
// axios no navegador não lida corretamente com StreamingResponse (ele aguarda o corpo completo)