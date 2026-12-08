import React from 'react';

export default function Footer() {
  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Clients', href: '#clients' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-gradient-to-b from-obsidian-900 to-obsidian-950 text-sand-200/80 pt-14 pb-10 border-t border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-10 border-b border-gold-500/15">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-gold-400/50 flex items-center justify-center">
              <span className="font-serif text-xl font-semibold text-gold-300 select-none">ॐ</span>
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold text-sand-50 tracking-wide">
                Shiv Shakti Yagya Anushthan Jyotish
              </h3>
              <p className="text-[11px] tracking-[0.18em] text-gold-400 uppercase">
                Guiding You Towards Clarity &amp; Peace
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs tracking-[0.14em] uppercase">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-gold-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-sand-200/55 gap-4">
          <p>© 2026 · Shiv Shakti Yagya Anushthan Jyotish · All rights reserved.</p>
          <p className="text-gold-400/80 font-serif text-sm">
            ॥ सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः ॥
          </p>
        </div>

      </div>
    </footer>
  );
}
