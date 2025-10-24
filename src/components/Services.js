import React from 'react';
import {
  FaCalculator,
  FaFileInvoiceDollar,
  FaUsersCog,
  FaRocket,
  FaChartLine,
  FaLightbulb
} from 'react-icons/fa';

export default function Services() {
  return (
    <section id="servicos" className="section services-section">
      <h2>Serviços Contábeis</h2>

      <div className="services-container">
        <div className="service-card">
          <FaCalculator className="service-icon" />
          <h3>Contabilidade Geral</h3>
          <p>
            Gerencie as obrigações fiscais e mantenha suas finanças em dia com registros contábeis organizados e seguros.
          </p>
          <ul>
            <li>Escrituração Contábil</li>
            <li>Demonstrações Financeiras</li>
            <li>Apuração de Resultados</li>
            <li>Controle Patrimonial</li>
          </ul>
        </div>

        <div className="service-card">
          <FaFileInvoiceDollar className="service-icon" />
          <h3>Gestão Fiscal & Tributária</h3>
          <p>
            Garanta o cumprimento das obrigações fiscais com economia e segurança, evitando riscos e multas.
          </p>
          <ul>
            <li>Apuração de Impostos (Simples, Lucro Presumido e Real)</li>
            <li>Emissão de Guias</li>
            <li>Planejamento Tributário</li>
            <li>Obrigações Acessórias (SPED, DCTF etc.)</li>
          </ul>
        </div>

        <div className="service-card">
          <FaUsersCog className="service-icon" />
          <h3>Departamento Pessoal</h3>
          <p>
            Cumpra todas as exigências trabalhistas com agilidade e evite passivos.
          </p>
          <ul>
            <li>Admissões e Demissões</li>
            <li>Folha de Pagamento</li>
            <li>eSocial & Obrigações Legais</li>
            <li>Gestão de Férias e Benefícios</li>
          </ul>
        </div>

        <div className="service-card">
          <FaRocket className="service-icon" />
          <h3>Abertura e Legalização de Empresas</h3>
          <p>
            Tudo que você precisa para abrir ou regularizar sua empresa com tranquilidade.
          </p>
          <ul>
            <li>Registro na Junta Comercial</li>
            <li>CNPJ e Inscrição Estadual/Municipal</li>
            <li>Enquadramento Tributário</li>
            <li>Alterações Contratuais</li>
          </ul>
        </div>

        <div className="service-card">
          <FaChartLine className="service-icon" />
          <h3>Consultoria Contábil e Financeira</h3>
          <p>
            Tome decisões melhores com apoio técnico contábil especializado.
          </p>
          <ul>
            <li>Análise de Indicadores</li>
            <li>Avaliação de Custos e Lucro</li>
            <li>Reestruturação Financeira</li>
            <li>Consultoria para Crescimento</li>
          </ul>
        </div>

        <div className="service-card">
          <FaLightbulb className="service-icon" />
          <h3>MEI e Pequenas Empresas</h3>
          <p>
            Atendimento humanizado e descomplicado para quem está começando ou quer crescer.
          </p>
          <ul>
            <li>Formalização do MEI</li>
            <li>Emissão de DAS</li>
            <li>Relatórios de Faturamento</li>
            <li>Suporte Contábil Simplificado</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
