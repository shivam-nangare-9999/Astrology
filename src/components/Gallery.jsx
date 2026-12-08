import React from 'react';

export default function Gallery() {
  const galleryItems = [
    {
      symbol: 'ॐ',
      title: 'Havan Ceremony',
      subtitle: 'Sacred fire offerings with pure ghee & herbs',
      accent: 'from-orange-500/10 to-red-500/20',
    },
    {
      symbol: '♌',
      title: 'Kundli Reading',
      subtitle: 'Precise planetary charts & future insights',
      accent: 'from-amber-500/10 to-orange-500/20',
    },
    {
      symbol: '🪔',
      title: 'Griha Pravesh',
      subtitle: 'Purifying new homes with divine light',
      accent: 'from-yellow-500/10 to-amber-500/20',
    },
    {
      symbol: '✋',
      title: 'Hasth Rekha',
      subtitle: 'Ancient palm line analysis & guidance',
      accent: 'from-rose-500/10 to-orange-500/20',
    },
    {
      symbol: '☉',
      title: 'Navagraha Pooja',
      subtitle: 'Balancing cosmic energies of 9 grahas',
      accent: 'from-amber-500/10 to-yellow-500/20',
    },
    {
      symbol: '卍',
      title: 'Vastu Shanti',
      subtitle: 'Invoking positive energy & prosperity',
      accent: 'from-orange-500/10 to-rose-500/20',
    },
  ];

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#FFFDF9] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs sm:text-sm font-bold tracking-widest text-vermillion-700 uppercase block mb-3">
            Gallery
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-tight mb-4">
            A glimpse of our <span className="text-gradient-fire">sacred work</span>
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Every ritual is a celebration of divine connection, timeless traditions, and inner peace.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-3xl bg-white border border-amber-100/90 p-8 shadow-sm hover:shadow-xl hover:border-amber-300 transition-all duration-300 group transform hover:-translate-y-1.5 flex flex-col items-center justify-center min-h-[260px] text-center"
            >
              {/* Subtle Animated Conic / Gradient Background Glow */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-40 group-hover:opacity-75 transition-opacity duration-500`}
              />

              {/* Decorative Subtle Orbit Ring */}
              <div className="absolute w-48 h-48 rounded-full border border-amber-200/40 group-hover:scale-125 transition-transform duration-700 pointer-events-none" />

              {/* Central Sacred Glyph */}
              <div className="relative z-10 w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm border border-amber-200 flex items-center justify-center text-4xl font-serif text-vermillion-700 shadow-md group-hover:scale-110 group-hover:bg-gradient-fire group-hover:text-white transition-all duration-300 mb-6">
                {item.symbol}
              </div>

              {/* Title & Subtitle */}
              <div className="relative z-10">
                <h3 className="font-serif text-2xl font-bold text-stone-900 group-hover:text-vermillion-700 transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-stone-600 text-xs sm:text-sm">
                  {item.subtitle}
                </p>
              </div>

              {/* Bottom Decorative Pill */}
              <div className="relative z-10 mt-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50/80 border border-amber-200 text-[11px] font-semibold text-amber-900 group-hover:bg-white transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-vermillion-600" />
                <span>Vedic Tradition</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
