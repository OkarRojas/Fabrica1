import React from "react";
import "./bloques.css";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Compass,
  Store,
  Truck,
  Wheat,
  Sparkles,
  Flame,
  ArrowUpRight,
} from "lucide-react";
import roscaImg from "../../assets/Fondo1.jpg";
import panArrozImg from "../../assets/Fondo2.jpg";
import horneadoImg from "../../assets/Fondo3.jpg";

const ingredientesTags = [
  "Harina de arroz selecto",
  "Cuajada fresca campesina",
  "Mantequilla pura",
  "Sal mineral",
  "Fermento natural",
];

const hitosRecorrido = [
  { anio: "1990", texto: "Primer horno artesanal familiar" },
  { anio: "2008", texto: "Perfeccionamiento de la rosca tradicional" },
  { anio: "Hoy", texto: "Presencia regional y envíos frescos diarios" },
];

const Bloques = () => {
  return (
    <section className="bento-section" aria-labelledby="bento-main-heading">
      <div className="bento-container">
        <header className="bento-header">
          <span className="bento-eyebrow">
            <Sparkles size={14} />
            <span>Nuestra Esencia</span>
          </span>
          <h2 id="bento-main-heading" className="bento-main-title">
            Tradición que se hornea a fuego lento
          </h2>
          <p className="bento-main-subtitle">
            Haz clic en cada bloque para explorar a fondo nuestra historia,
            nuestros ingredientes y dónde encontrarnos.
          </p>
        </header>

        <div className="bento-grid">
          {/* 1. HISTORIA */}
          <Link
            to="/historia"
            className="bento-card bento-historia theme-dark"
            aria-label="Ver más sobre Historia"
          >
            <img
              src={roscaImg}
              alt="Roscas artesanales de pan de arroz ROZVI"
              className="bento-bg-img"
              loading="lazy"
            />
            <div className="bento-bg-overlay" />

            <div className="bento-card-content">
              <div className="bento-card-top">
                <span className="bento-icon-box">
                  <BookOpen size={18} />
                </span>
                <div className="bento-top-right">
                  <span className="bento-tag">Desde 1990</span>
                  <span className="bento-open-arrow">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>

              <div className="bento-card-bottom">
                <h3 className="bento-title">Historia</h3>
                <p className="bento-text">
                  Nacimos como un taller familiar apasionado por preservar el
                  auténtico sabor casero. Más de tres décadas después, seguimos
                  amasando cada lote con la misma calidez y respeto por el horno.
                </p>
                <span className="bento-read-more">
                  <span>Conocer nuestra historia</span>
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </div>
          </Link>

          {/* 2. HISTORIA DEL PAN DE ARROZ */}
          <Link
            to="/historia-pan-de-arroz"
            className="bento-card bento-pan-arroz theme-light"
            aria-label="Ver más sobre Historia del pan de arroz"
          >
            <div className="bento-media-frame">
              <img
                src={panArrozImg}
                alt="Pan de arroz tradicional recién horneado"
                className="bento-media-img"
                loading="lazy"
              />
              <span className="bento-floating-pill">
                <Flame size={13} />
                <span>Patrimonio Llanero</span>
              </span>
            </div>

            <div className="bento-card-body">
              <div>
                <h3 className="bento-title">Historia del pan de arroz</h3>
                <p className="bento-text" style={{ marginTop: "0.55rem" }}>
                  Emblema gastronómico de los Llanos Orientales, nació del
                  encuentro entre los cultivos arroceros del piedemonte y la
                  tradición quesera de los hatos.
                </p>
              </div>

              <span className="bento-inline-cta">
                <span>Descubrir su origen</span>
                <ArrowUpRight size={16} />
              </span>
            </div>
          </Link>

          {/* 3. RECORRIDO */}
          <Link
            to="/recorrido"
            className="bento-card bento-recorrido theme-light"
            aria-label="Ver más sobre Recorrido"
          >
            <div className="bento-card-top">
              <span className="bento-icon-box">
                <Compass size={18} />
              </span>
              <div className="bento-top-right">
                <span className="bento-tag-subtle">Evolución</span>
                <span className="bento-open-arrow">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </div>

            <h3 className="bento-title">Recorrido</h3>

            <ul className="bento-timeline">
              {hitosRecorrido.map((hito) => (
                <li key={hito.anio} className="bento-timeline-item">
                  <span className="bento-timeline-year">{hito.anio}</span>
                  <span className="bento-timeline-desc">{hito.texto}</span>
                </li>
              ))}
            </ul>
          </Link>

          {/* 4. TIENDAS */}
          <Link
            to="/tiendas"
            className="bento-card bento-tiendas theme-gold"
            aria-label="Ver más sobre Tiendas"
          >
            <div className="bento-card-top">
              <span className="bento-icon-box-dark">
                <Store size={18} />
              </span>
              <div className="bento-top-right">
                <span className="bento-stat-pill">Puntos directos</span>
                <span className="bento-open-arrow">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </div>

            <div className="bento-card-bottom">
              <h3 className="bento-title">Tiendas</h3>
              <p className="bento-text">
                Visítanos en Villavicencio y conoce nuestras sedes, horarios y
                atención directa.
              </p>
            </div>
          </Link>

          {/* 5. INGREDIENTES */}
          <Link
            to="/ingredientes"
            className="bento-card bento-ingredientes theme-light"
            aria-label="Ver más sobre Ingredientes"
          >
            <div className="bento-card-top">
              <span className="bento-icon-box">
                <Wheat size={18} />
              </span>
              <div className="bento-top-right">
                <span className="bento-tag-subtle">100% Naturales</span>
                <span className="bento-open-arrow">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </div>

            <h3 className="bento-title">Ingredientes</h3>
            <p className="bento-text">
              Sin conservantes artificiales: solo materias primas puras que
              honran la receta original.
            </p>

            <div className="bento-chips">
              {ingredientesTags.map((item) => (
                <span key={item} className="bento-chip">
                  {item}
                </span>
              ))}
            </div>
          </Link>

          {/* 6. HISTORIA DE LOS INGREDIENTES */}
          <Link
            to="/historia-ingredientes"
            className="bento-card bento-historia-ing theme-dark"
            aria-label="Ver más sobre Historia de los ingredientes"
          >
            <img
              src={horneadoImg}
              alt="Horneado tradicional de nuestros ingredientes"
              className="bento-bg-img bento-bg-img-soft"
              loading="lazy"
            />
            <div className="bento-bg-overlay bento-bg-overlay-strong" />

            <div className="bento-card-content">
              <div className="bento-card-top">
                <span className="bento-icon-box">
                  <Sparkles size={18} />
                </span>
                <div className="bento-top-right">
                  <span className="bento-tag">Origen Local</span>
                  <span className="bento-open-arrow">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>

              <div className="bento-card-bottom">
                <h3 className="bento-title">Historia de los ingredientes</h3>
                <p className="bento-text">
                  Cada grano de arroz proviene de tierras fértiles de
                  piedemonte y nuestra cuajada llega fresca desde fincas
                  campesinas aliadas.
                </p>
              </div>
            </div>
          </Link>

          {/* 7. DISTRIBUIDORES */}
          <Link
            to="/distribuidores"
            className="bento-card bento-distribuidores theme-light"
            aria-label="Ver más sobre Distribuidores"
          >
            <div className="bento-card-top">
              <span className="bento-icon-box">
                <Truck size={18} />
              </span>
              <div className="bento-top-right">
                <span className="bento-tag-subtle">Aliados</span>
                <span className="bento-open-arrow">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </div>

            <div className="bento-card-bottom">
              <h3 className="bento-title">Distribuidores</h3>
              <p className="bento-text">
                Abastecemos cafés, mercados gourmet y hoteles con entregas
                puntuales.
              </p>

              <span className="bento-inline-cta">
                <span>Ver programa B2B</span>
                <ArrowUpRight size={16} />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Bloques;
