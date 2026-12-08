import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Clients', href: '#clients' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact Us', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-amber-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Name */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-full bg-gradient-fire p-0.5 shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#FFFDF9] rounded-full flex items-center justify-center border border-amber-200">
                <span className="font-serif text-2xl font-bold text-vermillion-700 select-none">ॐ</span>
              </div>
            </div>
            <div>
              <span className="font-serif text-lg sm:text-xl font-bold tracking-wider text-vermillion-700 block uppercase leading-tight">
                Shiv Shakti
              </span>
              <span className="text-[10px] sm:text-xs font-semibold tracking-widest text-amber-700 uppercase block">
                Yagya Anushthan Jyotish
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-stone-700 hover:text-vermillion-700 font-medium text-sm lg:text-base tracking-wide transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-vermillion-600 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-2 inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-fire hover:shadow-lg hover:shadow-orange-500/25 transition-all transform hover:-translate-y-0.5"
            >
              Consult Now
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-stone-700 hover:text-vermillion-700 hover:bg-amber-50 focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 border-b border-amber-100 px-4 pt-3 pb-6 space-y-3 shadow-xl animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-stone-700 hover:text-vermillion-700 hover:bg-amber-50/70"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-center mt-4 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-fire shadow-md"
          >
            Consult Now
          </a>
        </div>
      )}
    </header>
  );
}
