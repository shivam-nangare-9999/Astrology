import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';

export default function WhatsAppFloat({ t }) {
  const targetWhatsAppNumber = '919876543210';
  const defaultMessage = encodeURIComponent(t.whatsapp.defaultMessage);
  const waHref = `https://wa.me/${targetWhatsAppNumber}?text=${defaultMessage}`;

  return (
    <>
      {/* Desktop & Tablet Floating Action Button */}
      <div className="hidden md:block fixed bottom-6 right-6 z-50">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300"
        >
          <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-75 animate-ping -z-10" />
          <span className="absolute right-16 px-3 py-1.5 rounded-sm bg-[var(--bg-footer)] border border-[var(--accent-border-strong)] text-[var(--text-footer-heading)] text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
            {t.whatsapp.tooltip}
          </span>
          <MessageCircle size={28} className="fill-current" />
        </a>
      </div>

      {/* Mobile Sticky Bottom Quick-Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 backdrop-blur-md bg-[var(--bg-nav)] border-t border-[var(--accent-border)] px-3 py-2.5 shadow-[0_-6px_20px_rgba(0,0,0,0.18)]">
        <div className="flex items-center gap-2.5 max-w-md mx-auto">
          <a
            href="tel:+919876543210"
            className="btn-theme-outline flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-sm text-xs font-semibold tracking-wider uppercase"
          >
            <Phone size={15} />
            <span>{t.whatsapp.callBtn}</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-sm bg-[#25D366] text-white text-xs font-semibold tracking-wider uppercase shadow-md active:scale-95 transition-transform"
          >
            <MessageCircle size={16} className="fill-current" />
            <span>{t.whatsapp.waBtn}</span>
          </a>
        </div>
      </div>
    </>
  );
}
