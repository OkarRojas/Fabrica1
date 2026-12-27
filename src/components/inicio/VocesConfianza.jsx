import React from "react";
import {
  Star,
  Clock,
  ShieldCheck,
  Leaf,
  Flame,
  Quote,
} from "lucide-react";
import "./inicioSecciones.css";

const garantias = [
  {
    icono: Flame,
    titulo: "Horneado cada mañana",
    detalle: "Lotes frescos todos los días desde las 6:00 AM.",
  },
  {
    icono: Clock,
    titulo: "Entrega ágil < 2 horas",
    detalle: "Despachos rápidos para que llegue fresco a tu mesa.",
  },
  {
    icono: Leaf,
    titulo: "100% Natural",
    detalle: "Sin conservantes ni aditivos artificiales.",
  },
  {
    icono: ShieldCheck,
    titulo: "Compra protegida",
    detalle: "Pagos en línea seguros con Mercado Pago.",
  },
];

const testimonios = [
  {
    nombre: "Camila Restrepo",
    ubicacion: "Villavicencio · Cliente frecuente",
    favorito: "Rosca Tradicional",
    texto:
      "El sabor a cuajada fresca y lo crujiente que llega es incomparable. Se volvió infaltable todos los domingos con el café de la mañana en casa.",
  },
  {
    nombre: "Andrés Morales",
    ubicacion: "Café de Especialidad · Aliado",
    favorito: "Línea Institucional",
    texto:
      "Nuestros clientes siempre preguntan de dónde es el pan de arroz. La consistencia de cada lote y la puntualidad de ROZVI han elevado nuestra vitrina.",
  },
  {
    nombre: "Laura Mendoza",
    ubicacion: "Pedido en línea",
    favorito: "Pan Campesino",
    texto:
      "Pedí por la página para una reunión familiar y en menos de hora y media ya estaba en la puerta, todavía tibio y con un aroma espectacular.",
  },
];

const VocesConfianza = () => {
  return (
    <section className="voces-section" aria-labelledby="voces-heading">
      <div className="inicio-shell">
        {/* Franja de garantías en Carbón Profundo */}
        <div className="trust-strip" aria-label="Garantías ROZVI">
          {garantias.map((g) => {
            const Icon = g.icono;
            return (
              <div key={g.titulo} className="trust-item">
                <span className="trust-icon">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="trust-title">{g.titulo}</h3>
                  <p className="trust-desc">{g.detalle}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Encabezado de reseñas */}
        <header className="inicio-section-header voces-header">
          <span className="inicio-eyebrow-light">
            <Quote size={14} />
            <span>Voces en Nuestra Mesa</span>
          </span>
          <h2 id="voces-heading" className="inicio-title-light">
            Lo que dicen quienes nos eligen
          </h2>
          <p className="inicio-subtitle-light">
            Familias, amantes del buen café y negocios aliados que comparten
            nuestra pasión por el pan bien hecho.
          </p>
        </header>

        {/* Tarjetas de testimonios */}
        <div className="voces-grid">
          {testimonios.map((t) => (
            <article key={t.nombre} className="voz-card">
              <div className="voz-stars" aria-label="Calificación 5 de 5 estrellas">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill="#F2B84B"
                    color="#D98A1C"
                  />
                ))}
              </div>

              <p className="voz-quote">“{t.texto}”</p>

              <div className="voz-author-row">
                <span className="voz-avatar">{t.nombre.charAt(0)}</span>
                <div className="voz-author-meta">
                  <strong className="voz-name">{t.nombre}</strong>
                  <span className="voz-role">{t.ubicacion}</span>
                </div>
                <span className="voz-fav-tag">{t.favorito}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VocesConfianza;
