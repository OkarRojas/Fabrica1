import React, { useState, useEffect, useRef } from "react";
import "./head.css";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  ShoppingBag,
  User,
  Menu,
  X,
  LogIn,
  UserPlus,
  Package,
  ShieldCheck,
  LogOut,
} from "lucide-react";
import logo from "../../assets/logo.png";
import { useCarrito } from "../context/CarritoContext.jsx";

const links = [
  { to: "/", label: "Inicio" },
  { to: "/productos", label: "Productos" },
  { to: "/contacto", label: "Contacto" },
];

const Head = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { items, setCarritoAbierto } = useCarrito();

  const cantidadTotal = items.reduce((acc, item) => acc + item.cantidad, 0);

  let usuarioSesion = null;
  const usuarioSesionRaw = localStorage.getItem("usuario");
  if (usuarioSesionRaw) {
    try {
      usuarioSesion = JSON.parse(usuarioSesionRaw);
    } catch {
      usuarioSesion = null;
    }
  }

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCerrarSesion = () => {
    localStorage.removeItem("usuario");
    setMenuOpen(false);
    navigate("/login");
  };

  const handleIrA = (ruta) => {
    setMenuOpen(false);
    navigate(ruta);
  };

  const nombreUsuario =
    usuarioSesion?.nombre ||
    usuarioSesion?.username ||
    usuarioSesion?.correo ||
    usuarioSesion?.email ||
    "Mi cuenta";

  return (
    <header className="head-nav">
      <div className="head-shell">
        <Link to="/" className="brand-group" aria-label="Ir al inicio de ROZVI">
          <img src={logo} alt="Logo ROZVI" className="brand-logo" />
          <div className="brand-text">
            <span className="brand-title">ROZVI</span>
            <span className="brand-tagline">Panadería Artesanal</span>
          </div>
        </Link>

        <nav className="menu-shell" aria-label="Navegación principal">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `menu-link ${isActive ? "is-active" : ""}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="head-actions">
          <button
            type="button"
            className="cart-trigger"
            onClick={() => setCarritoAbierto((prev) => !prev)}
            aria-label={`Abrir carrito (${cantidadTotal} productos)`}
          >
            <ShoppingBag size={19} strokeWidth={2.2} />
            <span className="cart-trigger-label">Carrito</span>
            {cantidadTotal > 0 && (
              <span className="cart-trigger-badge">{cantidadTotal}</span>
            )}
          </button>

          <div className="hamburger-menu" ref={menuRef}>
            <button
              type="button"
              className={`hamburger-trigger ${usuarioSesion ? "has-session" : ""}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Abrir menú de usuario"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X size={20} strokeWidth={2.2} />
              ) : usuarioSesion ? (
                <User size={19} strokeWidth={2.2} />
              ) : (
                <Menu size={20} strokeWidth={2.2} />
              )}
            </button>

            {menuOpen && (
              <div className="hamburger-dropdown">
                {/* Enlaces de navegación visibles en móvil */}
                <div className="dropdown-mobile-nav">
                  {links.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.to === "/"}
                      className={({ isActive }) =>
                        `dropdown-item ${isActive ? "is-active" : ""}`
                      }
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </NavLink>
                  ))}
                  <div className="dropdown-divider" />
                </div>

                {usuarioSesion ? (
                  <>
                    <div className="dropdown-user-header">
                      <span className="dropdown-user-greeting">Hola,</span>
                      <span className="dropdown-user-name">{nombreUsuario}</span>
                    </div>
                    <div className="dropdown-divider" />
                    {usuarioSesion?.es_admin && (
                      <button
                        type="button"
                        className="dropdown-item"
                        onClick={() => handleIrA("/pedidos")}
                      >
                        <ShieldCheck size={17} />
                        <span>Pedidos globales</span>
                      </button>
                    )}
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => handleIrA("/pedidos")}
                    >
                      <Package size={17} />
                      <span>Mis pedidos</span>
                    </button>
                    <div className="dropdown-divider" />
                    <button
                      type="button"
                      className="dropdown-item logout"
                      onClick={handleCerrarSesion}
                    >
                      <LogOut size={17} />
                      <span>Cerrar sesión</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => handleIrA("/login")}
                    >
                      <LogIn size={17} />
                      <span>Iniciar sesión</span>
                    </button>
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => handleIrA("/registro")}
                    >
                      <UserPlus size={17} />
                      <span>Crear cuenta</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Head;
