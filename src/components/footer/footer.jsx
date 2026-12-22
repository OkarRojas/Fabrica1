import React from "react";
import "./footer.css";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container max-w-7xl mx-auto px-6">
        {/* Columna Logo */}
        <div className="footer-col footer-col-logo">
          <img src={logo} alt="ROZVI" className="footer-logo" />
          <p className="footer-desc">
            Panadería artesanal que amasa con amor. Frescura y tradición
            garantizadas en cada horneada desde 1990.
          </p>
        </div>

        {/* Columna Navegación */}
        <div className="footer-col">
          <h4 className="footer-col-title">Navegación</h4>
          <ul className="footer-nav-list">
            <li>
              <Link to="/" className="footer-link">
                Inicio
              </Link>
            </li>
            <li>
              <Link to="/productos" className="footer-link">
                Productos
              </Link>
            </li>
            <li>
              <Link to="/contacto" className="footer-link">
                Contacto
              </Link>
            </li>
            <li>
              <Link to="/pedidos" className="footer-link">
                Mis Pedidos
              </Link>
            </li>
          </ul>
        </div>

        {/* Columna Horarios */}
        <div className="footer-col">
          <h4 className="footer-col-title">Horarios de Atención</h4>
          <ul className="footer-nav-list">
            <li>Lunes - Viernes: 6:00 AM - 10:00 PM</li>
            <li>Sábados: 6:00 AM - 12:00 AM</li>
            <li>Domingos: 7:00 AM - 9:00 PM</li>
          </ul>
        </div>
      </div>

      <div className="footer-divider" />

      <div className="footer-copyright">
        <p>&copy; 2026 ROZVI Panadería Artesanal. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
