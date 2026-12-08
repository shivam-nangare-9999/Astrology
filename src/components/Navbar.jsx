import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Clients', href: '#clients' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-obsidian-950/90 border-b border-gold-500/15 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Name */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full border border-gold-400/60 bg-obsidian-900 flex items-center justify-center group-hover:border-gold-300 transition-colors">
              <span className="font-serif text-xl font-semibold text-gold-300 select-none">ॐ</span>
            </div>
            <div>
              <span className="font-serif text-lg sm:text-xl font-semibold tracking-wider text-sand-50 block leading-tight">
                Shiv Shakti
              </span>
              <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.22em] text-gold-400 uppercase block">
                Yagya · Anushthan · Jyotish
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sand-200/80 hover:text-gold-300 font-medium text-xs tracking-[0.16em] uppercase transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-2 inline-flex items-center justify-center px-5 py-2.5 border border-gold-400/70 text-xs font-semibold tracking-[0.15em] uppercase text-gold-300 hover:bg-gold-400 hover:text-obsidian-950 transition-all"
            >
              Book Consultation
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-sand-100 hover:text-gold-300 focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-obsidian-900/95 border-b border-gold-500/20 px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-xs tracking-[0.16em] uppercase font-medium text-sand-200 hover:text-gold-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-center mt-4 px-5 py-2.5 border border-gold-400/70 text-xs font-semibold tracking-[0.15em] uppercase text-gold-300 hover:bg-gold-400 hover:text-obsidian-950 transition-all"
          >
            Book Consultation
          </a>
        </div>
      )}
    </header>
  );
}
