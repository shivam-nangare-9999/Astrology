import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

const ZODIAC_SIGNS = [
  {
    name: 'Aries',
    paths: ['M0,7 L0,-2 C0,-7 -7,-7 -8,-2', 'M0,-2 C0,-7 7,-7 8,-2'],
  },
  {
    name: 'Taurus',
    paths: ['M-6,-7 C-5,-2 5,-2 6,-7'],
    circle: { cx: 0, cy: 3, r: 4.5 },
  },
  {
    name: 'Gemini',
    paths: ['M-7,-7 Q0,-4 7,-7', 'M-7,7 Q0,4 7,7', 'M-3,-5.5 L-3,5.5', 'M3,-5.5 L3,5.5'],
  },
  {
    name: 'Cancer',
    paths: ['M-5,-4.5 C0,-7.5 5.5,-5 7,-2', 'M5,4.5 C0,7.5 -5.5,5 -7,2'],
    circles: [
      { cx: -3.5, cy: -2, r: 2.3 },
      { cx: 3.5, cy: 2, r: 2.3 },
    ],
  },
  {
    name: 'Leo',
    paths: ['M-2.2,0.5 C-1,-7.5 5.5,-7.5 5,0 C4.5,5 2.5,7 7,6'],
    circle: { cx: -4.5, cy: 2.5, r: 2.6 },
  },
  {
    name: 'Virgo',
    paths: [
      'M-7,5 L-7,-4 C-7,-7 -3,-7 -3,-3 L-3,5',
      'M-3,-3 C-3,-7 1,-7 1,-3 L1,5',
      'M1,-3 C1,-7 5,-7 5,-2 C5,2 1,5 -1,7',
      'M2,2 C5,3 6,5 7,7',
    ],
  },
  {
    name: 'Libra',
    paths: ['M-7,5 L7,5', 'M-7,1.5 L-3.2,1.5 A3.3,3.3 0 1,1 3.2,1.5 L7,1.5'],
  },
  {
    name: 'Scorpio',
    paths: [
      'M-7,5 L-7,-4 C-7,-7 -3,-7 -3,-3 L-3,5',
      'M-3,-3 C-3,-7 1,-7 1,-3 L1,5',
      'M1,-3 C1,-7 5,-7 5,-3 L5,3 C5,6 7,6 8,3.5',
      'M6,3.5 L8.5,3.5 L7.5,6.5',
    ],
  },
  {
    name: 'Sagittarius',
    paths: ['M-6,6 L6,-6', 'M1,-6 L6,-6 L6,-1', 'M-4,0 L0,4'],
  },
  {
    name: 'Capricorn',
    paths: ['M-7,-5 L-3,5 L1,-5 C3,-7 6,-5 5,-1 C4,2 7,3 7,5.5 C7,7.5 4,8 3,6 C2,4 5,2 7,2'],
  },
  {
    name: 'Aquarius',
    paths: ['M-7,-2 L-4,-5 L-1,-2 L2,-5 L5,-2 L7,-4', 'M-7,4 L-4,1 L-1,4 L2,1 L5,4 L7,2'],
  },
  {
    name: 'Pisces',
    paths: ['M-5,-7 C-1,-3 -1,3 -5,7', 'M5,-7 C1,-3 1,3 5,7', 'M-6,0 L6,0'],
  },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-[#FFFDF9]">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-amber-200/30 via-orange-100/20 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-300/80 bg-amber-50/80 text-amber-900 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-6 shadow-sm">
              <Sparkles size={14} className="text-amber-600 animate-pulse" />
              <span>Vedic Astrology · Rituals · Guidance</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900 leading-[1.15] mb-6">
              Align your life with the{' '}
              <span className="text-gradient-fire italic font-semibold">
                stars &amp; sacred fire
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-stone-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8">
              Authentic Havan, Pooja, Hasth Rekha and Vastu guidance — performed with strict adherence to ancient Vedic rituals and mantras.
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white bg-gradient-fire shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/35 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Book a Consultation</span>
                <ArrowRight size={18} />
              </a>

              <a
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-semibold text-vermillion-700 bg-white border-2 border-vermillion-600/30 hover:border-vermillion-600 hover:bg-amber-50/50 transition-all transform hover:-translate-y-0.5"
              >
                Explore Services
              </a>
            </div>

            {/* Mini Trust Indicators */}
            <div className="mt-10 pt-6 border-t border-amber-100 flex items-center justify-center lg:justify-start gap-8 text-xs sm:text-sm text-stone-500">
              <div className="flex items-center gap-1.5">
                <span className="text-vermillion-600 font-bold">✓</span> Vedic Authenticity
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-vermillion-600 font-bold">✓</span> 15+ Yrs Experience
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-vermillion-600 font-bold">✓</span> 5000+ Families
              </div>
            </div>
          </div>

          {/* Right Column: Rotating Zodiac Wheel */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-72 h-72 sm:w-88 sm:h-88 md:w-96 md:h-96 flex items-center justify-center">
              {/* Pulsing Aura Behind */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400/20 via-orange-400/20 to-red-400/20 blur-2xl animate-pulse" />

              {/* Outer Slowly Rotating 12-Sign Zodiac Wheel */}
              <svg
                viewBox="0 0 400 400"
                className="w-full h-full animate-spin-zodiac drop-shadow-xl select-none"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Rotating 12-sign Zodiac Wheel"
              >
                {/* Warm Zodiac Band Fill */}
                <circle cx="200" cy="200" r="184" fill="#FFF9ED" fillOpacity="0.95" />
                <circle cx="200" cy="200" r="122" fill="#FFFDF9" />

                {/* Outer Bezel Rings */}
                <circle cx="200" cy="200" r="186" stroke="#D97706" strokeWidth="1.5" opacity="0.7" />
 