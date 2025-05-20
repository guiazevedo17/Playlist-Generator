import api from "./api";
import { getAuthGoogleEndpoint, getLoginEndpoint, getLogoutEndpoint, getRegisterEndpoint } from "./endpoints";

export const loginWithGoogle = async (auth_code) => {
  try {
    const response = await api.post(getAuthGoogleEndpoint(), {
      code: auth_code,
    });
    return response.data;
  } catch (error) {
    console.error("Erro detalhado:", error.response || error);
    throw error.response?.data || { message: "Erro no login com Google" };
  }
};


export const login = async (credentials) => {
  try {
    const response = await api.post(getLoginEndpoint(), credentials);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Erro ao fazer login" };
  }
};


export const register = async (userData) => {
  try {
    const response = await api.post(getRegisterEndpoint(), userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Erro ao registrar" };
  }
};


export const logout = async () => {
  try {
    await api.post(getLogoutEndpoint());
  } catch (error) {
    throw error.response?.data || { message: "Erro ao fazer logout" };
  }
}

