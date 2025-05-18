import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import FormAccountLayout from "./layouts/FormAccountLayout/FormAccountLayout";
import Login from "./pages/Login/Login";
import CreateAccountStep1 from "./pages/CreateAccount/CreateAccountStep1";
import CreateAccountStep2 from "./pages/CreateAccount/CreateAccountStep2";
import MainLayout from "./layouts/MainLayout/MainLayout";
import Home from "./pages/Home/Home";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<FormAccountLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/create-account" element={<CreateAccountStep1 />} />
          <Route path="/create-account/step-2" element={<CreateAccountStep2 />} />
        </Route>

        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
