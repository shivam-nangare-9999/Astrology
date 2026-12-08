import React from 'react';
import { ArrowRight, Award, Users, Flame, HeartHandshake } from 'lucide-react';
import zodiacWheel from '../assets/zodiac-wheel.png';

const HERO_STATS = [
  { value: '5000+', label: 'Satisfied Clients Worldwide', icon: Users },
  { value: '15+', label: 'Years of Experience', icon: Award },
  { value: '1200+', label: 'Poojas & Hawans Performed', icon: Flame },
  { value: '98%', label: 'Client Satisfaction Rate', icon: HeartHandshake },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-obsidian-900 bg-cosmic-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Clean Editorial Headline & Minimal CTA */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <span className="inline-block text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-gold-400 uppercase mb-5">
              Vedic Astrology · Rituals · Guidance
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-sand-50 leading-[1.12] mb-6">
              Align Your Life With{' '}
              <span className="text-gradient-gold italic font-medium block sm:inline">
                Sacred Cosmic Wisdom.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-sand-200/80 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-9 font-light">
              Authentic Havan, Pooja, Hasth Rekha, and Vastu guidance — performed with strict adherence to timeless Vedic traditions.
            </p>

            {/* Minimal Outlined & Accent Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 border border-gold-400 bg-gold-500/10 text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-gold-300 hover:bg-gold-400 hover:text-obsidian-950 transition-all"
              >
                <span>Book Your Consultation</span>
                <ArrowRight size={16} />
              </a>

              <a
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-xs sm:text-sm font-medium tracking-[0.16em] uppercase text-sand-200/80 hover:text-gold-300 transition-colors"
              >
                Explore Services
              </a>
            </div>
          </div>

          {/* Right Column: Animated Rotating Golden Zodiac Wheel */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-72 h-72 sm:w-88 sm:h-88 md:w-[400px] md:h-[400px] flex items-center justify-center">
              {/* Soft Cosmic Nebula & Golden Aura Behind */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-indigo-500/25 via-gold-400/20 to-purple-500/25 blur-3xl pointer-events-none" />

              {/* Sweeping Luminous Golden Border Ring */}
              <div className="zodiac-sweep-ring -inset-[2px] z-20">
                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[3px] w-2 h-2 rounded-full bg-[#FFFBEB] shadow-[0_0_12px_3px_rgba(254,240,138,0.95)]" />
              </div>

              {/* Rotating Golden Zodiac Wheel Image */}
              <img
                src={zodiacWheel}
                alt="Rotating 12-sign Vedic Zodiac Wheel"
                className="w-full h-full rounded-full object-cover animate-spin-zodiac drop-shadow-[0_0_28px_rgba(212,176,114,0.3)] select-none"
                draggable={false}
              />
            </div>
          </div>

        </div>
      </div>

      {/* Minimal 4-Stat Trust Strip */}
      <div className="border-t border-gold-500/15 bg-obsidian-950/60 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {HERO_STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="flex items-center gap-4 justify-center lg:justify-start">
                  <div className="w-11 h-11 rounded-full border border-gold-500/35 flex items-center justify-center text-gold-300 shrink-0">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="font-serif text-2xl sm:text-3xl font-semibold text-sand-50 leading-none">
                      {stat.value}
                    </div>
                    <div className="text-xs text-sand-200/70 mt-1">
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
