import React from 'react';

/**
 * Centered Vedic ornamental divider sitting directly on the section's top border.
 */
export default function SectionDivider({ bgVar = '--bg-services' }) {
  return (
    <div
      className="pointer-events-none select-none absolute -top-[14px] left-1/2 -translate-x-1/2 z-20"
      aria-hidden="true"
    >
      <div
        className="inline-flex items-center gap-2.5 px-4 py-1 rounded-full border border-[var(--accent-border)] shadow-sm"
        style={{ backgroundColor: `var(${bgVar})` }}
      >
        <span className="text-[10px] text-[var(--accent)]">✦</span>
        <span className="font-serif text-sm font-semibold text-[var(--accent-strong)] leading-none">
          ॐ
        </span>
        <span className="text-[10px] text-[var(--accent)]">✦</span>
      </div>
    </div>
  );
}
