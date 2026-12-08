import React from 'react';

export default function Footer() {
  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Clients', href: '#clients' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact Us', href: '#contact' },
  ];

  return (
    <footer className="bg-[#1A0808] text-stone-300 pt-16 pb-12 border-t border-amber-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col items-center text-center mb-12">
          {/* Logo badge */}
          <div className="w-14 h-14 rounded-full bg-gradient-fire p-0.5 shadow-lg mb-4">
            <div className="w-full h-full bg-[#1A0808] rounded-full flex items-center justify-center border border-amber-500/40">
              <span className="font-serif text-2xl font-bold text-amber-400 select-none">ॐ</span>
            </div>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-amber-100 uppercase tracking-wider mb-2">
            Shiv Shakti Yagya Anushthan Jyotish
          </h3>
          <p className="text-amber-200/60 text-xs sm:text-sm max-w-lg mb-8">
            Empowering lives through ancient Vedic rituals, precise horoscope readings, Vastu guidance, and divine blessings.
          </p>

          {/* Quick links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-medium text-stone-300">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-amber-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-amber-950/80 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-4">
          <p>
            © 2026 · Shiv Shakti Yagya Anushthan Jyotish · All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-amber-400/80 font-serif">
            <span>॥ सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः ॥</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
