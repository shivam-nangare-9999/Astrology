import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import Reveal from './Reveal';
import SectionDivider from './SectionDivider';

export default function Testimonials({ t }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const reviews = t.testimonials.reviews;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const current = reviews[currentIndex] || reviews[0];

  return (
    <section id="clients" className="py-14 sm:py-20 lg:py-24 bg-[var(--bg-testimonials)] text-[var(--text-body)] border-t border-[var(--accent-border)] relative transition-colors duration-300">
      <SectionDivider bgVar="--bg-testimonials" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <Reveal className="max-w-2xl mx-auto text-center mb-10 sm:mb-14">
          <span className="text-xs font-semibold tracking-[0.22em] text-[var(--accent)] uppercase block mb-3">
            {t.testimonials.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[var(--text-heading)] leading-tight mb-3">
            {t.testimonials.titleStart}{' '}
            <span className="italic font-medium text-[var(--accent-strong)]">{t.testimonials.titleHighlight}</span>
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base">
            {t.testimonials.subtitle}
          </p>
        </Reveal>

        {/* Testimonial Card */}
        <Reveal delay={120} className="max-w-3xl mx-auto">
          <div className="relative bg-[var(--bg-surface)] p-6 sm:p-10 lg:p-12 rounded-2xl border border-[var(--accent-border)] shadow-xl shadow-black/5 transition-colors duration-300">
            <Quote className="absolute top-5 right-6 sm:top-6 sm:right-8 text-[var(--accent)] opacity-15 w-10 h-10 sm:w-14 sm:h-14 pointer-events-none" />

            {/* Smooth Animated Slide Wrapper */}
            <div key={currentIndex} className="animate-fade-slide">
              {/* Stars */}
              <div className="flex items-center gap-1 mb-4 sm:mb-6">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} size={17} className="fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>

              {/* Review Text */}
              <p className="font-serif text-lg sm:text-2xl text-[var(--text-heading)] leading-relaxed italic mb-6 sm:mb-8 min-h-[76px] sm:min-h-[96px]">
                &ldquo;{current.review}&rdquo;
              </p>

              {/* Client Info & Arrows */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[var(--accent-border)]">
                <div>
                  <h4 className="font-serif text-lg font-semibold text-[var(--text-heading)]">
                    {current.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                    {current.city} · <span className="text-[var(--accent-strong)] font-medium">{current.service}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={prevReview}
                    aria-label="Previous review"
                    className="w-10 h-10 rounded-sm border border-[var(--accent-border-strong)] flex items-center justify-center text-[var(--accent-strong)] hover:bg-[var(--accent)] hover:text-[var(--btn-filled-text)] transition-all duration-300"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={nextReview}
                    aria-label="Next review"
                    className="w-10 h-10 rounded-sm border border-[var(--accent-border-strong)] flex items-center justify-center text-[var(--accent-strong)] hover:bg-[var(--accent)] hover:text-[var(--btn-filled-text)] transition-all duration-300"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center items-center gap-2.5 mt-7">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to review ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? 'w-8 bg-[var(--accent)]'
                    : 'w-2.5 bg-[var(--accent)] opacity-30 hover:opacity-65'
                }`}
              />
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  );
}
