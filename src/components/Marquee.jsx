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
    <div className="relative w-full overflow-hidden bg-obsidian-950 border-y border-gold-500/15 py-3.5 select-none">
      <div className="flex w-[200%] animate-marquee whitespace-nowrap">
        {[0, 1].map((setIdx) => (
          <div key={setIdx} className="flex items-center gap-8 text-xs sm:text-sm font-medium text-sand-200/80 px-4">
            {items.map((item, idx) => (
              <span key={`${setIdx}-${idx}`} className="flex items-center gap-2.5">
                <span className="text-gold-400">✦</span>
                <span className="tracking-[0.14em] uppercase">{item}</span>
                <span className="text-gold-500/30 ml-4">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
