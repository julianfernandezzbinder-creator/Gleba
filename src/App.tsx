import { useState } from "react";
import Header from "./components/layout/Header";
import Hero from "./components/sections/Hero";
import Footer from "./components/layout/Footer";

const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;
const WHATSAPP_NUMBER = "5491164739883";
const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const whatsappUrl = isMobile
  ? `https://wa.me/${WHATSAPP_NUMBER}`
  : `https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}`;

const projects = [
  {
    title: "SF Entrenamiento Online",
    description: "Venta de cursos online de entrenamiento",
    date: "23/07/2025",
    isoDate: "2025-07-23",
    url: "https://sfentrenamientoonline.com/",
    image: "sf-entrenamiento.webp",
  },
];

const plans = [
  {
    title: "Landing Page",
    price: "Desde: $40.000",
    time: "7–10 días",
    description:
      "Página única diseñada para convertir visitantes en contactos o clientes. Ideal para campañas, servicios específicos o lanzamientos.",
  },
  {
    title: "Web Institucional",
    price: "Desde: $80.000",
    time: "10–21 días",
    description:
      "Sitio web completo para empresas, marcas o profesionales. Transmite confianza, muestra servicios y centraliza la información.",
  },
  {
    title: "E-commerce",
    price: "Desde: $100.000",
    time: "21–30 días",
    description:
      "Tienda online para productos o servicios las 24 hs. Incluye sistema de pagos, integración con Google Maps, gestión de productos y pedidos.",
  },
];

const faqs = [
  {
    question: "¿Cómo funcionan sus métodos de pago?",
    answer:
      "Trabajamos con un anticipo para iniciar y el saldo al finalizar. Coordinamos cada etapa con total transparencia.",
  },
  {
    question: "¿Cuánto demora el desarrollo de una web?",
    answer:
      "Depende del tipo de web: una landing page demora entre 7 y 10 días, una web institucional entre 10 y 21 días, y un e-commerce entre 21 y 30 días.",
  },
  {
    question: "¿La página se adapta a celulares?",
    answer: "Sí. Todas nuestras webs se adaptan a celulares, tablets y computadoras.",
  },
    {
    question: "¿Puedo actualizar el contenido después?",
    answer:
      "Toda modificación realizada luego de finalizada la creación de la página se cobra.",
  },
  {
    // Pendiente: escribir la respuesta propia
    question: "¿Qué necesito para empezar?",
    answer:
      "Cada proyecto se planifica a medida. Contactanos y te enviamos una propuesta clara con tiempos, alcance y próximos pasos.",
  },
];

function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main>
        <Hero />

        <section className="clients" id="clientes">
          <img className="clients__mesh" src={asset("clients-pink-wave.svg")} alt="" />
          <img
            className="clients__mesh clients__mesh--right"
            src={asset("clients-pink-wave-right.svg")}
            alt=""
          />
          <div className="page-width">
            <div className="section-heading section-heading--dark">
              <h2>
                <span>Nuestros</span> Clientes
              </h2>
              <p>
                Negocios satisfechos
                <br />
                con nuestro trabajo.
              </p>
            </div>

            <div className="project-grid">
              {projects.map((project) => (
                <a
                  className="project-card gradient-border"
                  key={project.title}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    className="project-card__image"
                    src={asset(project.image)}
                    alt={`Vista previa de ${project.title}`}
                    width={800}
                    height={400}
                    loading="lazy"
                  />
                  <div className="project-card__meta">
                    <h3>{project.title}</h3>
                    <time dateTime={project.isoDate}>{project.date}</time>
                    <p>{project.description}</p>
                  </div>
                </a>
              ))}
            </div>
            {/*
            <a className="more-link" href="#precios">
              Ver mas
              <span className="plus" aria-hidden="true" />
            </a>*/}
          </div>
        </section>

        <section className="pricing" id="precios">
          <div className="page-width">
            <div className="section-heading">
              <h2>Nuestros precios</h2>
              <p>
                En este aspecto queremos ser completamente transparentes, pero los precios varían
                en función de la página web, ninguno de estos es un precio fijo.
              </p>
            </div>

            <div className="plans">
              {plans.map((plan) => (
                <article className="plan gradient-border" key={plan.title}>
                  <div className="plan__details">
                    <h3>{plan.title}</h3>
                    <p>{plan.description}</p>
                  </div>
                  <div className="plan__price">
                    <img className="plan__divider" src={asset("pricing-divider.svg")} alt="" />
                    <strong>{plan.price}</strong>
                    <span>{plan.time}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="faq" id="preguntas">
          <div className="page-width">
            <h2>Preguntas frecuentes</h2>
            <div className="faq__list">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div className={`faq-item ${isOpen ? "faq-item--open" : ""}`} key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span>{faq.question}</span>
                      <span className="plus" aria-hidden="true" />
                    </button>
                    <div className="faq-item__answer" id={`faq-answer-${index}`}>
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="contact page-width" id="contacto">
          <div className="contact__copy">
            <h2>¿Tenés un proyecto?</h2>
            <p>
              Da tu primer paso a<br />
              tu desarrollo web aquí:
            </p>
            <a
              className="outline-button outline-button--square"
              href="https://wa.me/5491164739883"
              target="_blank"
              rel="noreferrer"
            >
              ¡Empecemos!
            </a>
          </div>
          <a
              className="outline-button outline-button--square"
              href="https://wa.me/5491164739883"
              target="_blank"
              rel="noreferrer"
            >
            <img src={asset("whatsapp-icon.svg")} alt="" />
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;