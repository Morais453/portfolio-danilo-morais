import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import NotFound from './components/NotFound';

export default function App() {
  // Exibe página 404 personalizada caso o usuário acesse uma rota inexistente
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isHome = pathname === '/' || pathname === '/index.html';

  if (!isHome) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
