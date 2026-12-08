import React from 'react';

export default function Marquee() {
  const items = [
    'Kundli',
    'Vastu',
    'Numerology',
    'Naam Karan',
    'Griha Pravesh',
    'Business Growth',
    'Havan & Pooja',
    'Hasth Rekha',
    'Navagraha Shanti',
    'Dosha Nivaran',
  ];

  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 border-y border-amber-200/70 py-4 shadow-sm select-none">
      <div className="flex w-[200%] animate-marquee whitespace-nowrap">
        {/* Set 1 */}
        <div className="flex items-center gap-8 text-sm sm:text-base font-medium text-amber-950 px-4">
          {items.map((item, idx) => (
            <span key={`a-${idx}`} className="flex items-center gap-2">
              <span className="text-vermillion-600 font-bold">✦</span>
              <span className="tracking-wide font-serif text-base sm:text-lg">{item}</span>
              <span className="text-amber-300 ml-4">·</span>
            </span>
          ))}
        </div>

        {/* Set 2 (for continuous seamless loop) */}
        <div className="flex items-center gap-8 text-sm sm:text-base font-medium text-amber-950 px-4">
          {items.map((item, idx) => (
            <span key={`b-${idx}`} className="flex items-center gap-2">
              <span className="text-vermillion-600 font-bold">✦</span>
              <span className="tracking-wide font-serif text-base sm:text-lg">{item}</span>
              <span className="text-amber-300 ml-4">·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
