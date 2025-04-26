import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import CreateAccount from "../pages/CreateAccount";
import Home from "../pages/Home";
import MainLayout from "../layout/MainLayout";

// import PrivateRoutes from './routes/PrivateRoutes';

function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/create-account" element={<CreateAccount />} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;
