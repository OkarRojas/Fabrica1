import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import "./inicioSecciones.css";

const preguntas = [
  {
    pregunta: "¿El pan de arroz ROZVI contiene harina de trigo?",
    respuesta:
      "Nuestra receta tradicional de pan de arroz se elabora a base de grano de arroz seleccionado y cuajada fresca campesina, sin añadir harina de trigo, conservando la textura ligera y crujiente propia de la Orinoquía.",
  },
  {
    pregunta: "¿Cuánto tarda la entrega a domicilio y cómo llega empacado?",
    respuesta:
      "Los pedidos locales se despachan de nuestras horneadas del día en un tiempo estimado menor a 2 horas, en empaques que protegen la crocancia y evitan la humedad durante el trayecto.",
  },
  {
    pregunta: "¿Cuántos días se conserva fresco en casa?",
    respuesta:
      "Al no tener conservantes artificiales, recomendamos consumirlo durante los primeros 4 a 5 días guardado en un recipiente hermético fresco y seco, o refrigerado/congelado y regenerado 2–3 minutos a 180 °C.",
  },
  {
    pregunta: "¿Qué medios de pago puedo usar en la página web?",
    respuesta:
      "Procesamos pagos en línea de forma 100% segura a través de Mercado Pago (tarjetas débito, crédito, PSE y billeteras digitales). También puedes consultar el estado de tu orden en la sección Mis Pedidos.",
  },
  {
    pregunta: "¿Atienden pedidos al por mayor para cafés, hoteles o eventos?",
    respuesta:
      "Sí. Contamos con precios preferenciales por volumen y entregas programadas para negocios aliados y eventos familiares o corporativos. Puedes escribirnos desde la sección Contáctanos o Distribuidores.",
  },
];

const PreguntasFrecuentes = () => {
  const [abiertaIdx, setAbiertaIdx] = useState(0);

  const alternar = (idx) => {
    setAbiertaIdx((actual) => (actual === idx ? -1 : idx));
  };

  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <div className="inicio-shell faq-shell">
        <header className="inicio-section-header">
          <span className="inicio-eyebrow-light">
            <HelpCircle size={14} />
            <span>Resolvemos tus dudas</span>
          </span>
          <h2 id="faq-heading" className="inicio-title-light">
            Preguntas frecuentes
          </h2>
          <p className="inicio-subtitle-light">
            Todo lo que necesitas saber sobre nuestros ingredientes, envíos y
            conservación antes de hacer tu pedido.
          </p>
        </header>

        <div className="faq-list">
          {preguntas.map((item, idx) => {
            const estaAbierta = abiertaIdx === idx;
            return (
              <div
                key={item.pregunta}
                className={`faq-item ${estaAbierta ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  className="faq-trigger"
                  onClick={() => alternar(idx)}
                  aria-expanded={estaAbierta}
                >
                  <span>{item.pregunta}</span>
                  <span className="faq-chevron">
                    <ChevronDown size={18} />
                  </span>
                </button>

                <div className="faq-panel">
                  <div className="faq-panel-inner">
                    <p>{item.respuesta}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="faq-contact-note">
          <span>¿Tienes alguna pregunta especial o un pedido para evento?</span>
          <Link to="/contacto" className="faq-contact-btn">
            <MessageCircle size={16} />
            <span>Escríbenos directamente</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PreguntasFrecuentes;
