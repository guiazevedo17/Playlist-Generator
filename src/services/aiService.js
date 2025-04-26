import api from './api';
import { getPromptEndpoint } from './endpoints';

export const sendPrompt = async (prompt) => {
  try {
    const response = await api.post(getPromptEndpoint(), prompt);
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Erro ao enviar PROMPT' };
  }
};