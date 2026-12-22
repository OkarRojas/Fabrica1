import React from "react";
import "./header.css";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Wheat } from "lucide-react";

const Header = () => {
  const navigate = useNavigate();

  return (
    <section className="header">
      <div className="header-overlay" />
      <div className="header-content">
        <span className="header-badge">
          <Wheat size={16} />
          <span>Tradición artesanal desde 1990</span>
        </span>

        <h1 className="rozvi">ROZVI</h1>
        <p className="header-title">“Amasamos por ti”</p>
        <p className="header-subtitle">
          Pan recién horneado cada mañana con ingredientes 100% naturales,
          fermentación lenta y el sabor cálido de casa.
        </p>

        <div className="header-cta-group">
          <button
            type="button"
            onClick={() => navigate("/productos")}
            className="header-btn-primary"
          >
            <span>Pedir ahora</span>
            <ArrowRight size={20} />
          </button>

          <button
            type="button"
            onClick={() => navigate("/contacto")}
            className="header-btn-secondary"
          >
            Contáctanos
          </button>
        </div>
      </div>
    </section>
  );
};

export default Header;
