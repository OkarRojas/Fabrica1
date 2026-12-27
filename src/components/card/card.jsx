import React, { useState } from "react";
import { Minus, Plus, ShoppingBag, Check } from "lucide-react";
import "./card.css";
import { useCarrito } from "../context/CarritoContext";

const calcularStockDisponible = (producto) => {
  if (typeof producto.stock === "number") {
    return Math.max(0, producto.stock);
  }
  const parsed = parseInt(String(producto.volumen ?? ""), 10);
  if (!Number.isNaN(parsed) && parsed > 0) {
    return parsed;
  }
  return 20;
};

const ProductCard = ({
  producto,
  bentoVariant = "standard",
  onVerDetalle,
}) => {
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);
  const { agregarItem } = useCarrito();

  const stockDisponible = calcularStockDisponible(producto);
  const hayStock = stockDisponible > 0;
  const esDestacada =
    bentoVariant === "featured-wide" || bentoVariant === "dark";

  const disminuir = (e) => {
    e.stopPropagation();
    setCantidad((prev) => Math.max(1, prev - 1));
  };

  const incrementar = (e) => {
    e.stopPropagation();
    if (!hayStock) return;
    setCantidad((prev) => Math.min(stockDisponible, prev + 1));
  };

  const handleAgregar = (e) => {
    e.stopPropagation();
    if (!hayStock) return;
    const qty = Math.min(cantidad, stockDisponible);
    agregarItem({ ...producto, stock: stockDisponible }, qty);
    setCantidad(1);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 1200);
  };

  const variantClass =
    bentoVariant && bentoVariant !== "standard" ? `bento-${bentoVariant}` : "";

  return (
    <article
      className={`product-card ${variantClass} ${!hayStock ? "is-out-of-stock" : ""}`}
      onClick={() => onVerDetalle && onVerDetalle(producto)}
    >
      {/* Contenedor multimedia */}
      <div className="product-card-media">
        <img
          src={producto.imagen}
          alt={producto.nombre}
          loading="lazy"
          className="product-card-img"
        />

        <div className="product-card-badges">
          {producto.categoria && (
            <span
              className={`product-badge-cat ${esDestacada ? "is-gold" : ""}`}
            >
              {producto.categoria}
            </span>
          )}
          <span className={`product-badge-stock ${!hayStock ? "is-zero" : ""}`}>
            {hayStock ? producto.volumen : "Agotado"}
          </span>
        </div>
      </div>

      {/* Cuerpo */}
      <div className="product-card-content">
        <div className="product-card-info">
          <h3>{producto.nombre}</h3>
          {producto.descripcion && (
            <p className="product-card-desc">{producto.descripcion}</p>
          )}
        </div>

        {/* Pie fijo con precio y controles visibles en desktop y móvil */}
        <div
          className="product-card-footer"
          onClick={(e) => e.stopPropagation()}
        >
          <p className="precio">{producto.precio}</p>

          <div className="product-card-controls">
            <div className="cantidad-selector">
              <button
                type="button"
                className="cantidad-btn"
                onClick={disminuir}
                disabled={!hayStock || cantidad <= 1}
                aria-label="Disminuir cantidad"
              >
                <Minus size={13} strokeWidth={2.6} />
              </button>
              <span className="cantidad-valor">{cantidad}</span>
              <button
                type="button"
                className="cantidad-btn"
                onClick={incrementar}
                disabled={!hayStock || cantidad >= stockDisponible}
                aria-label="Aumentar cantidad"
              >
                <Plus size={13} strokeWidth={2.6} />
              </button>
            </div>

            <button
              type="button"
              className={`agregar-btn ${agregado ? "is-added" : ""}`}
              onClick={handleAgregar}
              disabled={!hayStock}
            >
              {agregado ? (
                <>
                  <Check size={15} strokeWidth={2.6} />
                  <span>Listo</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={15} strokeWidth={2.2} />
                  <span>{hayStock ? "Agregar" : "Agotado"}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
