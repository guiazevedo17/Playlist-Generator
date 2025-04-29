import { sendPromptStream } from "../services/aiService";

export const processPromptStream = async ({ promptText, setChatMessages }) => {
  const userMessage = { text: promptText, sender: "user" };
  const aiMessage = { text: "", sender: "ai" };

  setChatMessages((prev) => [...prev, userMessage, aiMessage]);

  const addTextWithDelay = (prevMessages, chunk) => {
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
        addTextWithDelay([], chunk);
        resolve();
      }, 50); 
    });
  };

  await sendPromptStream({ mensagem: promptText }, async (chunk) => {
    await handleResponseChunk(chunk);
  });
};
