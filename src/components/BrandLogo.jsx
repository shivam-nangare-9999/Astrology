import React from 'react';

/**
 * Circular brand emblem with rotating celestial border and blinking golden points.
 */
export default function BrandLogo({ size = 'md', onDark = false }) {
  const sizeClass = size === 'lg' ? 'w-12 h-12' : 'w-11 h-11';

  return (
    <div className={`relative ${sizeClass} flex items-center justify-center shrink-0`}>
      {/* Rotating celestial ring with blinking golden border dots */}
      <svg
        viewBox="0 0 48 48"
        className="absolute inset-0 w-full h-full brand-ring-rotate pointer-events-none select-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="24"
          cy="24"
          r="21"
          stroke={onDark ? 'var(--text-footer-accent)' : 'var(--accent)'}
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.7"
        />
        {Array.from({ length: 12 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 30} 24 24) translate(24 3)`}>
            <circle
              cx="0"
              cy="0"
              r="1.35"
              fill={onDark ? 'var(--text-footer-accent)' : 'var(--accent-strong)'}
              className="zodiac-border-point"
              style={{ animationDelay: `${(i % 4) * 0.45}s` }}
            />
          </g>
        ))}
      </svg>

      {/* Stationary inner OM medallion */}
      <div
        className="w-[74%] h-[74%] rounded-full flex items-center justify-center shadow-inner border"
        style={{
          backgroundColor: onDark ? 'var(--bg-footer)' : 'var(--bg-primary)',
          borderColor: onDark ? 'rgba(251, 191, 36, 0.35)' : 'var(--accent-border)',
        }}
      >
        <span
          className="font-serif text-lg font-semibold select-none leading-none"
          style={{ color: onDark ? 'var(--text-footer-accent)' : 'var(--accent-strong)' }}
        >
          ॐ
        </span>
      </div>
    </div>
  );
}
