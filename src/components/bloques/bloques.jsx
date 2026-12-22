import React from "react";
import "./bloques.css";
import { Link } from "react-router-dom";
import { Leaf, Flame, Clock } from "lucide-react";
import pan1 from "../../assets/pam.jpg";

const Bloques = () => {
  return (
    <section className="bloques-section">
      <div className="bloques-grid">
        <div className="bloques-left-col">
          <h2 className="bloques-titulo">ROZVI</h2>
          <p className="bloques-subtitulo">
            Panadería familiar que amasa con dedicación desde 1990. Seleccionamos
            granos nobles y respetamos los tiempos de fermentación para llevar a
            tu mesa piezas crujientes por fuera, suaves por dentro y llenas de
            aroma tradicional.
          </p>
          <Link to="/productos" className="bloques-cta">
            Explorar catálogo
          </Link>
        </div>

        <div className="bloques-img-col">
          <img
            src={pan1}
            className="bloques-img"
            alt="Pan artesanal recién horneado en ROZVI"
          />
        </div>

        <div className="bloques-right-col">
          <h3 className="bloques-features-title">¿Por qué ROZVI?</h3>
          <div className="bloques-features-list">
            <div className="bloques-feature-item">
              <div className="bloques-feature-icon">
                <Leaf size={24} />
              </div>
              <div>Ingredientes 100% naturales y seleccionados</div>
            </div>
            <div className="bloques-feature-item">
              <div className="bloques-feature-icon">
                <Flame size={24} />
              </div>
              <div>Horneado fresco todas las mañanas</div>
            </div>
            <div className="bloques-feature-item">
              <div className="bloques-feature-icon">
                <Clock size={24} />
              </div>
              <div>Entrega ágil a domicilio en menos de 2 horas</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bloques;
