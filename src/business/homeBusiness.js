import { sendPrompt } from "../services/aiService";

export const handleSendPrompt = (promptText) => {
  console.log(promptText);
  return sendPrompt({ prompt: promptText });
};
