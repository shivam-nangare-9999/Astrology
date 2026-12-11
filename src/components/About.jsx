import React from 'react';
import sacredDiya from '../assets/sacred-diya.webp';
import Reveal from './Reveal';

export default function About({ t }) {
  return (
    <section id="about" className="py-14 sm:py-20 lg:py-24 bg-[var(--bg-about)] text-[var(--text-body)] relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: About Copy */}
          <Reveal className="lg:col-span-7">
            <span className="text-xs font-semibold tracking-[0.22em] text-[var(--accent)] uppercase block mb-3">
              {t.about.eyebrow}
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[var(--text-heading)] leading-tight mb-4">
              {t.about.heading}
            </h2>

            <p className="font-serif italic text-xl sm:text-2xl text-[var(--accent-strong)] mb-6">
              {t.about.italicSub}
            </p>

            <p className="text-[var(--text-body)] text-base sm:text-lg leading-relaxed mb-8 font-light">
              {t.about.body}
            </p>

            {/* Sanskrit Quote with Accent Left Border */}
            <div className="border-l-2 border-[var(--accent)] pl-5 py-1 mb-9">
              <p className="font-serif italic text-lg sm:text-xl text-[var(--text-quote)]">
                &ldquo;यत्र नार्यस्तु पूज्यन्ते रमन्ते तत्र देवताः | धर्मो रक्षति रक्षितः&rdquo;
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-[var(--text-muted)]">
                {t.about.shlokaNote}
              </p>
            </div>

            <a
              href="#contact"
              className="btn-theme-outline inline-flex items-center justify-center px-7 py-3 text-xs font-semibold tracking-[0.16em] uppercase rounded-sm"
            >
              {t.about.cta}
            </a>
          </Reveal>

          {/* Right Column: Sacred Diya Framed Image with Hover Zoom & Corner Accents */}
          <Reveal delay={140} className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="group relative w-full max-w-md rounded-2xl overflow-hidden border border-[var(--accent-border-strong)] shadow-xl bg-[#0D0A1F] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_-10px_var(--btn-filled-shadow)]">
              {/* Subtle Corner Ornaments */}
              <span className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#F0D796]/70 rounded-tl-sm z-10 pointer-events-none" />
              <span className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[#F0D796]/70 rounded-tr-sm z-10 pointer-events-none" />
              <span className="absolute bottom-11 left-3 w-5 h-5 border-b-2 border-l-2 border-[#F0D796]/50 rounded-bl-sm z-10 pointer-events-none" />
              <span className="absolute bottom-11 right-3 w-5 h-5 border-b-2 border-r-2 border-[#F0D796]/50 rounded-br-sm z-10 pointer-events-none" />

              <img
                src={sacredDiya}
                alt="Sacred lit brass diya in a serene Vedic temple setting"
                loading="lazy"
                className="w-full h-64 sm:h-80 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs tracking-[0.16em] uppercase text-[#FDE68A] z-10">
                <span>{t.about.imageCaption}</span>
                <span>✦</span>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
