import React, { useState, useEffect } from 'react';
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
import LightSacredBackground from './components/LightSacredBackground';
import starfieldBg from './assets/starfield-bg.jpg';
import { TRANSLATIONS } from './i18n/translations';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState('havan');
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('ssj-theme') || 'light';
    }
    return 'light';
  });

  const [lang, setLang] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ssj-lang');
      if (saved && TRANSLATIONS[saved]) return saved;
    }
    return 'en';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ssj-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('ssj-lang', lang);
  }, [lang]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-body)] font-sans selection:bg-[var(--accent-soft)] selection:text-[var(--accent-strong)] relative">
      {/* Animated Sacred Mandala & Rising Embers Layer (active in Light Theme) */}
      <LightSacredBackground />

      {/* Animated Starfield Background Layer (active in Dark Theme) */}
      <div className="dark-starfield-wrap" aria-hidden="true">
        <div
          className="dark-starfield-layer"
          style={{ backgroundImage: `url(${starfieldBg})` }}
        />
        <div
          className="dark-starfield-layer-secondary"
          style={{ backgroundImage: `url(${starfieldBg})` }}
        />
      </div>

      {/* Top Navbar with Language & Theme Toggle */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onChangeLang={setLang}
        t={t}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero t={t} />
        <Marquee t={t} />
        <About t={t} />
        <Services t={t} onSelectService={setSelectedServiceId} />
        <Testimonials t={t} />
        <Gallery t={t} />
        <Contact t={t} selectedServiceId={selectedServiceId} />
      </main>

      {/* Floating Action Button */}
      <WhatsAppFloat t={t} />

      {/* Footer */}
      <Footer t={t} />
    </div>
  );
}
