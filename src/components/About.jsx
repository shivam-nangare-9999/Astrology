import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-cream-glow text-obsidian-900 relative overflow-hidden">
      {/* Subtle Faint Celestial Wheel Watermark on Right */}
      <svg
        viewBox="0 0 300 300"
        className="hidden md:block absolute -right-16 top-1/2 -translate-y-1/2 w-[380px] h-[380px] text-gold-600 opacity-[0.09] pointer-events-none select-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="150" cy="150" r="135" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="150" cy="150" r="105" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="150" cy="150" r="65" stroke="currentColor" strokeWidth="1.2" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={i}
            x1="150"
            y1="15"
            x2="150"
            y2="285"
            stroke="currentColor"
            strokeWidth="0.8"
            transform={`rotate(${i * 15} 150 150)`}
          />
        ))}
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase block mb-3">
            About Us
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-obsidian-900 leading-tight mb-4">
            Shiv Shakti Yagya Anushthan Jyotish
          </h2>

          <p className="font-serif italic text-xl sm:text-2xl text-obsidian-800/90 mb-6">
            Ancient Vedic wisdom, trusted and compassionate guidance.
          </p>

          <p className="text-obsidian-800/80 text-base sm:text-lg leading-relaxed mb-8">
            We combine generations of deep Vedic scholarship with practical, heartfelt guidance. From sacred Hawans and Poojas to detailed Kundli analysis, Hasth Rekha, and Vastu consultations, every ritual is conducted according to authentic Shastric traditions to bring clarity, harmony, and peace to your family.
          </p>

          {/* Clean Shloka Note */}
          <div className="border-l-2 border-gold-500 pl-5 py-1 mb-9">
            <p className="font-serif italic text-lg text-obsidian-900">
              "यत्र नार्यस्तु पूज्यन्ते रमन्ते तत्र देवताः | धर्मो रक्षति रक्षितः"
            </p>
            <p className="mt-1 text-xs sm:text-sm text-obsidian-800/70">
              Carried out with complete purity, devotion, and precise Sanskrit mantra uchcharan.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center px-7 py-3 border border-obsidian-900/40 text-xs font-semibold tracking-[0.18em] uppercase text-obsidian-900 hover:bg-obsidian-900 hover:text-sand-50 transition-all"
          >
            Know More &amp; Consult
          </a>
        </div>
      </div>
    </section>
  );
}
