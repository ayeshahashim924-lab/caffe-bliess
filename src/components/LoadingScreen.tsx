import React, { useEffect, useState } from 'react';
import { GlitterBrand } from './GlitterBrand';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'filling' | 'revealing' | 'exiting'>('filling');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setPhase('revealing'), 1050);
    const t2 = window.setTimeout(() => setPhase('exiting'), 2150);
    const t3 = window.setTimeout(() => onComplete(), 2750);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Preparing Caffe Bliess"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1b0f0a] px-6 transition-all duration-700 ease-out ${
        phase === 'exiting' ? 'pointer-events-none opacity-0 scale-[1.03]' : 'opacity-100 scale-100'
      }`}
    >
      {/* Subtle radial candlelight aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(217,154,91,0.18)_0%,rgba(245,199,106,0.06)_45%,transparent_72%)] blur-2xl"
      />

      {/* Filling Coffee Cup SVG */}
      <div className="relative mb-6 flex flex-col items-center">
        {/* Soft rising steam during reveal */}
        <div className="relative h-8 w-20 overflow-visible" aria-hidden="true">
          <div
            className="steam-plume absolute left-5 bottom-0 h-8 w-3 rounded-full bg-[#f6e7d0]/25 blur-[6px]"
            style={{ '--steam-dur': '3s', '--steam-delay': '0.3s' } as React.CSSProperties}
          />
          <div
            className="steam-plume absolute left-11 bottom-0 h-9 w-3.5 rounded-full bg-[#f5c76a]/20 blur-[6px]"
            style={{ '--steam-dur': '3.4s', '--steam-delay': '0.8s' } as React.CSSProperties}
          />
        </div>

        <svg
          width="96"
          height="84"
          viewBox="0 0 96 84"
          fill="none"
          aria-hidden="true"
          className="drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]"
        >
          <defs>
            <clipPath id="cup-interior-clip">
              <path d="M18 18 H68 V44 C68 59 56 70 43 70 C30 70 18 59 18 44 Z" />
            </clipPath>
            <linearGradient id="espresso-fill-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f5c76a" />
              <stop offset="14%" stopColor="#d99a5b" />
              <stop offset="40%" stopColor="#5c2c16" />
              <stop offset="100%" stopColor="#241008" />
            </linearGradient>
          </defs>

          {/* Liquid rising inside clipped cup silhouette */}
          <g clipPath="url(#cup-interior-clip)">
            <rect
              x="16"
              y="16"
              width="54"
              height="56"
              fill="url(#espresso-fill-grad)"
              className="espresso-liquid-fill"
            />
          </g>

          {/* Cup handle */}
          <path
            d="M68 24 H75 C81 24 85 29 85 35 C85 41 81 46 75 46 H68"
            stroke="#f5c76a"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Cup rim & body outline */}
          <path
            d="M17 18 H69 V44 C69 59.5 57.5 71 43 71 C28.5 71 17 59.5 17 44 Z"
            stroke="#f5c76a"
            strokeWidth="2.2"
          />

          {/* Gold saucer line */}
          <path
            d="M12 77 H74"
            stroke="#d99a5b"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      </div>

      {/* Blur-fade glitter logo reveal */}
      <div
        className={`text-center transition-all duration-700 ${
          phase === 'filling' ? 'opacity-0 blur-md translate-y-2' : 'blur-logo-reveal'
        }`}
      >
        <GlitterBrand size="loader" showStars />
        <p className="mt-2 font-serif-display text-sm tracking-[0.26em] text-[#d99a5b] uppercase">
          Coffee · Cakes · Bliss
        </p>
      </div>
    </div>
  );
};
