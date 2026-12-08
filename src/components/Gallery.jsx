import React from 'react';
import SpotlightCard from './SpotlightCard';

export default function Gallery() {
  const galleryItems = [
    {
      symbol: 'ॐ',
      title: 'Havan Ceremony',
      subtitle: 'Sacred fire offerings with pure ghee & herbs',
    },
    {
      symbol: '♌',
      title: 'Kundli Reading',
      subtitle: 'Precise planetary charts & future insights',
    },
    {
      symbol: '🪔',
      title: 'Griha Pravesh',
      subtitle: 'Purifying new homes with divine light',
    },
    {
      symbol: '✋',
      title: 'Hasth Rekha',
      subtitle: 'Ancient palm line analysis & guidance',
    },
    {
      symbol: '☉',
      title: 'Navagraha Pooja',
      subtitle: 'Balancing cosmic energies of 9 grahas',
    },
    {
      symbol: '卍',
      title: 'Vastu Shanti',
      subtitle: 'Invoking positive energy & prosperity',
    },
  ];

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-cosmic-glow text-sand-50 border-t border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="text-xs font-semibold tracking-[0.24em] text-gold-400 uppercase block mb-3">
            Sacred Gallery
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-sand-50 leading-tight mb-4">
            A Glimpse of Our{' '}
            <span className="text-gradient-gold italic font-medium">Sacred Work</span>
          </h2>
          <p className="text-sand-200/75 text-sm sm:text-base font-light">
            Every ritual is a celebration of divine connection, timeless traditions, and inner peace.
          </p>
        </div>

        {/* Glassmorphic Cursor-Reactive 3x2 Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, idx) => (
            <SpotlightCard
              key={idx}
              className="p-8 min-h-[230px]"
            >
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-14 h-14 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-3xl font-serif text-gold-300 group-hover:bg-gradient-to-br group-hover:from-amber-300 group-hover:to-amber-500 group-hover:text-obsidian-950 group-hover:border-amber-200 group-hover:shadow-[0_0_22px_rgba(251,191,36,0.45)] transition-all duration-300 mb-5">
                  {item.symbol}
                </div>

                <h3 className="font-serif text-2xl font-semibold text-sand-50 group-hover:text-gold-300 transition-colors mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sand-200/70 text-xs sm:text-sm font-light">
                  {item.subtitle}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>

      </div>
    </section>
  );
}
