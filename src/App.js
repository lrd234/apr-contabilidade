import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import CNPJChecker from './components/CNPJChecker';
import Contact from './components/Contact';
import AnimatedBackground from './components/AnimatedBackground';
function App() {
  return (
    <Router>
      <AnimatedBackground />
      <Header />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/cnpj-checker" element={<CNPJChecker />} />
        <Route path="/contact" element={<Contact />} /> 
        <Route path="*" element={<Hero />} />
      </Routes>
    </Router>
  );
}

export default App;
