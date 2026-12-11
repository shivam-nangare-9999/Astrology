import React, { useRef } from 'react';

/**
 * Glassmorphic card with cursor-reactive golden spotlight & luminous border.
 */
export default function SpotlightCard({
  as: Component = 'div',
  className = '',
  children,
  ...props
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card group block w-full relative h-full rounded-2xl overflow-hidden ${className}`}
      {...props}
    >
      <div className="spotlight-border" aria-hidden="true" />
      <div className="spotlight-glow" aria-hidden="true" />
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </Component>
  );
}
