import React from 'react';
import BrandLogo from './BrandLogo';

export default function Footer({ t }) {
  const links = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <footer className="bg-[var(--bg-footer)] text-[var(--text-footer-body)] pt-14 pb-24 md:pb-10 border-t border-[var(--accent-border)] relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-10 border-b border-white/10">
          <div className="flex items-center gap-3">
            <BrandLogo size="lg" onDark />
            <div>
              <h3 className="font-serif text-xl font-semibold text-[var(--text-footer-heading)] tracking-wide">
                {t.brand.fullName}
              </h3>
              <p className="text-[11px] tracking-[0.16em] text-[var(--text-footer-accent)] uppercase">
                {t.brand.footerTagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs tracking-[0.12em] uppercase">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[var(--text-footer-body)] hover:text-[var(--text-footer-accent)] transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--text-footer-muted)] gap-4">
          <p>{t.footer.copyright}</p>
          <p className="text-[var(--text-footer-accent)] font-serif text-sm">
            ॥ सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः ॥
          </p>
        </div>

      </div>
    </footer>
  );
}
