import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  Send,
  CheckCircle2,
  ArrowUpRight,
  Store,
  Truck,
  MessageSquare,
} from "lucide-react";
import heroBg from "../../assets/Fondo2.jpg";
import "./contactform.css";

const motivos = [
  "Pedido especial",
  "Distribuidores",
  "Sugerencia",
  "Atención al cliente",
];

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    numero: "",
    motivo: motivos[0],
    message: "",
  });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (enviado) setEnviado(false);
  };

  const handleSelectMotivo = (motivo) => {
    setFormData((prev) => ({ ...prev, motivo }));
    if (enviado) setEnviado(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
    setFormData({
      name: "",
      email: "",
      numero: "",
      motivo: motivos[0],
      message: "",
    });
  };

  return (
    <div className="contact-page">
      {/* Encabezado editorial en Carbón profundo (#1A1817) */}
      <section className="contact-hero">
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          className="contact-hero-bg"
        />
        <div className="contact-hero-overlay" />

        <div className="contact-hero-inner">
          <span className="contact-hero-badge">
            <MessageSquare size={14} strokeWidth={2.4} />
            <span>Atención cercana</span>
          </span>
          <h1>Contáctanos</h1>
          <p>
            La opinión y satisfacción de nuestros clientes es nuestra prioridad.
            Cuéntanos cómo podemos ayudarte o cotiza tu pedido especial.
          </p>
        </div>
      </section>

      {/* Bento Grid principal sobre fondo Hueso Tostado (#DFD6C7) */}
      <section className="contact-section">
        <div className="contact-container">
          {/* Columna izquierda: información de contacto y accesos rápidos */}
          <div className="contact-left-stack">
            <div className="contact-info-card">
              <div className="contact-info-header">
                <span className="contact-card-eyebrow">Canales directos</span>
                <h2>Hablemos de pan fresco</h2>
                <p>
                  Visítanos en nuestra tienda o escríbenos para pedidos
                  familiares, eventos y alianzas comerciales.
                </p>
              </div>

              <ul className="contact-details-list">
                <li className="contact-detail-item">
                  <span className="contact-detail-icon">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <span className="contact-detail-label">Dirección</span>
                    <p>Carrera 12 #21-06 · C.C. Arboletes</p>
                    <p className="contact-detail-sub">Villavicencio, Meta</p>
                  </div>
                </li>

                <li className="contact-detail-item">
                  <span className="contact-detail-icon">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="contact-detail-label">Teléfono</span>
                    <p>705-742-3221</p>
                  </div>
                </li>

                <li className="contact-detail-item">
                  <span className="contact-detail-icon">
                    <Mail size={18} />
                  </span>
                  <div>
                    <span className="contact-detail-label">Correo</span>
                    <p>contacto@rozvi.com</p>
                  </div>
                </li>

                <li className="contact-detail-item">
                  <span className="contact-detail-icon">
                    <Clock size={18} />
                  </span>
                  <div>
                    <span className="contact-detail-label">Horarios</span>
                    <p>Lun – Vie: 6:00 AM – 10:00 PM</p>
                    <p className="contact-detail-sub">
                      Sáb: 6:00 AM – 12:00 AM · Dom: 7:00 AM – 9:00 PM
                    </p>
                  </div>
                </li>
              </ul>

              <div className="contact-social-wrap">
                <span className="contact-social-label">Síguenos en redes</span>
                <div className="contact-social">
                  <a
                    href="#facebook"
                    className="contact-social-link"
                    aria-label="Facebook"
                    onClick={(e) => e.preventDefault()}
                  >
                    <svg
                      className="contact-icon"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M13.5 8.25h2.1V5.1h-2.47c-3.01 0-4.53 1.8-4.53 4.58v2.06H6v3.03h2.6V21h3.2v-6.23h2.7l.42-3.03h-3.12V9.9c0-1 .28-1.65 1.7-1.65Z" />
                    </svg>
                  </a>

                  <a
                    href="#instagram"
                    className="contact-social-link"
                    aria-label="Instagram"
                    onClick={(e) => e.preventDefault()}
                  >
                    <svg
                      className="contact-icon"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M7.2 2h9.6A5.2 5.2 0 0 1 22 7.2v9.6a5.2 5.2 0 0 1-5.2 5.2H7.2A5.2 5.2 0 0 1 2 16.8V7.2A5.2 5.2 0 0 1 7.2 2Zm0 1.8A3.4 3.4 0 0 0 3.8 7.2v9.6a3.4 3.4 0 0 0 3.4 3.4h9.6a3.4 3.4 0 0 0 3.4-3.4V7.2a3.4 3.4 0 0 0-3.4-3.4H7.2Zm10.05 1.4a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
                    </svg>
                  </a>

                  <a
                    href="#x"
                    className="contact-social-link"
                    aria-label="X"
                    onClick={(e) => e.preventDefault()}
                  >
                    <svg
                      className="contact-icon"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-quick-links">
              <Link to="/tiendas" className="contact-quick-card">
                <span className="contact-quick-icon">
                  <Store size={18} />
                </span>
                <div className="contact-quick-copy">
                  <strong>Ver mapa y sedes</strong>
                  <span>Cómo llegar a nuestra tienda</span>
                </div>
                <ArrowUpRight size={17} className="contact-quick-arrow" />
              </Link>

              <Link to="/distribuidores" className="contact-quick-card">
                <span className="contact-quick-icon">
                  <Truck size={18} />
                </span>
                <div className="contact-quick-copy">
                  <strong>¿Tienes un negocio?</strong>
                  <span>Conoce el programa B2B</span>
                </div>
                <ArrowUpRight size={17} className="contact-quick-arrow" />
              </Link>
            </div>
          </div>

          {/* Columna derecha: formulario en Marfil Mate (#F4EFE6) */}
          <div className="contact-form-card">
            <div className="contact-form-header">
              <h2>Envíanos un mensaje</h2>
              <p>
                Completa los campos y nuestro equipo te responderá lo antes
                posible.
              </p>
            </div>

            {enviado && (
              <div className="contact-success-banner" role="status">
                <CheckCircle2 size={18} />
                <span>
                  ¡Gracias por escribirnos! Recibimos tu mensaje y te
                  responderemos muy pronto.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-field">
                <span className="contact-field-label">¿Sobre qué nos escribes?</span>
                <div className="contact-motivos-row">
                  {motivos.map((item) => {
                    const activo = formData.motivo === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => handleSelectMotivo(item)}
                        className={`contact-motivo-chip ${activo ? "is-active" : ""}`}
                        aria-pressed={activo}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="contact-fields-row">
                <div className="contact-field">
                  <label htmlFor="contact-name" className="contact-field-label">
                    Nombre completo
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Ej: Camila Restrepo"
                    value={formData.name}
                    onChange={handleChange}
                    className="contact-input"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label
                    htmlFor="contact-numero"
                    className="contact-field-label"
                  >
                    Teléfono
                  </label>
                  <input
                    id="contact-numero"
                    type="tel"
                    name="numero"
                    placeholder="Ej: 310 000 0000"
                    value={formData.numero}
                    onChange={handleChange}
                    className="contact-input"
                    required
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email" className="contact-field-label">
                  Correo electrónico
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="tucorreo@ejemplo.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="contact-input"
                  required
                />
              </div>

              <div className="contact-field">
                <label
                  htmlFor="contact-message"
                  className="contact-field-label"
                >
                  Mensaje
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Cuéntanos en qué podemos ayudarte..."
                  value={formData.message}
                  onChange={handleChange}
                  className="contact-textarea"
                  required
                />
              </div>

              <button type="submit" className="contact-button">
                <span>Enviar mensaje</span>
                <Send size={16} strokeWidth={2.3} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactForm;
