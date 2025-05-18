import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import CreateAccount from "../pages/CreateAccount";
import WelcomeFlowController from "../flows/WelcomeFlowController";

import MainLayout from "../layouts/MainLayout";
import FormAccountLayout from "../layouts/FormAccountLayout";

function AppRoutes() {
  return (
    <Router>
      <Routes>
        {/* Rotas protegidas / principais */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<WelcomeFlowController />} />
        </Route>

        {/* Rotas de autenticação */}
        <Route element={<FormAccountLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/create-account" element={<CreateAccount />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default AppRoutes;
