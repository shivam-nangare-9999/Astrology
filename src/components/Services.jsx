import React from 'react';
import { Flame, Hand, Home, Compass, ShieldCheck, TrendingUp, ArrowUpRight } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import Reveal from './Reveal';
import SectionDivider from './SectionDivider';

const SERVICE_ICONS = {
  havan: Flame,
  astrology: Hand,
  naamkaran: Home,
  vastu: Compass,
  victory: ShieldCheck,
  business: TrendingUp,
};

export default function Services({ t, onSelectService }) {
  return (
    <section id="services" className="py-14 sm:py-20 lg:py-24 bg-[var(--bg-services)] text-[var(--text-body)] border-t border-[var(--accent-border)] relative transition-colors duration-300">
      <SectionDivider bgVar="--bg-services" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Intro Column */}
          <Reveal className="lg:col-span-4">
            <span className="text-xs font-semibold tracking-[0.22em] text-[var(--accent)] uppercase block mb-3">
              {t.services.eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[var(--text-heading)] leading-tight mb-5">
              {t.services.titleStart}{' '}
              <span className="text-gradient-accent italic font-medium">{t.services.titleHighlight}</span>
              {t.services.titleEnd ? ` ${t.services.titleEnd}` : ''}
            </h2>
            <p className="text-[var(--text-body)] text-sm sm:text-base leading-relaxed mb-8 font-light">
              {t.services.subtitle}
            </p>
            <a
              href="#contact"
              className="btn-theme-outline inline-flex items-center justify-center px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase rounded-sm"
            >
              {t.services.cta}
            </a>
          </Reveal>

          {/* Right Equal-Height Glassmorphic Cards Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 items-stretch">
              {t.services.items.map((service, idx) => {
                const Icon = SERVICE_ICONS[service.id] || Flame;
                return (
                  <Reveal key={service.id} delay={idx * 75} className="h-full">
                    <SpotlightCard
                      as="a"
                      href="#contact"
                      onClick={() => onSelectService && onSelectService(service.id)}
                      className="p-6"
                    >
                      <div>
                        <div className="w-12 h-12 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-strong)] mb-6 group-hover:bg-[var(--accent)] group-hover:text-[var(--btn-filled-text)] group-hover:border-[var(--accent)] group-hover:shadow-[0_0_20px_var(--btn-filled-shadow)] transition-all duration-300">
                          <Icon size={21} strokeWidth={1.6} />
                        </div>
                        <h3 className="font-serif text-xl font-semibold text-[var(--text-heading)] mb-2 group-hover:text-[var(--accent-strong)] transition-colors duration-300">
                          {service.title}
                        </h3>
                        <p className="text-[var(--text-body)] text-xs sm:text-sm leading-relaxed font-light">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--accent)] group-hover:text-[var(--accent-strong)] transition-colors duration-300">
                        <span>{t.services.bookItem}</span>
                        <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                      </div>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
