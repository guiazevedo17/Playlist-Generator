// src/business/authBusiness.js

import { login, register } from '../services/authService';

export const handleLogin = (email, password) => {
  const credentials = { email, password };
  console.log(credentials);
  return login(credentials);
};


export const handleRegister = (email, password) => {
    const userData = { email, password };
    console.log(userData);
    return register(userData);
  };