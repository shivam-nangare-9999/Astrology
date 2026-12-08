import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      name: 'Rohit Deshmukh',
      city: 'Pune',
      service: 'Griha Pravesh Pooja',
      review:
        'The Griha Pravesh puja was performed with such devotion and clarity. Our whole family felt a new positivity at home. The Pandit ji explained every mantra beautifully.',
      rating: 5,
    },
    {
      name: 'Priya Joshi',
      city: 'Satara',
      service: 'Naam Karan Ceremony',
      review:
        'Naam Karan ceremony for our baby was beautiful and done exactly as per Vedic tradition. The auspicious name suggested according to Janma Nakshatra was perfect.',
      rating: 5,
    },
    {
      name: 'Amitabh Kulkarni',
      city: 'Mumbai',
      service: 'Kundli Reading & Vastu Guidance',
      review:
        'Accurate Kundli reading and practical Vastu remedies helped our business turn around within months. No superstition, only pure spiritual logic and remedies that worked.',
      rating: 5,
    },
    {
      name: 'Sunita Patil',
      city: 'Kolhapur',
      service: 'Mahamrityunjaya Havan',
      review:
        "Pandit ji's calm guidance and Mahamrityunjaya havan brought tremendous peace during difficult times for my family. We are deeply grateful for their support.",
      rating: 5,
    },
  ];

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

  const current = reviews[currentIndex];

  return (
    <section id="clients" className="py-20 lg:py-28 bg-cream-glow text-obsidian-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase block mb-3">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-obsidian-900 leading-tight mb-3">
            Real Stories.{' '}
            <span className="italic font-medium text-gold-600">Real Transformations.</span>
          </h2>
          <p className="text-obsidian-800/75 text-sm sm:text-base">
            Trusted by 5000+ families across 12+ cities.
          </p>
        </div>

        {/* Clean Editorial Testimonial Card */}
        <div className="max-w-3xl mx-auto">
          <div className="relative bg-sand-50 p-8 sm:p-12 border border-gold-500/30 shadow-sm">
            <Quote className="absolute top-6 right-8 text-gold-500/20 w-14 h-14 pointer-events-none" />

            {/* Stars */}
            <div className="flex items-center gap-1 mb-6">
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star key={i} size={18} className="fill-gold-500 text-gold-500" />
              ))}
            </div>

            {/* Review Text */}
            <p className="font-serif text-xl sm:text-2xl text-obsidian-900 leading-relaxed italic mb-8 min-h-[96px]">
              &ldquo;{current.review}&rdquo;
            </p>

            {/* Client Info & Arrows */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-gold-500/20">
              <div>
                <h4 className="font-serif text-lg font-semibold text-obsidian-900">
                  {current.name}
                </h4>
                <p className="text-xs sm:text-sm text-obsidian-800/70">
                  {current.city} · <span className="text-gold-600 font-medium">{current.service}</span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prevReview}
                  aria-label="Previous review"
                  className="w-10 h-10 border border-obsidian-900/25 flex items-center justify-center text-obsidian-800 hover:bg-obsidian-900 hover:text-sand-50 transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={nextReview}
                  aria-label="Next review"
                  className="w-10 h-10 border border-obsidian-900/25 flex items-center justify-center text-obsidian-800 hover:bg-obsidian-900 hover:text-sand-50 transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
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
                className={`h-1.5 transition-all duration-300 ${currentIndex === idx
                  ? 'w-8 bg-gold-600'
                  : 'w-2.5 bg-obsidian-900/20 hover:bg-gold-500/60'
                  }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
