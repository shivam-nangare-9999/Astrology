import React from 'react';
import { Flame, Hand, Home, Compass, ShieldCheck, TrendingUp, ArrowUpRight } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

export default function Services({ onSelectService }) {
  const services = [
    {
      title: 'Havan & Pooja',
      icon: Flame,
      description: 'Mahamrityunjaya Havan, Navagraha Shanti & Rudra Abhishek per authentic Vedic rituals.',
    },
    {
      title: 'Astrologer & Hasth Rekha',
      icon: Hand,
      description: 'Detailed Kundli analysis, palmistry readings & career or marriage guidance.',
    },
    {
      title: 'Naam Karan & Greh Parvesh',
      icon: Home,
      description: 'Shubh Muhurat selection, Naam Karan Puja & Vastu-blessed Griha Pravesh.',
    },
    {
      title: 'Vastu, Numerology & Pandit',
      icon: Compass,
      description: 'Home & commercial Vastu alignment, name correction & lucky numbers.',
    },
    {
      title: 'Victory Over Enemies',
      icon: ShieldCheck,
      description: 'Baglamukhi Anushthan & Nazar Dosh Nivaran for protection and peace.',
    },
    {
      title: 'Business Growth',
      icon: TrendingUp,
      description: 'Kuber Laxmi Pooja, auspicious timing & shop energizing for lasting success.',
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-services-cosmic text-sand-50 border-y border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Intro Column */}
          <div className="lg:col-span-4">
            <span className="text-xs font-semibold tracking-[0.24em] text-gold-400 uppercase block mb-3">
              Services
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-sand-50 leading-tight mb-5">
              Sacred Guidance for{' '}
              <span className="text-gradient-gold italic font-medium">Every Chapter</span> of Life.
            </h2>
            <p className="text-sand-200/75 text-sm sm:text-base leading-relaxed mb-8 font-light">
              One-on-one consultations and authentic Vedic ceremonies tailored to your family&apos;s journey and goals.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3 border border-gold-400/70 text-xs font-semibold tracking-[0.18em] uppercase text-gold-300 hover:bg-gold-400 hover:text-obsidian-950 transition-all"
            >
              Book Consultation
            </a>
          </div>

          {/* Right Glassmorphic Cursor-Reactive Cards Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {services.map((service, idx) => {
                const Icon = service.icon;
                return (
                  <SpotlightCard
                    key={idx}
                    as="a"
                    href="#contact"
                    onClick={() => onSelectService && onSelectService(service.title)}
                    className="p-6"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-gold-300 mb-6 group-hover:bg-gradient-to-br group-hover:from-amber-300 group-hover:to-amber-500 group-hover:text-obsidian-950 group-hover:border-amber-200 group-hover:shadow-[0_0_20px_rgba(251,191,36,0.45)] transition-all duration-300">
                        <Icon size={21} strokeWidth={1.6} />
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-sand-50 mb-2 group-hover:text-gold-300 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sand-200/70 text-xs sm:text-sm leading-relaxed font-light">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-gold-400 group-hover:text-amber-300">
                      <span>Book Service</span>
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
