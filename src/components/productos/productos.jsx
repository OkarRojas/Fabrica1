import React from "react";
import "./productos.css";
import { Wheat } from "lucide-react";
import heroBg from "../../assets/Fondo3.jpg";

const Productos = () => {
  return (
    <section className="productos-hero">
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        className="productos-hero-bg"
      />
      <div className="productos-hero-overlay" />

      <div className="productos-hero-inner">
        <span className="productos-badge">
          <Wheat size={14} strokeWidth={2.4} />
          <span>Catálogo fresco del día</span>
        </span>
        <h1>Nuestros Productos</h1>
        <p>
          Horneados cada mañana con ingredientes 100% naturales, arroz selecto
          y cuajada fresca artesanal.
        </p>
      </div>
    </section>
  );
};

export default Productos;
