import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Head from "../head/head.jsx";
import Carrito from "../carrito/carrito.jsx";
import Footer from "../footer/footer.jsx";

const Layout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#DFD6C7] text-[#4A3222]">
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
