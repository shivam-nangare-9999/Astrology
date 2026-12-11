import React from 'react';
import SpotlightCard from './SpotlightCard';
import Reveal from './Reveal';
import SectionDivider from './SectionDivider';

export default function Gallery({ t }) {
  return (
    <section id="gallery" className="py-14 sm:py-20 lg:py-24 bg-[var(--bg-gallery)] text-[var(--text-body)] border-t border-[var(--accent-border)] relative transition-colors duration-300">
      <SectionDivider bgVar="--bg-gallery" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <Reveal className="max-w-2xl mx-auto text-center mb-10 sm:mb-14">
          <span className="text-xs font-semibold tracking-[0.22em] text-[var(--accent)] uppercase block mb-3">
            {t.gallery.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[var(--text-heading)] leading-tight mb-4">
            {t.gallery.titleStart}{' '}
            <span className="text-gradient-accent italic font-medium">{t.gallery.titleHighlight}</span>
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base font-light">
            {t.gallery.subtitle}
          </p>
        </Reveal>

        {/* Responsive 2-Column on Phone, 3-Column on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 items-stretch">
          {t.gallery.items.map((item, idx) => (
            <Reveal key={idx} delay={idx * 65} className="h-full">
              <SpotlightCard className="p-4 sm:p-8 min-h-[165px] sm:min-h-[230px]">
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-2xl sm:text-3xl font-serif text-[var(--accent-strong)] group-hover:bg-[var(--accent)] group-hover:text-[var(--btn-filled-text)] group-hover:border-[var(--accent)] group-hover:shadow-[0_0_22px_var(--btn-filled-shadow)] transition-all duration-300 mb-3.5 sm:mb-5">
                    {item.symbol}
                  </div>

                  <h3 className="font-serif text-lg sm:text-2xl font-semibold text-[var(--text-heading)] group-hover:text-[var(--accent-strong)] transition-colors duration-300 mb-1 sm:mb-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[var(--text-muted)] text-[11px] sm:text-sm font-light leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
