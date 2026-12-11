import React from 'react';

const EMBERS = [
  { left: '6%', size: 4, duration: '15s', delay: '-2s', color: '#EA580C' },
  { left: '12%', size: 6, duration: '19s', delay: '-8s', color: '#F59E0B' },
  { left: '19%', size: 3.5, duration: '14s', delay: '-5s', color: '#FB923C' },
  { left: '26%', size: 5, duration: '21s', delay: '-11s', color: '#D97706' },
  { left: '33%', size: 4.5, duration: '17s', delay: '-3s', color: '#F59E0B' },
  { left: '41%', size: 6.5, duration: '22s', delay: '-14s', color: '#EA580C' },
  { left: '48%', size: 3.5, duration: '16s', delay: '-6s', color: '#FBBF24' },
  { left: '55%', size: 5, duration: '20s', delay: '-9s', color: '#FB923C' },
  { left: '63%', size: 4, duration: '15s', delay: '-1s', color: '#D97706' },
  { left: '70%', size: 6, duration: '18s', delay: '-12s', color: '#F59E0B' },
  { left: '78%', size: 4.5, duration: '16s', delay: '-4s', color: '#EA580C' },
  { left: '85%', size: 5.5, duration: '23s', delay: '-15s', color: '#FBBF24' },
  { left: '91%', size: 4, duration: '17s', delay: '-7s', color: '#FB923C' },
  { left: '96%', size: 5, duration: '19s', delay: '-10s', color: '#D97706' },
];

function SacredMandalaSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="200" cy="200" r="192" stroke="#D97706" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="200" cy="200" r="176" stroke="#EA580C" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="142" stroke="#D97706" strokeWidth="0.9" />
      <circle cx="200" cy="200" r="96" stroke="#EA580C" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="200" cy="200" r="56" stroke="#D97706" strokeWidth="1" />

      {/* 12 Outer Lotus Petals */}
      {Array.from({ length: 12 }).map((_, i) => (
        <path
          key={`petal-${i}`}
          d="M200 24 C216 58 216 90 200 116 C184 90 184 58 200 24 Z"
          stroke="#EA580C"
          strokeWidth="0.9"
          transform={`rotate(${i * 30} 200 200)`}
        />
      ))}

      {/* 8-Pointed Sri Yantra / Ashtadal Geometry */}
      <rect x="102" y="102" width="196" height="196" stroke="#D97706" strokeWidth="0.9" />
      <rect
        x="102"
        y="102"
        width="196"
        height="196"
        stroke="#EA580C"
        strokeWidth="0.9"
        transform="rotate(45 200 200)"
      />

      {/* 12 Radial Spokes */}
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={`spoke-${i}`}
          x1="200"
          y1="24"
          x2="200"
          y2="376"
          stroke="#D97706"
          strokeWidth="0.6"
          opacity="0.65"
          transform={`rotate(${i * 15} 200 200)`}
        />
      ))}
    </svg>
  );
}

/**
 * Light-theme ambient background: faint rotating sacred mandalas and gentle rising golden embers.
 */
export default function LightSacredBackground() {
  return (
    <div className="light-sacred-wrap" aria-hidden="true">
      {/* Subtle Morning Aarti Warm Radial Glow */}
      <div className="light-sunrise-aura" />

      {/* Faint Slowly Rotating Sacred Mandala Watermarks */}
      <SacredMandalaSvg className="light-mandala-primary light-mandala-spin" />
      <SacredMandalaSvg className="light-mandala-secondary light-mandala-spin-reverse" />

      {/* Subtle Rising Sacred Agni / Diya Golden Embers */}
      {EMBERS.map((ember, idx) => (
        <span
          key={idx}
          className="sacred-ember"
          style={{
            left: ember.left,
            width: `${ember.size}px`,
            height: `${ember.size}px`,
            backgroundColor: ember.color,
            boxShadow: `0 0 ${ember.size * 2.4}px ${ember.color}`,
            animationDuration: ember.duration,
            animationDelay: ember.delay,
          }}
        />
      ))}
    </div>
  );
}
