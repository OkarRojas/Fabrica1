import React from "react";
import { Link, Navigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import {
  SECCIONES_BENTO,
  LISTA_SECCIONES_BENTO,
} from "./seccionesData.js";
import "./seccionDetalle.css";

const SeccionDetalle = ({ seccionKey }) => {
  const data = SECCIONES_BENTO[seccionKey];

  if (!data) {
    return <Navigate to="/" replace />;
  }

  const otrasSecciones = LISTA_SECCIONES_BENTO.filter(
    (item) => item.slug !== data.slug
  );

  return (
    <div className="detalle-page">
      {/* Hero Editorial en Carbón Profundo (#1A1817) */}
      <section className="detalle-hero">
        <img
          src={data.imagenHero}
          alt={data.titulo}
          className="detalle-hero-img"
        />
        <div className="detalle-hero-overlay" />

        <div className="detalle-hero-inner">
          <Link to="/" className="detalle-back-pill">
            <ArrowLeft size={16} />
            <span>Volver al inicio</span>
          </Link>

          <span className="detalle-eyebrow">
            <Sparkles size={14} />
            <span>{data.eyebrow}</span>
          </span>

          <h1 className="detalle-hero-title">{data.titulo}</h1>
          <p className="detalle-hero-subtitle">{data.subtitulo}</p>
        </div>
      </section>

      {/* Franja de métricas clave */}
      {data.metricas?.length > 0 && (
        <section className="detalle-metrics-wrap" aria-label="Datos destacados">
          <div className="detalle-metrics-grid">
            {data.metricas.map((m) => (
              <div key={m.etiqueta} className="detalle-metric-card">
                <span className="detalle-metric-value">{m.valor}</span>
                <span className="detalle-metric-label">{m.etiqueta}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contenido principal ampliable */}
      <div className="detalle-content-container">
        {data.cita && (
          <blockquote className="detalle-quote">{data.cita}</blockquote>
        )}

        {/* Línea de tiempo (si la sección define lineaTiempo, p. ej. Recorrido) */}
        {data.lineaTiempo?.length > 0 && (
          <section className="detalle-timeline-section">
            <h2 className="detalle-section-heading">Etapas de nuestra historia</h2>
            <div className="detalle-timeline-list">
              {data.lineaTiempo.map((item) => (
                <article key={item.anio} className="detalle-timeline-card">
                  <span className="detalle-timeline-badge">{item.anio}</span>
                  <div className="detalle-timeline-body">
                    <h3>{item.titulo}</h3>
                    <p>{item.descripcion}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Bloques editoriales de lectura */}
        {data.bloques?.length > 0 && (
          <div className="detalle-articles">
            {data.bloques.map((bloque) => (
              <article key={bloque.titulo} className="detalle-article-card">
                <h2>{bloque.titulo}</h2>
                {bloque.parrafos.map((parrafo, idx) => (
                  <p key={idx}>{parrafo}</p>
                ))}
              </article>
            ))}
          </div>
        )}

        {/* Tarjetas temáticas (Pilares / Tiendas / Ingredientes / Pasos B2B) */}
        {data.tarjetas?.length > 0 && (
          <section className="detalle-cards-section">
            {data.tarjetasTitulo && (
              <h2 className="detalle-section-heading">{data.tarjetasTitulo}</h2>
            )}
            <div className="detalle-cards-grid">
              {data.tarjetas.map((card) => (
                <article key={card.titulo} className="detalle-feature-card">
                  <span className="detalle-feature-tag">{card.etiqueta}</span>
                  <h3>{card.titulo}</h3>
                  <p>{card.descripcion}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Mapa interactivo (exclusivo para secciones con ubicación física como Tiendas) */}
        {data.mapaEmbed && (
          <section className="detalle-map-section">
            <div className="detalle-map-header">
              <h2 className="detalle-section-heading" style={{ marginBottom: "0.35rem" }}>
                {data.mapaEmbed.titulo}
              </h2>
              <p className="detalle-map-address">{data.mapaEmbed.direccion}</p>
            </div>
            <div className="detalle-map-frame">
              <iframe
                title={data.mapaEmbed.titulo}
                src={data.mapaEmbed.url}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </section>
        )}

        {/* Bloque de llamada a la acción */}
        <section className="detalle-cta-banner">
          <div className="detalle-cta-copy">
            <h2>¿Listo para disfrutar el sabor artesanal de ROZVI?</h2>
            <p>
              Horneamos todos los días con ingredientes 100% naturales para
              llevarte frescura auténtica.
            </p>
          </div>
          <div className="detalle-cta-buttons">
            {data.ctaPrimario && (
              <Link to={data.ctaPrimario.ruta} className="detalle-btn-primary">
                <span>{data.ctaPrimario.texto}</span>
                <ArrowRight size={17} />
              </Link>
            )}
            {data.ctaSecundario && (
              <Link
                to={data.ctaSecundario.ruta}
                className="detalle-btn-secondary"
              >
                <span>{data.ctaSecundario.texto}</span>
              </Link>
            )}
          </div>
        </section>

        {/* Navegador cruzado hacia las demás secciones del Bento */}
        <section className="detalle-explore-more">
          <h2 className="detalle-section-heading">Explorar otras secciones</h2>
          <div className="detalle-explore-grid">
            {otrasSecciones.map((sec) => (
              <Link
                key={sec.slug}
                to={sec.ruta}
                className="detalle-explore-card"
              >
                <div>
                  <span className="detalle-explore-eyebrow">{sec.eyebrow}</span>
                  <h3>{sec.titulo}</h3>
                </div>
                <span className="detalle-explore-arrow">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default SeccionDetalle;
