import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Check, Flame, ArrowRight } from "lucide-react";
import { useCarrito } from "../context/CarritoContext.jsx";
import "./inicioSecciones.css";

import roscaImg from "../../assets/Fondo1.jpg";
import panCampesinoImg from "../../assets/Fondo2.jpg";
import bocadosImg from "../../assets/pan1.jpg";

const favoritosFallback = [
  {
    id: 1,
    nombre: "Rosca de Pan de Arroz Tradicional",
    etiqueta: "Insignia de la casa",
    descripcion:
      "Corteza dorada y extra crujiente con corazón aireado de arroz selecto y cuajada fresca.",
    precio: "$4.99",
    volumen: "250g",
    stock: 25,
    imagen: roscaImg,
  },
  {
    id: 2,
    nombre: "Pan de Arroz Campesino de Cuajada",
    etiqueta: "Recién horneado",
    descripcion:
      "Horneado lento con doble proporción de cuajada campesina del día y notas suaves de mantequilla.",
    precio: "$5.49",
    volumen: "300g",
    stock: 20,
    imagen: panCampesinoImg,
  },
  {
    id: 3,
    nombre: "Bocados Dorados de Arroz & Queso",
    etiqueta: "Ideal para compartir",
    descripcion:
      "Piezas suaves por dentro y tostadas por fuera, perfectas para acompañar el café de la tarde.",
    precio: "$4.99",
    volumen: "250g",
    stock: 20,
    imagen: bocadosImg,
  },
];

const FavoritosHorno = () => {
  const backendUrl =
    import.meta.env.VITE_BACKEND_URL ||
    import.meta.env.VITE_API_URL ||
    "http://localhost:8000";
  const { agregarItem } = useCarrito();
  const [remotos, setRemotos] = useState([]);
  const [agregadoId, setAgregadoId] = useState(null);

  useEffect(() => {
    let cancelado = false;
    fetch(`${backendUrl}/crud/productos/`)
      .then((r) => (r.ok ? r.json() : []))
      .then((datos) => {
        if (cancelado) return;
        const lista = Array.isArray(datos)
          ? datos
          : Array.isArray(datos?.data)
            ? datos.data
            : [];
        if (lista.length > 0) {
          setRemotos(lista.slice(0, 3));
        }
      })
      .catch(() => {
        /* Usa favoritosFallback cuando el backend no está activo */
      });

    return () => {
      cancelado = true;
    };
  }, [backendUrl]);

  const productosDestacados = useMemo(() => {
    if (remotos.length === 0) return favoritosFallback;

    return remotos.map((prod, idx) => {
      const base = favoritosFallback[idx % favoritosFallback.length];
      const precioFmt =
        typeof prod.precio === "number"
          ? `$${prod.precio.toFixed(2)}`
          : prod.precio ?? base.precio;

      return {
        ...base,
        ...prod,
        descripcion: prod.descripcion || base.descripcion,
        etiqueta: base.etiqueta,
        precio: precioFmt,
        volumen:
          prod.stock != null ? `${prod.stock} disponibles` : base.volumen,
        imagen: base.imagen,
      };
    });
  }, [remotos]);

  const handleAgregarRapido = (producto) => {
    agregarItem(producto, 1);
    setAgregadoId(producto.id);
    setTimeout(() => {
      setAgregadoId((actual) => (actual === producto.id ? null : actual));
    }, 1400);
  };

  return (
    <section className="fav-section" aria-labelledby="fav-heading">
      <div className="inicio-shell">
        <div className="fav-header-row">
          <div className="fav-header-copy">
            <span className="inicio-eyebrow-dark">
              <Flame size={14} />
              <span>Salidos del Horno</span>
            </span>
            <h2 id="fav-heading" className="fav-title">
              Favoritos de nuestra mesa
            </h2>
            <p className="fav-subtitle">
              Nuestras especialidades más pedidas, listas para agregar a tu
              carrito en un clic.
            </p>
          </div>

          <Link to="/productos" className="fav-catalog-link">
            <span>Ver todo el catálogo</span>
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="fav-grid">
          {productosDestacados.map((prod) => {
            const fueAgregado = agregadoId === prod.id;
            const sinStock =
              typeof prod.stock === "number" && prod.stock <= 0;

            return (
              <article key={prod.id} className="fav-card">
                <div className="fav-card-media">
                  <img
                    src={prod.imagen}
                    alt={prod.nombre}
                    className="fav-card-img"
                    loading="lazy"
                  />
                  <span className="fav-card-badge">{prod.etiqueta}</span>
                </div>

                <div className="fav-card-body">
                  <div className="fav-card-meta">
                    <span className="fav-card-vol">{prod.volumen}</span>
                  </div>
                  <h3 className="fav-card-name">{prod.nombre}</h3>
                  <p className="fav-card-desc">{prod.descripcion}</p>

                  <div className="fav-card-footer">
                    <span className="fav-card-price">{prod.precio}</span>
                    <button
                      type="button"
                      disabled={sinStock}
                      onClick={() => handleAgregarRapido(prod)}
                      className={`fav-add-btn ${fueAgregado ? "is-added" : ""}`}
                    >
                      {fueAgregado ? (
                        <>
                          <Check size={16} strokeWidth={2.6} />
                          <span>Agregado</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={16} strokeWidth={2.2} />
                          <span>{sinStock ? "Agotado" : "Agregar"}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FavoritosHorno;
