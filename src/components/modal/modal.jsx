import React, { useState } from "react";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import "./modal.css";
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

const Modal = ({ producto, onClose }) => {
  const [cantidad, setCantidad] = useState(1);
  const { agregarItem } = useCarrito();

  if (!producto) return null;

  const stockDisponible = calcularStockDisponible(producto);
  const hayStock = stockDisponible > 0;

  const disminuir = () => setCantidad((prev) => Math.max(1, prev - 1));

  const incrementar = () => {
    if (!hayStock) return;
    setCantidad((prev) => Math.min(stockDisponible, prev + 1));
  };

  const handleAgregar = () => {
    if (!hayStock) return;
    agregarItem(
      { ...producto, stock: stockDisponible },
      Math.min(cantidad, stockDisponible)
    );
    onClose();
  };

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle de ${producto.nombre}`}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Cerrar detalle"
        >
          <X size={18} strokeWidth={2.4} />
        </button>

        <div className="modal-img-col">
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="modal-img"
          />
        </div>

        <div className="modal-info-col">
          <div className="modal-badges-row">
            {producto.categoria && (
              <span className="modal-categoria">{producto.categoria}</span>
            )}
            <span className="modal-volumen">
              {hayStock ? producto.volumen : "Agotado"}
            </span>
          </div>

          <h2 className="modal-nombre">{producto.nombre}</h2>
          {producto.descripcion && (
            <p className="modal-descripcion">{producto.descripcion}</p>
          )}

          <div className="valor-cantidad">
            <p className="modal-precio">{producto.precio}</p>

            <div className="modal-cantidad">
              <button
                type="button"
                className="modal-ctrl-btn"
                onClick={disminuir}
                disabled={!hayStock || cantidad <= 1}
                aria-label="Disminuir cantidad"
              >
                <Minus size={14} strokeWidth={2.6} />
              </button>
              <span className="modal-ctrl-valor">{cantidad}</span>
              <button
                type="button"
                className="modal-ctrl-btn"
                onClick={incrementar}
                disabled={!hayStock || cantidad >= stockDisponible}
                aria-label="Aumentar cantidad"
              >
                <Plus size={14} strokeWidth={2.6} />
              </button>
            </div>
          </div>

          <button
            type="button"
            className="modal-btn-agregar"
            onClick={handleAgregar}
            disabled={!hayStock}
          >
            <ShoppingBag size={18} strokeWidth={2.2} />
            <span>{hayStock ? "Agregar al carrito" : "Sin stock"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
