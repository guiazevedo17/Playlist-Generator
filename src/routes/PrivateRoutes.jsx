import React from "react";
import { Navigate } from "react-router-dom";

// Simulate authentication status
// TO DO: Replace with actual authentication logic
const isAuthenticated = false;

// const isAuthenticated = () => {
//   const token = localStorage.getItem("auth-token");
//   return !!token;
// };

const PrivateRoutes = ({ children }) => {
  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default PrivateRoutes;
