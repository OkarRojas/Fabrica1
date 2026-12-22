import React from "react";
import "./productos.css";
import { Wheat } from "lucide-react";

const Productos = () => {
  return (
    <section className="productos-hero">
      <div className="productos-hero-inner">
        <span className="productos-badge">
          <Wheat size={15} />
          <span>Catálogo fresco del día</span>
        </span>
        <h1>Nuestros Productos</h1>
        <p>Horneados cada mañana con ingredientes 100% naturales y masa artesanal.</p>
      </div>
    </section>
  );
};

export default Productos;
