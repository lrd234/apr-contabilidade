import React from "react";

export default function About() {
  return (
    <section id="sobre" className="about-section">
      <div className="about-container">
        {/* Texto principal */}
        <div className="about-text">
          <h2>Sobre nossa visão</h2>
          <p>
            <strong>Filosofia e Propósito:</strong> Na <b>APR Contabilidade</b>,
            acreditamos que a gestão contábil deve ser mais do que uma
            obrigação — deve ser uma alavanca para o crescimento do seu negócio.
            Nossa missão é transformar números em decisões estratégicas,
            oferecendo um serviço próximo, seguro e altamente profissional.
          </p>
          <p>
            <strong>Experiência e Confiança:</strong> Com uma equipe experiente
            e atualizada, cuidamos de cada detalhe fiscal, trabalhista e
            financeiro, para que você possa focar no que realmente importa:
            crescer com tranquilidade.
          </p>
          <p>
            <strong>Atendimento Personalizado e Compromisso:</strong> Cada
            cliente é único, por isso entregamos soluções sob medida, com
            clareza, agilidade e comprometimento real com os resultados.
          </p>
        </div>

        {/* Estatísticas */}
        <div className="about-stats">
          <div className="stat-card">
            <h3>150+</h3>
            <p>Projetos Concluídos</p>
          </div>
          <div className="stat-card">
            <h3>50+</h3>
            <p>Clientes Felizes</p>
          </div>
          <div className="stat-card">
            <h3>3</h3>
            <p>Anos de Experiência</p>
          </div>
          <div className="stat-card">
            <h3>24/7</h3>
            <p>Suporte Disponível</p>
          </div>
        </div>
      </div>
    </section>
  );
}
