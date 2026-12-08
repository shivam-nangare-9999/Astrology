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

  // Auto rotate every 6 seconds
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
    <section id="clients" className="py-20 lg:py-28 bg-[#FFF9F0]/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-xs sm:text-sm font-bold tracking-widest text-vermillion-700 uppercase block mb-3">
            Our Clients
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-tight mb-4">
            Families who <span className="text-gradient-fire">trust us</span>
          </h2>
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white border border-amber-200 text-xs sm:text-sm font-medium text-amber-900 shadow-sm">
            <span className="font-semibold text-vermillion-700">5000 +</span> Clients Served
            <span className="text-stone-300">|</span>
            <span className="font-semibold text-vermillion-700">12 +</span> Cities Reached
          </div>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-3xl mx-auto">
          <div className="relative bg-white rounded-3xl p-8 sm:p-12 border border-amber-100 shadow-xl shadow-amber-900/5 transition-all">
            {/* Big Decorative Quote */}
            <Quote className="absolute top-6 right-8 text-amber-100 w-16 h-16 pointer-events-none" />

            {/* Stars */}
            <div className="flex items-center gap-1 mb-6">
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star key={i} size={20} className="fill-amber-400 text-amber-400" />
              ))}
            </div>

            {/* Review text */}
            <p className="font-serif text-xl sm:text-2xl text-stone-800 leading-relaxed italic mb-8 min-h-[96px]">
              "{current.review}"
            </p>

            {/* Client Info & Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-amber-100">
              <div>
                <h4 className="font-serif text-lg font-bold text-stone-900">
                  {current.name}
                </h4>
                <p className="text-xs sm:text-sm text-stone-500">
                  {current.city} · <span className="text-vermillion-700 font-medium">{current.service}</span>
                </p>
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prevReview}
                  aria-label="Previous review"
                  className="w-10 h-10 rounded-full border border-amber-200 flex items-center justify-center text-stone-600 hover:text-vermillion-700 hover:bg-amber-50 transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={nextReview}
                  aria-label="Next review"
                  className="w-10 h-10 rounded-full border border-amber-200 flex items-center justify-center text-stone-600 hover:text-vermillion-700 hover:bg-amber-50 transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center items-center gap-2.5 mt-8">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to review ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? 'w-8 bg-vermillion-600'
                    : 'w-2.5 bg-amber-200 hover:bg-amber-300'
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
