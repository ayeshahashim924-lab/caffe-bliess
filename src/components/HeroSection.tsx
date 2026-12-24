import React, { useEffect, useState } from 'react';
import { ArrowDownRight, Coffee } from 'lucide-react';
import { CAFE_IMAGES, VISIT_DETAILS } from '../cafeConfig';
import { GlitterBrand } from './GlitterBrand';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onOrderNow: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOrderNow }) => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMouse = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      setMouse({ x: nx, y: ny });
    };

    const handleScroll = () => {
      setScrollY(Math.min(window.scrollY, 700));
    };

    window.addEventListener('mousemove', handleMouse, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-76px)] items-center overflow-hidden px-6 pb-20 pt-12 md:px-12 lg:px-16"
    >
      {/* Parallax atmospheric warm radial background glow */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${mouse.x * -24}px, ${mouse.y * -24 + scrollY * 0.14}px, 0)`,
        }}
        className="pointer-events-none absolute -top-24 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(217,154,91,0.16)_0%,rgba(255,184,198,0.06)_38%,transparent_70%)] blur-3xl transition-transform duration-700 ease-out"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <div
          style={{
            transform: `translate3d(${mouse.x * 8}px, ${mouse.y * 8 + scrollY * 0.05}px, 0)`,
          }}
          className="transition-transform duration-500 ease-out lg:col-span-6"
        >
          <p className="mb-4 text-xs font-medium tracking-[0.22em] text-[#d99a5b] uppercase">
            Artisanal Coffee Salon · Mayfair
          </p>

          <h1 className="mb-4">
            <span className="sr-only">Caffe Bliess</span>
            <GlitterBrand size="hero" showStars />
          </h1>

          <p className="font-serif-display text-2xl font-medium tracking-wide text-[#f6e7d0] sm:text-3xl">
            {VISIT_DETAILS.tagline}
          </p>

          <div className="my-6 h-px w-24 bg-gradient-to-r from-[#f5c76a] via-[#ffb8c6]/60 to-transparent" />

          <p className="max-w-lg text-base leading-relaxed text-[#f6e7d0]/82 sm:text-lg">
            Single-origin roasts pulled slow over brass, velvety microfoam poured by hand, and
            warm French patisserie gilded for unhurried mornings and candlelit evenings.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <MagneticButton
              onClick={onOrderNow}
              cursorText="Order"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#f5c76a] via-[#f6d992] to-[#d99a5b] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#1b0f0a] shadow-[0_10px_30px_rgba(245,199,106,0.28)] hover:shadow-[0_14px_38px_rgba(245,199,106,0.42)] whitespace-nowrap shrink-0"
            >
              <span>Order Now</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <a
              href="#menu"
              data-cursor="Explore"
              className="group inline-flex items-center gap-2 border-b border-[#f5c76a]/35 pb-1 text-sm font-medium text-[#f6e7d0]/90 transition-colors hover:border-[#f5c76a] hover:text-[#f5c76a] whitespace-nowrap shrink-0"
            >
              <span>Explore Menu</span>
            </a>
          </div>
        </div>

        {/* Right Parallax Cup & Rising Steam Centerpiece */}
        <div className="relative flex items-center justify-center lg:col-span-6">
          {/* Parallax Floating Coffee Bean Layer (Deep) */}
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(${mouse.x * -36}px, ${mouse.y * -36 + scrollY * -0.08}px, 0)`,
            }}
            className="pointer-events-none absolute -left-3 top-10 z-20 hidden h-12 w-12 items-center justify-center rounded-full border border-[#f5c76a]/25 bg-[#24140d]/90 shadow-lg backdrop-blur-sm transition-transform duration-500 sm:flex"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <ellipse cx="12" cy="12" rx="9" ry="6.2" transform="rotate(-28 12 12)" fill="#3b2114" stroke="#f5c76a" strokeWidth="1.2" />
              <path d="M6.5 15 C10.5 13 13.5 11 17.5 9" stroke="#f5c76a" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>

          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(${mouse.x * 32}px, ${mouse.y * 32 + scrollY * -0.12}px, 0)`,
            }}
            className="pointer-events-none absolute -right-2 bottom-12 z-20 hidden h-14 w-14 items-center justify-center rounded-full border border-[#ffb8c6]/30 bg-[#24140d]/90 shadow-lg backdrop-blur-sm transition-transform duration-500 sm:flex"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <ellipse cx="12" cy="12" rx="9" ry="6.2" transform="rotate(24 12 12)" fill="#472617" stroke="#ffb8c6" strokeWidth="1.2" />
              <path d="M6.5 9.5 C10.5 11.5 13.5 13 17.5 14.5" stroke="#f5c76a" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>

          {/* Main Cup Frame with Multi-Speed Parallax */}
          <div
            data-cursor="View"
            style={{
              transform: `translate3d(${mouse.x * 16}px, ${mouse.y * 16 + scrollY * -0.04}px, 0)`,
            }}
            className="group relative w-full max-w-[490px] transition-transform duration-500 ease-out"
          >
            {/* Outer delicate gold halo ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[1.75rem] border border-[#f5c76a]/15"
            />

            {/* Rising Steam Plumes above cup */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-4 z-20 h-32 w-40 -translate-x-1/2 overflow-visible"
            >
              <div
                className="steam-plume absolute left-8 bottom-4 h-24 w-7 rounded-full bg-[#f6e7d0]/20 blur-xl"
                style={{ '--steam-dur': '4.6s', '--steam-delay': '0s', '--steam-drift': '12px' } as React.CSSProperties}
              />
              <div
                className="steam-plume absolute left-16 bottom-2 h-28 w-8 rounded-full bg-[#f5c76a]/16 blur-xl"
                style={{ '--steam-dur': '5.4s', '--steam-delay': '1.2s', '--steam-drift': '-14px' } as React.CSSProperties}
              />
              <div
                className="steam-plume absolute left-24 bottom-6 h-20 w-6 rounded-full bg-[#ffb8c6]/14 blur-xl"
                style={{ '--steam-dur': '4.1s', '--steam-delay': '2.3s', '--steam-drift': '8px' } as React.CSSProperties}
              />
            </div>

            <div className="luxury-photo-frame aspect-square bg-[#24140d]">
              {!imgError ? (
                <img
                  src={CAFE_IMAGES.heroCup}
                  alt="Steaming artisanal cappuccino with delicate rosetta latte art at Caffe Bliess"
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#341c11] to-[#1b0f0a] p-8 text-center">
                  <Coffee className="mb-3 h-10 w-10 text-[#f5c76a]" />
                  <p className="font-serif-display text-lg text-[#f6e7d0]">
                    Signature Velvet Cappuccino
                  </p>
                </div>
              )}

              {/* Bottom subtle scrim for depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1b0f0a]/80 via-[#1b0f0a]/25 to-transparent"
              />
              <div className="absolute bottom-5 left-6 right-6 z-10 flex items-center justify-between text-xs text-[#f6e7d0]/90">
                <span className="font-serif-display italic tracking-wide">
                  House Rosetta Pour
                </span>
                <span className="tabular-nums text-[#f5c76a]">62°C Microfoam</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
