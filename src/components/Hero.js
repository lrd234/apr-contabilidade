import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section id="inicio" className="hero">
      <img src={logo} alt="APR Logo Grande" className="hero-logo" />
      <div className="hero-content">
        
  <h2>APR Contabilidade Excelência em serviços contábeis em Aracaju</h2>
  
<p>
Na <strong>APR Contabilidade</strong>, oferecemos soluções contábeis completas para empresas
que buscam <strong>crescimento sustentável, gestão financeira eficiente</strong> e
tranquilidade fiscal. Atuamos com <strong>inovação, tecnologia e experiência</strong> para
simplificar sua rotina e garantir que você foque no que realmente importa: o
crescimento do seu negócio.
</p>

        <button onClick={() => navigate('/about')}>Saiba Mais</button>
        
      </div>
      
    </section>
    
  );
}
