import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { LANGUAGES } from '../i18n/translations';

export default function Navbar({ theme, onToggleTheme, lang, onChangeLang, t }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = ['home', 'about', 'services', 'contact'];

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      const probe = scrollTop + 140;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: t.nav.home, href: '#home' },
    { id: 'services', label: t.nav.services, href: '#services' },
    { id: 'about', label: t.nav.about, href: '#about' },
    { id: 'contact', label: t.nav.contact, href: '#contact' },
  ];

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[var(--bg-nav)] border-b border-[var(--accent-border)] transition-all duration-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-3">
          {/* Brand Logo & Name */}
          <a href="#home" className="flex items-center gap-3 group shrink-0">
            <BrandLogo />
            <div>
              <span className="font-serif text-lg sm:text-xl font-semibold tracking-wider text-[var(--text-heading)] block leading-tight">
                {t.brand.shortName}
              </span>
              <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.2em] text-[var(--accent)] uppercase block">
                {t.brand.subTitle}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links + Language Switcher + Theme Toggle + Book Now */}
          <nav className="hidden lg:flex items-center gap-5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 font-medium text-xs tracking-[0.14em] uppercase transition-colors duration-300 whitespace-nowrap ${
                    isActive
                      ? 'text-[var(--accent-strong)]'
                      : 'text-[var(--text-body)] hover:text-[var(--accent-strong)]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[var(--accent)] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              );
            })}

            {/* 3-Language Switcher (EN / मराठी / हिंदी) */}
            <div
              className="inline-flex items-center rounded-sm border border-[var(--accent-border-strong)] p-0.5 bg-[var(--accent-soft)]"
              role="group"
              aria-label="Select Language"
            >
              <Globe size={13} className="text-[var(--accent)] mx-1.5 shrink-0" />
              {LANGUAGES.map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onChangeLang(item.code)}
                    className={`px-2 py-1 text-[11px] font-semibold rounded-sm transition-all duration-200 ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--btn-filled-text)] shadow-sm'
                        : 'text-[var(--text-body)] hover:text-[var(--accent-strong)]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-[var(--accent-border-strong)] text-[var(--accent-strong)] hover:bg-[var(--accent-soft)] text-[11px] font-semibold tracking-[0.12em] uppercase transition-all duration-300"
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
              <span>{isDark ? t.nav.light : t.nav.dark}</span>
            </button>

            <a
              href="#contact"
              className="btn-theme-filled inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase rounded-sm whitespace-nowrap"
            >
              {t.nav.bookNow}
            </a>
          </nav>

          {/* Mobile / Tablet Controls: Compact Direct Language Switcher + Theme + Hamburger */}
          <div className="lg:hidden flex items-center gap-1.5 sm:gap-2">
            <div
              className="inline-flex items-center rounded-sm border border-[var(--accent-border-strong)] p-0.5 bg-[var(--accent-soft)]"
              role="group"
              aria-label="Select Language"
            >
              {LANGUAGES.map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onChangeLang(item.code)}
                    className={`px-1.5 py-1 text-[10px] font-bold rounded-sm transition-all duration-200 ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--btn-filled-text)]'
                        : 'text-[var(--text-body)]'
                    }`}
                  >
                    {item.short}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
              className="inline-flex items-center gap-1 px-2 py-1.5 rounded-sm border border-[var(--accent-border-strong)] text-[var(--accent-strong)] hover:bg-[var(--accent-soft)] text-[11px] font-semibold uppercase transition-all duration-300"
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
              <span className="hidden sm:inline">{isDark ? t.nav.light : t.nav.dark}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-[var(--text-heading)] hover:text-[var(--accent-strong)] focus:outline-none transition-colors"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Progress Bar */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
        <div
          className="h-full transition-[width] duration-75"
          style={{
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, var(--accent) 0%, var(--accent-strong) 100%)',
          }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[var(--bg-surface)] backdrop-blur-md border-b border-[var(--accent-border)] px-4 pt-3 pb-6 space-y-3 shadow-lg">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 text-xs tracking-[0.16em] uppercase font-medium ${
                  isActive
                    ? 'text-[var(--accent-strong)] border-l-2 border-[var(--accent)]'
                    : 'text-[var(--text-body)] hover:text-[var(--accent-strong)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          {/* Mobile Language Selector */}
          <div className="pt-2 border-t border-[var(--accent-border)]">
            <div className="flex items-center gap-2 flex-wrap">
              <Globe size={14} className="text-[var(--accent)]" />
              {LANGUAGES.map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onChangeLang(item.code)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-sm border transition-all ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--btn-filled-text)] border-[var(--accent)]'
                        : 'border-[var(--accent-border)] text-[var(--text-body)] hover:text-[var(--accent-strong)]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="btn-theme-filled block text-center mt-3 px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase rounded-sm"
          >
            {t.nav.bookNow}
          </a>
        </div>
      )}
    </header>
  );
}
