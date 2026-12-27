import React, { useState, useMemo, useEffect } from "react";
import { ArrowUpDown, LayoutGrid, PackageOpen } from "lucide-react";
import ProductCard from "../card/card.jsx";
import Modal from "../modal/modal.jsx";
import FiltrosSidebar from "../filtros/filtrossidebar.jsx";
import "./malla.css";

import roscaImg from "../../assets/Fondo1.jpg";
import panArrozImg from "../../assets/Fondo2.jpg";
import horneadoImg from "../../assets/Fondo3.jpg";
import bocadosImg from "../../assets/pan1.jpg";
import canastaImg from "../../assets/pan2.jpg";
import hogazaImg from "../../assets/pam.jpg";

const productosLocales = [
  {
    id: 1,
    nombre: "Rosca de Pan de Arroz Tradicional",
    categoria: "Pan de Arroz",
    precio: "$4.99",
    volumen: "250g",
    stock: 25,
    descripcion:
      "Nuestra insignia llanera: corteza dorada y extra crujiente con interior aireado de arroz selecto y cuajada fresca.",
    imagen: roscaImg,
  },
  {
    id: 2,
    nombre: "Pan de Arroz Campesino de Cuajada",
    categoria: "Pan de Arroz",
    precio: "$5.49",
    volumen: "300g",
    stock: 18,
    descripcion:
      "Horneado lento con doble proporción de cuajada campesina fresca del día y un delicado toque de mantequilla pura.",
    imagen: panArrozImg,
  },
  {
    id: 3,
    nombre: "Bocados Dorados de Arroz y Queso",
    categoria: "Especialidades",
    precio: "$4.49",
    volumen: "220g",
    stock: 22,
    descripcion:
      "Porciones pequeñas y esponjosas con superficie tostada, pensadas para acompañar el café de la tarde.",
    imagen: bocadosImg,
  },
  {
    id: 4,
    nombre: "Almojábana Artesanal de Horno",
    categoria: "Tradicional",
    precio: "$5.99",
    volumen: "320g",
    stock: 20,
    descripcion:
      "Textura suave y tibia por dentro con aroma lácteo auténtico, elaborada en lotes frescos desde la madrugada.",
    imagen: canastaImg,
  },
  {
    id: 5,
    nombre: "Pan de Masa Madre Rústico",
    categoria: "Especialidades",
    precio: "$6.99",
    volumen: "500g",
    stock: 14,
    descripcion:
      "Fermentación lenta natural de 24 horas que ofrece una corteza caramelizada y una miga húmeda y aromática.",
    imagen: hogazaImg,
  },
  {
    id: 6,
    nombre: "Caja Degustación Familia ROZVI",
    categoria: "Tradicional",
    precio: "$14.99",
    volumen: "900g",
    stock: 12,
    descripcion:
      "Selección variada con roscas tradicionales, pan campesino y bocados horneados del día para compartir en la mesa.",
    imagen: horneadoImg,
  },
];

const parsearPrecio = (valor) => {
  const num = Number(
    String(valor ?? "0")
      .replace(/[^0-9.,-]/g, "")
      .replace(",", ".")
  );
  return Number.isFinite(num) ? num : 0;
};

const Malla = () => {
  const backend_url =
    import.meta.env.VITE_BACKEND_URL ||
    import.meta.env.VITE_API_URL ||
    "http://localhost:8000";

  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [categorias, setCategorias] = useState([]);
  const [orden, setOrden] = useState("destacados");
  const [pandearroz, setPandearroz] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [precioMax, setPrecioMax] = useState(null);

  useEffect(() => {
    let cancelado = false;

    const obtenerDatos = async () => {
      try {
        const respuesta = await fetch(`${backend_url}/crud/productos/`);
        if (!respuesta.ok) return;
        const datos = await respuesta.json();
        const lista = Array.isArray(datos)
          ? datos
          : Array.isArray(datos?.data)
            ? datos.data
            : [];

        if (!cancelado) {
          setPandearroz(lista);
        }
      } catch {
        // Si el backend no responde, se muestra el catálogo local con fotos reales
      } finally {
        if (!cancelado) {
          setCargando(false);
        }
      }
    };

    obtenerDatos();
    return () => {
      cancelado = true;
    };
  }, [backend_url]);

  const listaProductos = useMemo(() => {
    if (pandearroz.length === 0) {
      return productosLocales;
    }

    return pandearroz.map((producto, index) => {
      const plantilla = productosLocales[index % productosLocales.length];
      const precioFormateado =
        typeof producto.precio === "number"
          ? `$${producto.precio.toFixed(2)}`
          : (producto.precio ?? plantilla.precio);

      return {
        ...plantilla,
        ...producto,
        precio: precioFormateado,
        categoria: producto.categoria || plantilla.categoria,
        descripcion: producto.descripcion || plantilla.descripcion,
        stock:
          typeof producto.stock === "number"
            ? producto.stock
            : plantilla.stock,
        volumen:
          producto.stock != null
            ? `${producto.stock} disponibles`
            : plantilla.volumen,
        imagen: plantilla.imagen,
      };
    });
  }, [pandearroz]);

  const todasCategorias = useMemo(
    () => [...new Set(listaProductos.map((p) => p.categoria).filter(Boolean))],
    [listaProductos]
  );

  const precioMaximoCatalogo = useMemo(() => {
    const maxReal = listaProductos.reduce(
      (max, p) => Math.max(max, parsearPrecio(p.precio)),
      0
    );
    return maxReal > 0 ? Math.ceil(maxReal) : 20;
  }, [listaProductos]);

  // Inicializar o reajustar el tope del slider cuando cargan los productos
  useEffect(() => {
    setPrecioMax((prev) => {
      if (prev === null || prev > precioMaximoCatalogo) {
        return precioMaximoCatalogo;
      }
      return prev;
    });
  }, [precioMaximoCatalogo]);

  const precioFiltroActual = precioMax ?? precioMaximoCatalogo;

  const productosFiltrados = useMemo(() => {
    const filtrados = listaProductos.filter((p) => {
      const precio = parsearPrecio(p.precio);
      const q = busqueda.trim().toLowerCase();
      const coincideNombre =
        !q ||
        p.nombre.toLowerCase().includes(q) ||
        (p.descripcion && p.descripcion.toLowerCase().includes(q));
      const coincideCategoria =
        categorias.length === 0 || categorias.includes(p.categoria);
      const coincidePrecio = precio <= precioFiltroActual;
      return coincideNombre && coincideCategoria && coincidePrecio;
    });

    if (orden === "precio-asc") {
      return [...filtrados].sort(
        (a, b) => parsearPrecio(a.precio) - parsearPrecio(b.precio)
      );
    }
    if (orden === "precio-desc") {
      return [...filtrados].sort(
        (a, b) => parsearPrecio(b.precio) - parsearPrecio(a.precio)
      );
    }
    return filtrados;
  }, [listaProductos, busqueda, categorias, precioFiltroActual, orden]);

  const usarBento =
    !busqueda.trim() &&
    categorias.length === 0 &&
    precioFiltroActual >= precioMaximoCatalogo &&
    orden === "destacados" &&
    productosFiltrados.length >= 4;

  const obtenerVarianteBento = (index) => {
    if (!usarBento) return "standard";
    const pos = index % 6;
    if (pos === 0) return "featured-wide";
    if (pos === 3) return "dark";
    if (pos === 5) return "panoramic";
    return "standard";
  };

  const limpiarTodosLosFiltros = () => {
    setBusqueda("");
    setCategorias([]);
    setPrecioMax(precioMaximoCatalogo);
    setOrden("destacados");
  };

  return (
    <section className="malla-section" aria-label="Catálogo de productos">
      <div className="malla-layout">
        <FiltrosSidebar
          busqueda={busqueda}
          setBusqueda={setBusqueda}
          categorias={categorias}
          setCategorias={setCategorias}
          precioMax={precioFiltroActual}
          setPrecioMax={setPrecioMax}
          precioMaximoCatalogo={precioMaximoCatalogo}
          todasCategorias={todasCategorias}
          onLimpiar={limpiarTodosLosFiltros}
        />

        <div className="malla-container">
          {/* Barra superior de resultados y ordenamiento */}
          <div className="malla-toolbar">
            <div className="malla-count">
              <LayoutGrid size={16} strokeWidth={2.2} />
              <span>
                Mostrando <strong>{productosFiltrados.length}</strong>{" "}
                {productosFiltrados.length === 1 ? "producto" : "productos"}
              </span>
            </div>

            <label className="malla-sort">
              <ArrowUpDown size={15} strokeWidth={2.2} />
              <span className="malla-sort-label">Ordenar:</span>
              <select
                value={orden}
                onChange={(e) => setOrden(e.target.value)}
                aria-label="Ordenar productos"
              >
                <option value="destacados">Destacados</option>
                <option value="precio-asc">Menor precio</option>
                <option value="precio-desc">Mayor precio</option>
              </select>
            </label>
          </div>

          {cargando ? (
            <div className="malla-state-card">
              <p>Cargando productos frescos del horno...</p>
            </div>
          ) : productosFiltrados.length === 0 ? (
            <div className="malla-state-card">
              <span className="malla-empty-icon">
                <PackageOpen size={28} />
              </span>
              <h3>No encontramos productos con esos filtros</h3>
              <p>Prueba ajustando el rango de precio o quitando categorías.</p>
              <button
                type="button"
                className="malla-reset-btn"
                onClick={limpiarTodosLosFiltros}
              >
                Restablecer filtros
              </button>
            </div>
          ) : (
            <div
              className={`product-grid-container ${
                usarBento ? "is-bento" : "is-filtered"
              }`}
            >
              {productosFiltrados.map((producto, index) => (
                <ProductCard
                  key={producto.id}
                  producto={producto}
                  bentoVariant={obtenerVarianteBento(index)}
                  onVerDetalle={setProductoSeleccionado}
                />
              ))}
            </div>
          )}

          <Modal
            key={productoSeleccionado?.id || "vacio"}
            producto={productoSeleccionado}
            onClose={() => setProductoSeleccionado(null)}
          />
        </div>
      </div>
    </section>
  );
};

export default Malla;
