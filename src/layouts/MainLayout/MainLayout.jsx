import React from "react";
import Header from "../Header";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <>
      <Header />
      <main style={{ padding: "1rem" }}><Outlet /></main>
    </>
  );
};

export default MainLayout;
