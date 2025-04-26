import api from './api';
import { getLoginEndpoint, getRegisterEndpoint } from './endpoints';

export const login = async (credentials) => {
  try {
    const response = await api.post(getLoginEndpoint(), credentials);
    return response.data; 
  } catch (error) {
    throw error.response?.data || { message: 'Erro ao fazer login' };
  }
};

export const register = async (userData) => {
  try {
    const response = await api.post(getRegisterEndpoint(), userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erro ao registrar' };
  }
};
