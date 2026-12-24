import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { SIGNATURE_SPOTLIGHT } from '../cafeConfig';
import { MagneticButton } from './MagneticButton';

interface SignatureSpotlightProps {
  onAddSignature: () => void;
}

export const SignatureSpotlight: React.FC<SignatureSpotlightProps> = ({ onAddSignature }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="signature"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:px-12"
    >
      <div className="relative overflow-hidden rounded-[1.75rem] border border-[#f5c76a]/28 bg-gradient-to-br from-[#2a170f] via-[#20110b] to-[#170c08] p-7 sm:p-10 lg:p-14">
        {/* Animated soft golden & blush ambient aura behind the drink */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(245,199,106,0.22)_0%,rgba(255,184,198,0.08)_45%,transparent_72%)] blur-3xl animate-pulse"
          style={{ animationDuration: '6s' }}
        />

        <div className="relative z-10 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Big Close-up Photo */}
          <div className="lg:col-span-6">
            <div
              data-cursor="View"
              className="luxury-photo-frame group h-full min-h-[320px] bg-[#1b0f0a]"
            >
              {!imgError ? (
                <img
                  src={SIGNATURE_SPOTLIGHT.imagePath}
                  alt={SIGNATURE_SPOTLIGHT.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#3b2012] to-[#1b0f0a] p-8 text-center">
                  <Sparkles className="mb-3 h-9 w-9 text-[#f5c76a]" />
                  <p className="font-serif-display text-xl text-[#f6e7d0]">
                    {SIGNATURE_SPOTLIGHT.name}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Editorial Spotlight Copy */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.22em] text-[#ffb8c6] uppercase">
              House Signature Spotlight
            </p>

            <h2 className="mt-3 font-serif-display text-3xl font-semibold leading-tight text-[#f6e7d0] sm:text-4xl lg:text-5xl text-balance">
              {SIGNATURE_SPOTLIGHT.name}
            </h2>

            <div className="my-6 h-px w-20 bg-gradient-to-r from-[#f5c76a] to-transparent" />

            <p className="text-base leading-relaxed text-[#f6e7d0]/85 sm:text-lg">
              {SIGNATURE_SPOTLIGHT.tagline}
            </p>

            <p className="mt-4 text-sm font-medium tracking-wide text-[#d99a5b]">
              {SIGNATURE_SPOTLIGHT.tastingNotes}
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#f5c76a]/15 py-5">
              <div>
                <p className="text-xs text-[#f6e7d0]/60">Extraction</p>
                <p className="mt-1 font-serif-display text-base text-[#f6e7d0]">Double Ristretto</p>
              </div>
              <div>
                <p className="text-xs text-[#f6e7d0]/60">Caramel</p>
                <p className="mt-1 font-serif-display text-base text-[#f6e7d0]">Copper-Kettle</p>
              </div>
              <div>
                <p className="text-xs text-[#f6e7d0]/60">Finish</p>
                <p className="mt-1 font-serif-display text-base text-[#f5c76a]">24K Gold Dust</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <MagneticButton
                onClick={onAddSignature}
                cursorText="Order"
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#f5c76a] via-[#f6d992] to-[#d99a5b] px-7 py-3.5 text-sm font-semibold text-[#1b0f0a] shadow-[0_10px_28px_rgba(245,199,106,0.28)] hover:shadow-[0_14px_38px_rgba(245,199,106,0.42)] whitespace-nowrap shrink-0"
              >
                <span>Order Signature</span>
                <span className="tabular-nums font-bold">
                  ${SIGNATURE_SPOTLIGHT.price.toFixed(2)}
                </span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
