import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png'; // ajuste esse caminho se estiver diferente

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <Link to="/">
          <img src={logo} alt="Logo" className="logo" />
        </Link>
      </div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">Sobre</Link>
        <Link to="/services">Serviços</Link>
        <Link to="/cnpj-checker">Verificar CNPJ</Link>
        <Link to="/contact">Contato</Link>
      </nav>
    </header>
  );
}

export default Header;