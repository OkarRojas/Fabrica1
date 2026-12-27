import React from "react";
import { Coffee, Flame, UtensilsCrossed, Timer, Sparkles } from "lucide-react";
import "./inicioSecciones.css";

const maridajes = [
  {
    icono: Coffee,
    momento: "Al despertar · 6:30 AM",
    titulo: "Café de origen recién filtrado",
    descripcion:
      "Las notas tostadas del grano resaltan el perfil lácteo de la cuajada fresca y el crujiente cálido de la corteza.",
  },
  {
    icono: Flame,
    momento: "Tardes en familia · 4:30 PM",
    titulo: "Chocolate espumoso de cacao",
    descripcion:
      "Un clásico colombiano: el contraste entre el cacao caliente en olleta y la rosca de pan de arroz recién tibia.",
  },
  {
    icono: UtensilsCrossed,
    momento: "Para compartir · Noche",
    titulo: "Tabla campesina, quesos y melao",
    descripcion:
      "Sírvelo junto a quesos semimaduros, mantequilla artesanal o un toque de dulce de guayaba para una mesa inolvidable.",
  },
];

const RitualMesa = () => {
  return (
    <section className="ritual-section" aria-labelledby="ritual-heading">
      <div className="inicio-shell">
        <header className="inicio-section-header">
          <span className="inicio-eyebrow-light">
            <Sparkles size={14} />
            <span>Experiencia Sensorial</span>
          </span>
          <h2 id="ritual-heading" className="inicio-title-light">
            El ritual en tu mesa
          </h2>
          <p className="inicio-subtitle-light">
            Cómo acompañar y conservar nuestras piezas para disfrutar siempre su
            aroma y crocancia como recién salidas del horno.
          </p>
        </header>

        <div className="ritual-grid">
          {maridajes.map((item) => {
            const Icon = item.icono;
            return (
              <article key={item.titulo} className="ritual-card">
                <div className="ritual-card-top">
                  <span className="ritual-icon-box">
                    <Icon size={20} />
                  </span>
                  <span className="ritual-moment">{item.momento}</span>
                </div>
                <h3 className="ritual-card-title">{item.titulo}</h3>
                <p className="ritual-card-desc">{item.descripcion}</p>
              </article>
            );
          })}
        </div>

        {/* Consejo del maestro panadero */}
        <div className="ritual-tip-banner">
          <div className="ritual-tip-icon">
            <Timer size={24} />
          </div>
          <div className="ritual-tip-body">
            <span className="ritual-tip-label">
              Secreto del Maestro Panadero
            </span>
            <h3>Revive el crujiente original en 2 minutos</h3>
            <p>
              Guarda tu pan de arroz en un recipiente hermético en lugar fresco
              y seco. Antes de servir, llévalo al horno precalentado o{" "}
              <strong>air fryer a 180 °C durante 2 a 3 minutos</strong>: su
              corteza volverá a dorarse y recuperará el aroma exacto de la
              primera horneada.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RitualMesa;
