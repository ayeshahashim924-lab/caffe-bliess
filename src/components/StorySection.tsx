import React, { useState } from 'react';
import { Coffee } from 'lucide-react';
import { CAFE_IMAGES, STORY_STATS } from '../cafeConfig';

export const StorySection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="story" className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:px-12">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Interior Photography */}
        <div className="lg:col-span-7">
          <div
            data-cursor="View"
            className="luxury-photo-frame group aspect-[16/10] w-full bg-[#24140d]"
          >
            {!imgError ? (
              <img
                src={CAFE_IMAGES.storyInterior}
                alt="Warm candlelit interior of Caffe Bliess with brass espresso bar and velvet seating"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#341c11] to-[#1b0f0a] p-8 text-center">
                <Coffee className="mb-3 h-9 w-9 text-[#f5c76a]" />
                <p className="font-serif-display text-lg text-[#f6e7d0]">
                  The Velvet Espresso Salon
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Story Copy & Script Quote */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium tracking-[0.22em] text-[#d99a5b] uppercase">
            Our Story
          </p>

          <h2 className="mt-2 font-serif-display text-3xl font-semibold text-[#f6e7d0] sm:text-4xl">
            Slow Roasting, Warm Brass &amp; Quiet Rituals
          </h2>

          <blockquote className="mt-6 font-script text-3xl leading-snug text-[#f5c76a] sm:text-4xl">
            “Every cup is poured like a quiet celebration.”
          </blockquote>

          <p className="mt-5 text-base leading-relaxed text-[#f6e7d0]/80">
            Born from a passion for unhurried European café culture, Caffe Bliess pairs small-batch
            single-origin beans with morning-laminated French butter pastry. Whether you linger at
            the mahogany bar over a steaming cappuccino or pause for evening ganache cake under soft
            brass pendants, every detail is crafted to feel warm and memorable.
          </p>

          <div className="mt-9 grid grid-cols-3 gap-4 border-t border-[#f5c76a]/18 pt-7">
            {STORY_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="tabular-nums font-serif-display text-2xl font-semibold text-[#f5c76a] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs leading-snug text-[#f6e7d0]/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
