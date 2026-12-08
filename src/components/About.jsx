import React from 'react';
import { Award, Users, Flame, HeartHandshake } from 'lucide-react';

export default function About() {
  const stats = [
    {
      value: '15 +',
      label: 'Years of Experience',
      icon: Award,
      description: 'Dedicated practice of traditional Vedic astrology and rituals',
    },
    {
      value: '5000 +',
      label: 'Satisfied Clients',
      icon: Users,
      description: 'Across Maharashtra and internationally with lasting results',
    },
    {
      value: '1200 +',
      label: 'Poojas & Hawans Performed',
      icon: Flame,
      description: 'Conducted with strict adherence to authentic Shastras',
    },
    {
      value: '98 %',
      label: 'Satisfaction Rate',
      icon: HeartHandshake,
      description: 'Families receiving positive change, clarity, and peace',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FFF9F0]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs sm:text-sm font-bold tracking-widest text-vermillion-700 uppercase block mb-3">
            About Us
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-tight mb-6">
            Ancient wisdom, <span className="text-gradient-fire">trusted guidance</span>
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            At <strong>Shiv Shakti Yagya Anushthan Jyotish</strong>, we combine generations of deep Vedic scholarship with compassionate, practical guidance. We perform sacred hawans, detailed astrological chart analyses, palmistry, and Vastu consultations according to timeless Shastric traditions — bringing harmony, prosperity, and peace to your life.
          </p>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 sm:p-8 text-center border border-amber-100 shadow-sm hover:shadow-xl hover:border-amber-300 transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col items-center"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-50 to-orange-100 text-vermillion-700 flex items-center justify-center mb-5 border border-amber-200">
                  <Icon size={26} />
                </div>
                <div className="font-serif text-3xl sm:text-4xl font-bold text-vermillion-700 mb-2">
                  {stat.value}
                </div>
                <h3 className="font-semibold text-stone-900 text-base sm:text-lg mb-2">
                  {stat.label}
                </h3>
                <p className="text-stone-500 text-xs sm:text-sm leading-normal">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Philosophy Note Banner */}
        <div className="mt-14 max-w-4xl mx-auto bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50 border border-amber-200/80 rounded-2xl p-6 sm:p-8 text-center shadow-sm">
          <p className="font-serif italic text-lg sm:text-xl text-stone-800 leading-relaxed">
            "यत्र नार्यस्तु पूज्यन्ते रमन्ते तत्र देवताः | धर्मो रक्षति रक्षितः"
          </p>
          <p className="mt-2 text-xs sm:text-sm text-stone-600 font-medium">
            Every ritual is carried out with complete purity, devotion, and precise Sanskrit mantra uchcharan.
          </p>
        </div>

      </div>
    </section>
  );
}
