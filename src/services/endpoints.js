const BASE_URL = import.meta.env.VITE_LOCAL_API_URL; // Backend

const ENDPOINTS = {
  AUTH_GOOGLE: '/auth/google',
  LOGIN: '/login',
  REGISTER: '/register',
  LOGOUT: '/logout',
  PROMPT: '/generate-playlist',
  CHATS_HISTORY: '/chats'
};

export const getAuthGoogleEndpoint = () => `${BASE_URL}${ENDPOINTS.AUTH_GOOGLE}`
export const getLoginEndpoint = () => `${BASE_URL}${ENDPOINTS.LOGIN}`;
export const getRegisterEndpoint = () => `${BASE_URL}${ENDPOINTS.REGISTER}`;
export const getLogoutEndpoint = () => `${BASE_URL}${ENDPOINTS.LOGOUT}`;
export const getPromptEndpoint = () => `${BASE_URL}${ENDPOINTS.PROMPT}`;
export const getChatsHistoryEndpoint = () => `${BASE_URL}${ENDPOINTS.CHATS_HISTORY}`;
