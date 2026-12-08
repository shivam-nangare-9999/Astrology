import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import WhatsAppFloat from './components/WhatsAppFloat';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState('Havan & Pooja');

  const handleSelectService = (serviceTitle) => {
    setSelectedService(serviceTitle);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-stone-800 font-sans selection:bg-amber-100 selection:text-vermillion-700">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero />
        <Marquee />
        <About />
        <Services onSelectService={handleSelectService} />
        <Testimonials />
        <Gallery />
        <Contact selectedService={selectedService} />
      </main>

      {/* Floating Action Button */}
      <WhatsAppFloat />

      {/* Footer */}
      <Footer />
    </div>
  );
}
