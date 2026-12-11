import React from 'react';
import { ArrowRight, Award, Users, Flame, HeartHandshake } from 'lucide-react';
import zodiacOuterRing from '../assets/zodiac-outer-ring.webp';
import zodiacSuryaCenter from '../assets/zodiac-surya-center.webp';

const STAT_ICONS = [Users, Award, Flame, HeartHandshake];

const BORDER_POINTS = Array.from({ length: 8 }, (_, i) => ({
  angle: i * 45,
  delay: `${(i % 4) * 0.45}s`,
}));

export default function Hero({ t }) {
  return (
    <section id="home" className="relative overflow-hidden bg-hero-theme">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Clean Editorial Headline & Buttons */}
          <div className="lg:col-span-7 text-center lg:text-left order-last lg:order-first">
            <span className="inline-block text-[11px] sm:text-sm font-semibold tracking-[0.22em] text-[var(--accent-strong)] uppercase mb-3 sm:mb-5">
              {t.hero.eyebrow}
            </span>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[var(--text-heading)] leading-[1.15] mb-4 sm:mb-6">
              {t.hero.titleStart}{' '}
              <span className="text-gradient-accent italic font-medium block sm:inline">
                {t.hero.titleHighlight}
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-[var(--text-body)] max-w-xl mx-auto lg:mx-0 leading-relaxed mb-7 sm:mb-9 font-light">
              {t.hero.subtitle}
            </p>

            {/* Primary Filled & Secondary Outline Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4">
              <a
                href="#contact"
                className="btn-theme-filled w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase rounded-sm"
              >
                <span>{t.hero.bookCta}</span>
                <ArrowRight size={16} />
              </a>

              <a
                href="#services"
                className="btn-theme-outline w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase rounded-sm"
              >
                {t.hero.exploreCta}
              </a>
            </div>
          </div>

          {/* Right Column (First on Mobile): Rotating Zodiac Wheel with Stationary Surya Center */}
          <div className="lg:col-span-5 flex justify-center items-center order-first lg:order-last">
            <div className="zodiac-float relative w-56 h-56 sm:w-72 sm:h-72 md:w-[400px] md:h-[400px] flex items-center justify-center">
              {/* Slow Pulsing Ambient Aura Behind */}
              <div
                className="zodiac-aura-pulse absolute -inset-4 sm:-inset-5 rounded-full blur-3xl pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, var(--spotlight-glow-inner) 0%, var(--accent-soft) 55%, transparent 75%)',
                }}
              />

              {/* Rotating Outer 12 Rashis Ring + Locked Blinking Golden Border Star Points */}
              <div className="relative w-full h-full zodiac-wheel-rotate">
                <img
                  src={zodiacOuterRing}
                  alt="Rotating 12-sign Vedic Zodiac Ring"
                  className="w-full h-full rounded-full object-contain drop-shadow-[0_4px_20px_rgba(212,175,106,0.35)] select-none"
                  draggable={false}
                />

                {/* Blinking Golden Star Points on the Wheel Border */}
                <svg
                  viewBox="0 0 400 400"
                  className="absolute inset-0 w-full h-full pointer-events-none select-none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  {BORDER_POINTS.map((pt, idx) => (
                    <g key={idx} transform={`rotate(${pt.angle} 200 200) translate(200 6)`}>
                      <path
                        d="M0,-8 L1.8,-1.8 L8,0 L1.8,1.8 L0,8 L-1.8,1.8 L-8,0 L-1.8,-1.8 Z"
                        fill="#FFF8DC"
                        className="zodiac-border-point"
                        style={{ animationDelay: pt.delay }}
                      />
                      <circle
                        cx="0"
                        cy="0"
                        r="3"
                        fill="#FBBF24"
                        className="zodiac-border-point"
                        style={{ animationDelay: pt.delay }}
                      />
                    </g>
                  ))}
                </svg>
              </div>

              {/* Stationary Center Surya Mukh (does not rotate) */}
              <img
                src={zodiacSuryaCenter}
                alt="Stationary Vedic Surya Center"
                className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_0_20px_rgba(212,175,106,0.4)] pointer-events-none select-none z-10"
                draggable={false}
              />
            </div>
          </div>

        </div>
      </div>

      {/* Minimal 4-Stat Trust Strip */}
      <div className="border-t border-[var(--accent-border)] bg-[var(--bg-stat-bar)] backdrop-blur-sm relative z-10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {t.hero.stats.map((stat, idx) => {
              const Icon = STAT_ICONS[idx] || Users;
              return (
                <div key={idx} className="flex items-center gap-3 sm:gap-4 justify-start">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[var(--accent-border-strong)] flex items-center justify-center text-[var(--accent)] shrink-0">
                    <Icon size={17} className="sm:w-5 sm:h-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="font-serif text-xl sm:text-3xl font-semibold text-[var(--text-heading)] leading-none">
                      {stat.value}
                    </div>
                    <div className="text-[11px] sm:text-xs text-[var(--text-muted)] mt-0.5 sm:mt-1 leading-tight">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
