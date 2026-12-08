import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
  const targetWhatsAppNumber = '919876543210';
  const defaultMessage = encodeURIComponent(
    'Namaste Pandit ji, I would like to inquire about astrology consultation and pooja services.'
  );

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href={`https://wa.me/${targetWhatsAppNumber}?text=${defaultMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300"
      >
        {/* Pulsing Outer Wave */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-75 animate-ping -z-10" />

        {/* Tooltip on hover */}
        <span className="absolute right-16 px-3 py-1.5 bg-obsidian-900 border border-gold-400/30 text-sand-50 text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
          Chat with Pandit ji
        </span>

        {/* WhatsApp Icon */}
        <MessageCircle size={28} className="fill-current" />
      </a>
    </div>
  );
}
