import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Services({ onSelectService }) {
  const services = [
    {
      title: 'Havan & Pooja',
      symbol: 'ॐ',
      tag: 'Sacred Ritual',
      description: 'Authentic Havan and Pooja ceremonies performed with strict adherence to ancient Vedic rituals and mantras.',
      highlights: ['Mahamrityunjaya Havan', 'Navagraha Shanti', 'Rudra Abhishek'],
    },
    {
      title: 'Astrologer & Hasth Rekha',
      symbol: '✋',
      tag: 'Palmistry & Horoscope',
      description: 'Detailed Hasth Rekha (palmistry) readings and Sakhya Shastra insights to guide your future and life decisions.',
      highlights: ['Kundli Analysis', 'Career & Marriage Guidance', 'Hasth Rekha Reading'],
    },
    {
      title: 'Naam Karan & Greh Parvesh',
      symbol: '🪔',
      tag: 'Auspicious Beginnings',
      description: 'Auspicious rituals to bless new beginnings, including sacred Naam Karan Puja and Greh Parvesh ceremonies.',
      highlights: ['Shubh Muhurat Selection', 'Vastu Puja', 'Vedic Blessing Mantras'],
    },
    {
      title: 'Vastu, Numerology & Pandit',
      symbol: '🔢',
      tag: 'Harmonious Energy',
      description: 'Experienced Pandit for consultations in Vastu and Numerology to align positive energies in your home and office.',
      highlights: ['Home & Commercial Vastu', 'Name Correction', 'Lucky Numbers & Dates'],
    },
    {
      title: 'Victory Over Enemies',
      symbol: '⚔',
      tag: 'Protection & Peace',
      description: 'Powerful remedies and anushthan that protect you from negativity, evil eye (drishti dosha), obstacles, and opposition.',
      highlights: ['Baglamukhi Anushthan', 'Nazar Dosh Nivaran', 'Shatru Badha Shanti'],
    },
    {
      title: 'Business Growth',
      symbol: '📈',
      tag: 'Wealth & Prosperity',
      description: 'Astrological guidance on auspicious timing, partnerships, and spiritual strategy to expand revenue and lasting success.',
      highlights: ['Kuber Laxmi Pooja', 'Partnership Compatibility', 'Shop & Office Energizing'],
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#FFFDF9] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs sm:text-sm font-bold tracking-widest text-vermillion-700 uppercase block mb-3">
            Our Services
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-tight mb-6">
            Sacred offerings for <span className="text-gradient-fire">every stage of life</span>
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Personalized Vedic ceremonies, horoscope analysis, and spiritual remedies performed with pure intentions and scriptural accuracy.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-3xl p-8 border border-amber-100/90 shadow-sm hover:shadow-xl hover:border-amber-300 transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                {/* Header row with Symbol & Tag */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-amber-50 text-vermillion-700 border border-amber-200 flex items-center justify-center text-3xl font-serif shadow-sm group-hover:scale-110 group-hover:bg-gradient-fire group-hover:text-white transition-all duration-300">
                    {service.symbol}
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-orange-50 text-orange-800 border border-orange-200">
                    {service.tag}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="font-serif text-2xl font-bold text-stone-900 mb-3 group-hover:text-vermillion-700 transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-stone-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Bullet Points */}
                <ul className="space-y-2 mb-6">
                  {service.highlights.map((item, hIdx) => (
                    <li key={hIdx} className="flex items-center gap-2 text-xs text-stone-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-vermillion-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Link */}
              <a
                href="#contact"
                onClick={() => onSelectService && onSelectService(service.title)}
                className="mt-2 pt-4 border-t border-amber-50 flex items-center justify-between text-sm font-semibold text-vermillion-700 hover:text-orange-600 transition-colors"
              >
                <span>Book This Service</span>
                <ArrowUpRight size={18} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
