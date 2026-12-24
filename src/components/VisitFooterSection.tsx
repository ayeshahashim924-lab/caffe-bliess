import React, { useState } from 'react';
import { Clock, ExternalLink, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { VISIT_DETAILS } from '../cafeConfig';
import { cafeAudio } from '../utils/ambientAudio';
import { GlitterBrand } from './GlitterBrand';

export const VisitFooterSection: React.FC = () => {
  const [mapZoomed, setMapZoomed] = useState(false);

  return (
    <>
      <section id="visit" className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Contact, Address & Opening Hours */}
          <div className="flex flex-col justify-between rounded-[1.5rem] border border-[#f5c76a]/22 bg-[#25150e] p-8 sm:p-10 lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] text-[#d99a5b] uppercase">
                Visit the Salon
              </p>
              <h2 className="mt-2 font-serif-display text-3xl font-semibold text-[#f6e7d0] sm:text-4xl">
                Find Us in Amberwell Quarter
              </h2>

              <div className="my-6 h-px w-20 bg-gradient-to-r from-[#f5c76a] to-transparent" />

              <div className="space-y-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f5c76a]" />
                  <div>
                    <p className="font-medium text-[#f6e7d0]">{VISIT_DETAILS.addressLine1}</p>
                    <p className="text-[#f6e7d0]/72">{VISIT_DETAILS.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#f5c76a]" />
                  <div className="w-full max-w-xs space-y-1.5">
                    {VISIT_DETAILS.hours.map((row) => (
                      <div key={row.days} className="flex justify-between gap-4">
                        <span className="text-[#f6e7d0]/75">{row.days}</span>
                        <span className="tabular-nums font-medium text-[#f6e7d0]">{row.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#f5c76a]" />
                  <a
                    href={`tel:${VISIT_DETAILS.phoneDisplay.replace(/\s+/g, '')}`}
                    className="tabular-nums text-[#f6e7d0]/85 transition-colors hover:text-[#f5c76a]"
                  >
                    {VISIT_DETAILS.phoneDisplay} · {VISIT_DETAILS.email}
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp & Instagram Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-4 border-t border-[#f5c76a]/15 pt-7">
              <a
                href={VISIT_DETAILS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Order"
                onClick={() => cafeAudio.playClickChime()}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f5c76a] to-[#d99a5b] px-6 py-3 text-xs font-semibold text-[#1b0f0a] shadow-[0_8px_24px_rgba(245,199,106,0.22)] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Concierge</span>
              </a>

              <a
                href={VISIT_DETAILS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="View"
                onClick={() => cafeAudio.playClickChime()}
                className="inline-flex items-center gap-2 rounded-full border border-[#f5c76a]/40 bg-[#1b0f0a] px-6 py-3 text-xs font-medium text-[#f6e7d0] transition-colors hover:border-[#ffb8c6] hover:text-[#ffb8c6] whitespace-nowrap shrink-0"
              >
                <Instagram className="h-4 w-4" />
                <span>{VISIT_DETAILS.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Interactive Styled Map Placeholder Card */}
          <div className="relative min-h-[340px] overflow-hidden rounded-[1.5rem] border border-[#f5c76a]/22 bg-[#170c08] lg:col-span-6">
            {/* Architectural Espresso Street Grid */}
            <div
              className={`relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                mapZoomed ? 'scale-[1.18]' : 'scale-100'
              }`}
            >
              <svg
                viewBox="0 0 600 460"
                className="h-full w-full object-cover opacity-85"
                aria-hidden="true"
              >
                <rect width="600" height="460" fill="#170c08" />
                {/* Subtle golden street lines */}
                <g stroke="#d99a5b" strokeOpacity="0.2" strokeWidth="1.4">
                  <path d="M0 110 L600 85" />
                  <path d="M0 225 L600 245" strokeOpacity="0.34" strokeWidth="2.4" />
                  <path d="M0 340 L600 325" />
                  <path d="M135 0 L110 460" />
                  <path d="M300 0 L315 460" strokeOpacity="0.34" strokeWidth="2.4" />
                  <path d="M465 0 L485 460" />
                </g>
                {/* Plaza circle */}
                <circle
                  cx="308"
                  cy="236"
                  r="42"
                  fill="#24140d"
                  stroke="#f5c76a"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                {/* Neighborhood labels */}
                <text
                  x="150"
                  y="214"
                  fill="#f6e7d0"
                  fillOpacity="0.45"
                  fontSize="11"
                  letterSpacing="3"
                >
                  VELVET ARCADE
                </text>
                <text
                  x="338"
                  y="145"
                  fill="#f6e7d0"
                  fillOpacity="0.35"
                  fontSize="10"
                  letterSpacing="2"
                >
                  MAYFAIR GROVE
                </text>
              </svg>

              {/* Glowing Salon Pin */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <div className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#f5c76a] bg-[#1b0f0a] shadow-[0_0_32px_rgba(245,199,106,0.5)]">
                  <MapPin className="h-5 w-5 text-[#f5c76a]" />
                </div>
                <div className="mt-2 rounded-full border border-[#f5c76a]/30 bg-[#1b0f0a]/95 px-3.5 py-1 text-xs font-medium text-[#f6e7d0] shadow-lg backdrop-blur-sm whitespace-nowrap">
                  Caffe Bliess · 428 Velvet Arcade
                </div>
              </div>
            </div>

            {/* Map Overlay Controls */}
            <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between gap-3">
              <button
                type="button"
                data-cursor="View"
                onClick={() => {
                  cafeAudio.playClickChime();
                  setMapZoomed((prev) => !prev);
                }}
                className="rounded-full border border-[#f5c76a]/35 bg-[#1b0f0a]/90 px-4 py-2 text-xs font-medium text-[#f6e7d0] backdrop-blur-sm transition-colors hover:border-[#f5c76a] hover:text-[#f5c76a] whitespace-nowrap shrink-0"
              >
                {mapZoomed ? 'Reset View' : 'Inspect Quarter'}
              </button>

              <a
                href={VISIT_DETAILS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="View"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#f5c76a]/35 bg-[#1b0f0a]/90 px-4 py-2 text-xs font-medium text-[#f5c76a] backdrop-blur-sm transition-colors hover:bg-[#f5c76a] hover:text-[#1b0f0a] whitespace-nowrap shrink-0"
              >
                <span>Directions</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer with Glitter Brand */}
      <footer className="relative z-10 border-t border-[#f5c76a]/15 bg-[#140b07] px-6 py-14 md:px-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
          <div>
            <GlitterBrand size="footer" showStars />
            <p className="mt-1 font-serif-display text-sm tracking-widest text-[#d99a5b]">
              {VISIT_DETAILS.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#f6e7d0]/75"
          >
            <a href="#menu" className="transition-colors hover:text-[#f5c76a] whitespace-nowrap">
              Menu
            </a>
            <a
              href="#signature"
              className="transition-colors hover:text-[#f5c76a] whitespace-nowrap"
            >
              Signature
            </a>
            <a href="#story" className="transition-colors hover:text-[#f5c76a] whitespace-nowrap">
              Our Story
            </a>
            <a href="#visit" className="transition-colors hover:text-[#f5c76a] whitespace-nowrap">
              Visit Us
            </a>
          </nav>

          <p className="text-xs text-[#f6e7d0]/55">
            © {new Date().getFullYear()} Caffe Bliess. Crafted for warm moments.
          </p>
        </div>
      </footer>
    </>
  );
};
