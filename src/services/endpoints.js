const BASE_URL = import.meta.env.VITE_LOCAL_API_URL;

const ENDPOINTS = {
  LOGIN: '/login',
  REGISTER: '/register',
  PROMPT: '/generate-playlist'
};

export const getLoginEndpoint = () => `${BASE_URL}${ENDPOINTS.LOGIN}`;
export const getRegisterEndpoint = () => `${BASE_URL}${ENDPOINTS.REGISTER}`;
export const getPromptEndpoint = () => `${BASE_URL}${ENDPOINTS.PROMPT}`;
