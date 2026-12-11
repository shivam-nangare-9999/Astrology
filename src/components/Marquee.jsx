import React from 'react';

export default function Marquee({ t }) {
  const items = t.marquee;

  return (
    <div className="relative w-full overflow-hidden bg-[var(--bg-marquee)] border-y border-[var(--accent-border)] py-3.5 select-none transition-colors duration-300">
      <div className="flex w-[200%] animate-marquee whitespace-nowrap">
        {[0, 1].map((setIdx) => (
          <div key={setIdx} className="flex items-center gap-8 text-xs sm:text-sm font-medium text-[var(--text-body)] px-4">
            {items.map((item, idx) => (
              <span key={`${setIdx}-${idx}`} className="flex items-center gap-2.5">
                <span className="text-[var(--accent)]">✦</span>
                <span className="tracking-[0.12em] uppercase">{item}</span>
                <span className="text-[var(--accent)] opacity-40 ml-4">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
