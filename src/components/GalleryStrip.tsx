import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_CARDS, GalleryCard } from '../cafeConfig';
import { cafeAudio } from '../utils/ambientAudio';

const GalleryTile: React.FC<{ card: GalleryCard }> = ({ card }) => {
  const [imgError, setImgError] = useState(false);
  const showPhoto = Boolean(card.imagePath) && !imgError;

  return (
    <article
      data-cursor="View"
      className="luxury-photo-frame group relative h-[280px] w-[300px] shrink-0 bg-[#25150e] sm:h-[310px] sm:w-[340px]"
    >
      {showPhoto ? (
        <>
          <img
            src={card.imagePath}
            alt={card.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1b0f0a]/90 via-[#1b0f0a]/30 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 z-10">
            <p className="text-xs tracking-widest text-[#f5c76a] uppercase">
              {card.index} · {card.caption}
            </p>
            <h3 className="mt-1 font-serif-display text-xl font-semibold text-[#f6e7d0]">
              {card.title}
            </h3>
          </div>
        </>
      ) : (
        <div
          className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br ${card.paletteClass} p-6 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]`}
        >
          {/* Delicate fine-line geometric curves */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-16 h-52 w-52 rounded-full border border-[#f5c76a]/15 transition-transform duration-700 group-hover:scale-110"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 -right-8 h-36 w-36 rounded-full border border-[#ffb8c6]/12"
          />

          <div className="flex items-center justify-between text-xs tracking-[0.2em] text-[#f5c76a]/85 uppercase">
            <span className="tabular-nums">{card.index}</span>
            <span className="text-[#d99a5b]">{card.caption}</span>
          </div>

          <div>
            <h3 className="font-serif-display text-2xl font-semibold leading-snug text-[#f6e7d0]">
              {card.title}
            </h3>
            <div className="my-3 h-px w-12 bg-[#f5c76a]/45" />
            <p className="text-sm leading-relaxed text-[#f6e7d0]/78">{card.detail}</p>
          </div>
        </div>
      )}
    </article>
  );
};

export const GalleryStrip: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const nudgeScroll = (direction: -1 | 1) => {
    cafeAudio.playClickChime();
    setPaused(true);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: direction * 360,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="gallery" className="relative z-10 overflow-hidden py-20">
      <div className="mx-auto mb-10 flex max-w-6xl items-end justify-between gap-6 px-6 md:px-12">
        <div>
          <p className="text-xs font-medium tracking-[0.22em] text-[#d99a5b] uppercase">
            Sensory Archive
          </p>
          <h2 className="mt-2 font-serif-display text-3xl font-semibold text-[#f6e7d0] sm:text-4xl">
            Inside the Craft
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Scroll gallery left"
            data-cursor="View"
            onClick={() => nudgeScroll(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#f5c76a]/30 bg-[#25150e] text-[#f6e7d0] transition-colors hover:border-[#f5c76a] hover:text-[#f5c76a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c76a]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Scroll gallery right"
            data-cursor="View"
            onClick={() => nudgeScroll(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#f5c76a]/30 bg-[#25150e] text-[#f6e7d0] transition-colors hover:border-[#f5c76a] hover:text-[#f5c76a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c76a]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Scrolling Strip */}
      <div
        ref={scrollContainerRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="gallery-wrapper overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div
          className="gallery-track gap-6 px-6 md:px-12"
          style={{
            animationPlayState: paused ? 'paused' : 'running',
          }}
        >
          {[...GALLERY_CARDS, ...GALLERY_CARDS].map((card, idx) => (
            <GalleryTile key={`${card.id}-${idx}`} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
};
