import React from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import ChatBot from "./ChatBot";

const Layout = () => {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
        <ChatBot />
      </main>
    </>
  );
};

export default Layout;
