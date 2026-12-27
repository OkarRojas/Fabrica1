import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
} from "react";
import "./head.css";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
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
  { to: "/contacto", label: "Contáctanos" },
];

const Head = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pillReady, setPillReady] = useState(false);
  const [activePill, setActivePill] = useState({ x: 0, width: 0, visible: false });
  const [hoverPill, setHoverPill] = useState({
    x: 0,
    width: 0,
    visible: false,
    animate: false,
  });

  const headerRef = useRef(null);
  const menuRef = useRef(null);
  const navTrackRef = useRef(null);
  const linkRefs = useRef([]);
  const hoverActiveRef = useRef(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { items, setCarritoAbierto } = useCarrito();

  const cantidadTotal = items.reduce((acc, item) => acc + item.cantidad, 0);

  const activeIndex = links.findIndex((link) =>
    link.to === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(link.to)
  );

  let usuarioSesion = null;
  const usuarioSesionRaw = localStorage.getItem("usuario");
  if (usuarioSesionRaw) {
    try {
      usuarioSesion = JSON.parse(usuarioSesionRaw);
    } catch {
      usuarioSesion = null;
    }
  }

  // Medición exacta del Sliding Pill activo
  const updateActivePill = useCallback(() => {
    if (activeIndex === -1) {
      setActivePill((prev) => ({ ...prev, visible: false }));
      return;
    }
    const el = linkRefs.current[activeIndex];
    if (!el) return;
    setActivePill({
      x: el.offsetLeft,
      width: el.offsetWidth,
      visible: true,
    });
  }, [activeIndex]);

  useLayoutEffect(() => {
    updateActivePill();
    const raf = requestAnimationFrame(() => setPillReady(true));
    return () => cancelAnimationFrame(raf);
  }, [updateActivePill]);

  useEffect(() => {
    if (document.fonts?.ready) {
      document.fonts.ready.then(updateActivePill);
    }
    const track = navTrackRef.current;
    if (!track || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateActivePill);
      return () => window.removeEventListener("resize", updateActivePill);
    }
    const observer = new ResizeObserver(updateActivePill);
    observer.observe(track);
    return () => observer.disconnect();
  }, [updateActivePill]);

  const handleLinkMouseEnter = (index) => {
    const el = linkRefs.current[index];
    if (!el) return;
    const shouldAnimate = hoverActiveRef.current;
    hoverActiveRef.current = true;
    setHoverPill({
      x: el.offsetLeft,
      width: el.offsetWidth,
      visible: true,
      animate: shouldAnimate,
    });
  };

  const handleNavMouseLeave = () => {
    hoverActiveRef.current = false;
    setHoverPill((prev) => ({ ...prev, visible: false }));
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Transición progresiva y suave con el scroll (requiere más desplazamiento)
  useEffect(() => {
    let rafId = null;
    const SCROLL_START = 140; // Primeros 140px sin alterar la transparencia pura
    const SCROLL_RANGE = 360; // Se condensa gradualmente entre 140px y 500px

    const applyScrollProgress = () => {
      rafId = null;
      if (!headerRef.current) return;
      const raw = (window.scrollY - SCROLL_START) / SCROLL_RANGE;
      const clamped = Math.min(1, Math.max(0, raw));
      // Curva smoothstep para que el inicio y el final sean imperceptibles
      const eased = clamped * clamped * (3 - 2 * clamped);
      headerRef.current.style.setProperty("--scroll-p", eased.toFixed(4));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(applyScrollProgress);
      }
    };

    applyScrollProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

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

  const nombreCompleto =
    usuarioSesion?.nombre ||
    usuarioSesion?.username ||
    usuarioSesion?.correo ||
    usuarioSesion?.email ||
    "Cuenta";

  const nombreCorto = String(nombreCompleto).split(/[\s@]+/)[0] || "Cuenta";
  const inicialUsuario = nombreCorto.charAt(0).toUpperCase();

  return (
    <header ref={headerRef} className="head-nav" style={{ "--scroll-p": 0 }}>
      <div className="head-shell">
        {/* Zona izquierda: Marca */}
        <div className="head-zone-left">
          <Link to="/" className="brand-group" aria-label="Ir al inicio de ROZVI">
            <span className="brand-logo-ring">
              <img src={logo} alt="Logo ROZVI" className="brand-logo" />
            </span>
            <span className="brand-title">ROZVI</span>
          </Link>
        </div>

        {/* Zona central: Navegación con Sliding Pill */}
        <nav
          ref={navTrackRef}
          className="menu-shell"
          aria-label="Navegación principal"
          onMouseLeave={handleNavMouseLeave}
        >
          {/* Píldora magnética de hover */}
          <span
            aria-hidden="true"
            className={`menu-hover-pill ${hoverPill.animate ? "can-slide" : ""}`}
            style={{
              width: `${hoverPill.width}px`,
              transform: `translate3d(${hoverPill.x}px, 0, 0)`,
              opacity: hoverPill.visible ? 1 : 0,
            }}
          />

          {/* Píldora activa deslizante (Sliding Pill) */}
          <span
            aria-hidden="true"
            className={`menu-active-pill ${pillReady ? "can-slide" : ""}`}
            style={{
              width: `${activePill.width}px`,
              transform: `translate3d(${activePill.x}px, 0, 0)`,
              opacity: activePill.visible ? 1 : 0,
            }}
          />

          {links.map((link, index) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              ref={(el) => {
                linkRefs.current[index] = el;
              }}
              onMouseEnter={() => handleLinkMouseEnter(index)}
              className={({ isActive }) =>
                `menu-link ${isActive ? "is-active" : ""}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zona derecha: Acciones organizadas */}
        <div className="head-actions" ref={menuRef}>
          {usuarioSesion ? (
            <button
              type="button"
              className={`account-pill desktop-only ${menuOpen ? "is-open" : ""}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Menú de cuenta"
            >
              <span className="account-avatar">{inicialUsuario}</span>
              <span className="account-name">{nombreCorto}</span>
              <ChevronDown
                size={14}
                strokeWidth={2.3}
                className={`account-chevron ${menuOpen ? "rotated" : ""}`}
              />
            </button>
          ) : (
            <div className="auth-group desktop-only">
              <Link to="/login" className="auth-login-btn">
                <User size={15} strokeWidth={2.2} />
                <span>Ingresar</span>
              </Link>
            </div>
          )}

          <span className="head-divider desktop-only" aria-hidden="true" />

          {/* Carrito */}
          <button
            type="button"
            className={`cart-trigger ${cantidadTotal > 0 ? "has-items" : ""}`}
            onClick={() => setCarritoAbierto((prev) => !prev)}
            aria-label={`Abrir carrito (${cantidadTotal} productos)`}
          >
            <ShoppingBag size={16} strokeWidth={2.2} />
            <span className="cart-trigger-label">Carrito</span>
            <span className="cart-trigger-badge">{cantidadTotal}</span>
          </button>

          {/* Botón menú móvil */}
          <button
            type="button"
            className={`mobile-menu-trigger mobile-only ${menuOpen ? "is-open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X size={18} strokeWidth={2.2} />
            ) : (
              <Menu size={18} strokeWidth={2.2} />
            )}
          </button>

          {/* Menú desplegable de cristal */}
          {menuOpen && (
            <div className="glass-dropdown">
              <div className="dropdown-mobile-nav">
                <span className="dropdown-section-label">Navegación</span>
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
                    <span>{link.label}</span>
                  </NavLink>
                ))}
                <div className="dropdown-divider" />
              </div>

              {usuarioSesion ? (
                <>
                  <div className="dropdown-user-header">
                    <span className="dropdown-user-avatar">{inicialUsuario}</span>
                    <div className="dropdown-user-meta">
                      <span className="dropdown-user-greeting">Sesión activa</span>
                      <span className="dropdown-user-name">{nombreCompleto}</span>
                    </div>
                  </div>
                  <div className="dropdown-divider" />
                  {usuarioSesion?.es_admin && (
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => handleIrA("/pedidos")}
                    >
                      <ShieldCheck size={16} />
                      <span>Pedidos globales</span>
                    </button>
                  )}
                  <button
                    type="button"
                    className="dropdown-item"
                    onClick={() => handleIrA("/pedidos")}
                  >
                    <Package size={16} />
                    <span>Mis pedidos</span>
                  </button>
                  <div className="dropdown-divider" />
                  <button
                    type="button"
                    className="dropdown-item logout"
                    onClick={handleCerrarSesion}
                  >
                    <LogOut size={16} />
                    <span>Cerrar sesión</span>
                  </button>
                </>
              ) : (
                <>
                  <span className="dropdown-section-label">Mi cuenta</span>
                  <button
                    type="button"
                    className="dropdown-item"
                    onClick={() => handleIrA("/login")}
                  >
                    <LogIn size={16} />
                    <span>Iniciar sesión</span>
                  </button>
                  <button
                    type="button"
                    className="dropdown-item"
                    onClick={() => handleIrA("/registro")}
                  >
                    <UserPlus size={16} />
                    <span>Crear cuenta</span>
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Head;
