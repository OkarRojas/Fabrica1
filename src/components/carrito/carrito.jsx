import React from "react";
import "./carrito.css";
import { useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Wheat,
} from "lucide-react";
import { useCarrito } from "../context/CarritoContext";

const Carrito = () => {
  const navigate = useNavigate();

  const {
    items,
    eliminarItem,
    sumarUnidad,
    restarUnidad,
    total,
    carritoAbierto,
    setCarritoAbierto,
  } = useCarrito();

  const handleIrACheckout = () => {
    setCarritoAbierto(false);
    navigate("/checkout");
  };

  return (
    <>
      {carritoAbierto && (
        <div
          className="carrito-overlay"
          onClick={() => setCarritoAbierto(false)}
        />
      )}

      <aside
        className={`carrito-aside ${carritoAbierto ? "abierto" : ""}`}
        aria-label="Carrito de compras"
      >
        <div className="carrito-header">
          <div className="carrito-header-left">
            <span className="carrito-icon-box">
              <ShoppingBag size={20} />
            </span>
            <h2 className="carrito-titulo">Tu carrito</h2>
            {items.length > 0 && (
              <span className="carrito-count-badge">{items.length}</span>
            )}
          </div>
          <button
            type="button"
            className="carrito-cerrar"
            onClick={() => setCarritoAbierto(false)}
            aria-label="Cerrar carrito"
          >
            <X size={20} />
          </button>
        </div>

        <div className="carrito-lista">
          {items.length === 0 ? (
            <div className="carrito-vacio">
              <div className="carrito-vacio-icon">
                <Wheat size={34} />
              </div>
              <p className="carrito-vacio-texto">Tu carrito está vacío</p>
              <p className="carrito-vacio-sub">
                Explora nuestro catálogo y agrega pan recién horneado.
              </p>
              <button
                type="button"
                className="carrito-vacio-btn"
                onClick={() => {
                  setCarritoAbierto(false);
                  navigate("/productos");
                }}
              >
                Ver productos
              </button>
            </div>
          ) : (
            items.map((item) => {
              const subtotal = (
                parseFloat(String(item.precio).replace("$", "")) * item.cantidad
              ).toFixed(2);

              return (
                <div key={item.id} className="carrito-item">
                  <img
                    src={item.imagen}
                    alt={item.nombre}
                    className="carrito-item-img"
                  />

                  <div className="carrito-item-body">
                    <div className="carrito-item-top">
                      <div>
                        <p className="carrito-item-nombre">{item.nombre}</p>
                        <p className="carrito-item-volumen">{item.volumen}</p>
                      </div>
                      <button
                        type="button"
                        className="carrito-item-eliminar"
                        onClick={() => eliminarItem(item.id)}
                        aria-label={`Eliminar ${item.nombre}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="carrito-item-bottom">
                      <div className="carrito-item-controles">
                        <button
                          type="button"
                          className="carrito-ctrl-btn"
                          onClick={() => restarUnidad(item.id)}
                          aria-label="Disminuir cantidad"
                        >
                          <Minus size={13} strokeWidth={2.6} />
                        </button>
                        <span className="carrito-ctrl-valor">
                          {item.cantidad}
                        </span>
                        <button
                          type="button"
                          className="carrito-ctrl-btn"
                          onClick={() => sumarUnidad(item.id)}
                          aria-label="Aumentar cantidad"
                        >
                          <Plus size={13} strokeWidth={2.6} />
                        </button>
                      </div>

                      <p className="carrito-item-precio">${subtotal}</p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="carrito-footer">
            <div className="carrito-total-row">
              <span className="carrito-total-label">Total estimado</span>
              <span className="carrito-total-valor">${total}</span>
            </div>
            <button
              type="button"
              className="carrito-btn-pedir"
              onClick={handleIrACheckout}
            >
              <span>Finalizar pedido</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default Carrito;
