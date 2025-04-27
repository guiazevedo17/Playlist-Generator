import { sendPrompt } from "../services/aiService";

export const handleSendPrompt = (promptText) => {
  const message = { mensagem: promptText }
  console.log(message);
  return sendPrompt(message);
};
