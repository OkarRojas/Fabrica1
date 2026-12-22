import React from "react";
import { Outlet } from "react-router-dom";
import Head from "../head/head.jsx";
import Carrito from "../carrito/carrito.jsx";
import Footer from "../footer/footer.jsx";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf6f0] text-[#23170f]">
      <Head />
      <Carrito />
      <main className="flex-1 w-full">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
