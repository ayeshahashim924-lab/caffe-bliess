import React from 'react';

interface GlitterBrandProps {
  size?: 'nav' | 'hero' | 'loader' | 'footer';
  className?: string;
  showStars?: boolean;
}

const STAR_POSITIONS = [
  { top: '-12%', left: '4%', delay: '0s', dur: '2.9s', scale: 0.9 },
  { top: '8%', left: '24%', delay: '0.8s', dur: '3.4s', scale: 0.65 },
  { top: '-18%', left: '49%', delay: '1.4s', dur: '2.6s', scale: 1.05 },
  { top: '12%', left: '75%', delay: '0.4s', dur: '3.1s', scale: 0.75 },
  { top: '-10%', left: '94%', delay: '1.9s', dur: '2.8s', scale: 0.95 },
  { top: '78%', left: '14%', delay: '1.1s', dur: '3.5s', scale: 0.7 },
  { top: '82%', left: '62%', delay: '2.1s', dur: '3.0s', scale: 0.85 },
  { top: '74%', left: '89%', delay: '0.5s', dur: '2.7s', scale: 0.75 },
];

export const GlitterBrand: React.FC<GlitterBrandProps> = ({
  size = 'hero',
  className = '',
  showStars = true,
}) => {
  const sizeClasses: Record<NonNullable<GlitterBrandProps['size']>, string> = {
    nav: 'text-2xl sm:text-3xl leading-none py-1',
    loader: 'text-5xl sm:text-6xl leading-tight py-1',
    hero: 'text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] leading-[1.08] py-2',
    footer: 'text-4xl sm:text-5xl leading-tight py-1',
  };

  const starPixelSize = size === 'hero' ? 14 : size === 'loader' ? 11 : 9;

  return (
    <span className={`relative inline-block select-none ${className}`}>
      <span className={`font-script glitter-text font-normal tracking-wide ${sizeClasses[size]}`}>
        Caffe Bliess
      </span>

      {showStars &&
        STAR_POSITIONS.slice(0, size === 'nav' ? 4 : STAR_POSITIONS.length).map((star, idx) => (
          <svg
            key={idx}
            aria-hidden="true"
            viewBox="0 0 24 24"
            width={Math.round(starPixelSize * star.scale)}
            height={Math.round(starPixelSize * star.scale)}
            className="glitter-star"
            style={
              {
                top: star.top,
                left: star.left,
                '--twinkle-delay': star.delay,
                '--twinkle-dur': star.dur,
              } as React.CSSProperties
            }
          >
            <path
              fill="currentColor"
              d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6Z"
            />
          </svg>
        ))}
    </span>
  );
};
