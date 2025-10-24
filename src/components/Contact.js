import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "./Contato.css";

export default function Contato() {
  return (
    <>
      <section id="contato" className="section contact-section">
        <h2>Contato</h2>

        {/* Email */}
        <p>
          <strong>
            <FaEnvelope style={{ marginRight: "8px", color: "#0072c6" }} />
            Email:
          </strong>{" "}
          <a href="mailto:aprcontabilidade@hotmail.com">
            aprcontabilidade@hotmail.com
          </a>
        </p>

        {/* WhatsApp */}
        <p>
          <strong>
            <FaWhatsapp style={{ marginRight: "8px", color: "#25D366" }} />
            WhatsApp:
          </strong>{" "}
          <a
            href="https://wa.me/5579991781064"
            target="_blank"
            rel="noopener noreferrer"
          >
            (79) 99178-1064
          </a>
        </p>

        {/* Endereço */}
        <p>
          <strong>
            <FaMapMarkerAlt style={{ marginRight: "8px", color: "#e74c3c" }} />
            Endereço:
          </strong>{" "}
          <a
            href="https://www.google.com/maps?q=R.+Srg.+Ant%C3%B4nio+da+Silva+Vi%C3%AAira,+93+-+S%C3%A3o+Conrado,+Aracaju+-+SE,+49043-150"
            target="_blank"
            rel="noopener noreferrer"
          >
            R. Srg. Antônio da Silva Viêira, 93 - São Conrado, Aracaju - SE,
            49043-150
          </a>
        </p>

        {/* Mapa */}
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2769.6532866833113!2d-37.085626377286076!3d-10.972335716038238!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x71ab18e2ffb07cb%3A0x3fe61df6988186d0!2sAPR%20Contabilidade!5e0!3m2!1spt-BR!2sbr!4v1761326504350!5m2!1spt-BR!2sbr"
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: "10px" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mapa APR Contabilidade"
          ></iframe>
        </div>
      </section>

      {/* Botão flutuante do WhatsApp */}
      <a
        href="https://wa.me/5579991781064?text=Olá!%20Gostaria%20de%20mais%20informações%20sobre%20os%20serviços%20de%20contabilidade."
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat no WhatsApp"
      >
        <FaWhatsapp size={32} />
      </a>
    </>
  );
}
