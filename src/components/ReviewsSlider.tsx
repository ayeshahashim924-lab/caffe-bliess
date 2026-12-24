import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { GUEST_REVIEWS } from '../cafeConfig';
import { cafeAudio } from '../utils/ambientAudio';

export const ReviewsSlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = GUEST_REVIEWS.length;

  const goPrev = () => {
    cafeAudio.playClickChime();
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    cafeAudio.playClickChime();
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const current = GUEST_REVIEWS[activeIndex];

  return (
    <section id="reviews" className="relative z-10 mx-auto max-w-5xl px-6 py-20 md:px-12">
      <div className="relative rounded-[1.75rem] border border-[#f5c76a]/22 bg-[#25150e]/85 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:p-12">
        <div className="flex flex-col items-center text-center">
          <Quote className="mb-5 h-7 w-7 text-[#f5c76a]/80" aria-hidden="true" />

          <p className="text-xs font-medium tracking-[0.22em] text-[#d99a5b] uppercase">
            Salon Voices
          </p>

          <blockquote className="mt-5 max-w-2xl font-serif-display text-xl italic leading-relaxed text-[#f6e7d0] sm:text-2xl">
            “{current.quote}”
          </blockquote>

          <div className="mt-7 flex flex-col items-center">
            <p className="text-base font-semibold text-[#f5c76a]">{current.author}</p>
            <p className="mt-1 text-xs text-[#f6e7d0]/70">
              {current.role} · Ordered {current.orderedItem}
            </p>
          </div>

          {/* Slider Controls */}
          <div className="mt-8 flex items-center gap-5">
            <button
              type="button"
              aria-label="Previous review"
              data-cursor="View"
              onClick={goPrev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f5c76a]/30 text-[#f6e7d0] transition-colors hover:border-[#f5c76a] hover:text-[#f5c76a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c76a]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose review">
              {GUEST_REVIEWS.map((rev, idx) => (
                <button
                  key={rev.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Review by ${rev.author}`}
                  onClick={() => {
                    cafeAudio.playClickChime();
                    setActiveIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-7 bg-[#f5c76a]'
                      : 'w-2 bg-[#f5c76a]/30 hover:bg-[#f5c76a]/60'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Next review"
              data-cursor="View"
              onClick={goNext}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f5c76a]/30 text-[#f6e7d0] transition-colors hover:border-[#f5c76a] hover:text-[#f5c76a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c76a]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
