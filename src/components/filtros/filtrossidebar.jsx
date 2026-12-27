import React from "react";
import { SlidersHorizontal, Search, RotateCcw } from "lucide-react";
import "./filtros.css";

const FiltrosSidebar = ({
  busqueda,
  setBusqueda,
  categorias,
  setCategorias,
  precioMax,
  setPrecioMax,
  precioMaximoCatalogo = 100,
  todasCategorias = [],
  onLimpiar,
}) => {
  const toggleCategoria = (cat) => {
    setCategorias((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const limpiarFiltros = () => {
    if (onLimpiar) {
      onLimpiar();
      return;
    }
    setBusqueda("");
    setCategorias([]);
    setPrecioMax(precioMaximoCatalogo);
  };

  const hayFiltrosActivos =
    busqueda.trim() !== "" ||
    categorias.length > 0 ||
    precioMax < precioMaximoCatalogo;

  return (
    <aside className="filtros-sidebar" aria-label="Filtros del catálogo">
      <div className="filtros-header">
        <h3>
          <SlidersHorizontal size={17} strokeWidth={2.3} />
          <span>Filtros</span>
        </h3>
        <button
          type="button"
          className={`filtros-limpiar ${hayFiltrosActivos ? "is-active" : ""}`}
          onClick={limpiarFiltros}
        >
          <RotateCcw size={13} strokeWidth={2.4} />
          <span>Limpiar</span>
        </button>
      </div>

      {/* Búsqueda */}
      <div className="filtros-seccion">
        <label htmlFor="filtros-busqueda" className="filtros-label">
          Buscar
        </label>
        <div className="filtros-search-wrap">
          <Search size={15} className="filtros-search-icon" />
          <input
            id="filtros-busqueda"
            type="text"
            className="filtros-input"
            placeholder="Ej: Pan de arroz..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
      </div>

      {/* Categorías en chips */}
      {todasCategorias.length > 0 && (
        <div className="filtros-seccion">
          <span className="filtros-label">Categoría</span>
          <div className="filtros-chips">
            {todasCategorias.map((cat) => {
              const activa = categorias.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategoria(cat)}
                  className={`filtros-cat-chip ${activa ? "is-active" : ""}`}
                  aria-pressed={activa}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Precio máximo dinámico */}
      <div className="filtros-seccion filtros-seccion-last">
        <div className="filtros-price-row">
          <label htmlFor="filtros-precio" className="filtros-label">
            Precio máximo
          </label>
          <strong className="filtros-price-value">
            ${Number(precioMax).toFixed(0)}
          </strong>
        </div>
        <input
          id="filtros-precio"
          type="range"
          min="0"
          max={precioMaximoCatalogo}
          step="0.5"
          value={precioMax}
          onChange={(e) => setPrecioMax(parseFloat(e.target.value))}
          className="filtros-slider"
        />
        <div className="filtros-slider-labels">
          <span>$0</span>
          <span>${Number(precioMaximoCatalogo).toFixed(0)}</span>
        </div>
      </div>
    </aside>
  );
};

export default FiltrosSidebar;
