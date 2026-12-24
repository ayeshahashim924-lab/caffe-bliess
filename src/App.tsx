/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { SIGNATURE_SPOTLIGHT } from './cafeConfig';
import { AmbientParticles } from './components/AmbientParticles';
import { CustomCursor } from './components/CustomCursor';
import { GalleryStrip } from './components/GalleryStrip';
import { GlitterBrand } from './components/GlitterBrand';
import { HeroSection } from './components/HeroSection';
import { LoadingScreen } from './components/LoadingScreen';
import { MenuSection } from './components/MenuSection';
import { CartItem, OrderDrawer } from './components/OrderDrawer';
import { ReviewsSlider } from './components/ReviewsSlider';
import { SignatureSpotlight } from './components/SignatureSpotlight';
import { StorySection } from './components/StorySection';
import { VisitFooterSection } from './components/VisitFooterSection';
import { cafeAudio } from './utils/ambientAudio';

/* Scroll-triggered reveal wrapper respecting prefers-reduced-motion */
const RevealSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [visible, setVisible] = useState(false);
  const [refEl, setRefEl] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!refEl) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(refEl);
    return () => observer.disconnect();
  }, [refEl]);

  return (
    <div ref={setRefEl} className={visible ? 'reveal-visible' : 'reveal-hidden'}>
      {children}
    </div>
  );
};

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const addItemToCart = (item: { id: string; name: string; price: number; category: string }) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setDrawerOpen(true);
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const removeCartItem = (id: string) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleToggleAudio = () => {
    const nextState = cafeAudio.toggle();
    setAudioPlaying(nextState);
  };

  return (
    <div className="relative min-h-screen bg-[#1b0f0a] text-[#f6e7d0]">
      {/* Cinematic Loading Screen */}
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}

      {/* Custom Luxury Cursor + Glitter Trail + Touch Sparkles */}
      <CustomCursor />

      {/* Ambient Floating Coffee Beans & Golden Dust */}
      <AmbientParticles />

      {/* Top Gold Scroll-Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[80] h-[2.5px] w-full bg-[#2b1810]"
      >
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-[#d99a5b] via-[#f5c76a] to-[#ffb8c6] shadow-[0_0_12px_rgba(245,199,106,0.75)] transition-[width] duration-75"
        />
      </div>

      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-[70] border-b border-[#f5c76a]/14 bg-[#1b0f0a]/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5 md:px-12">
          {/* Zone 1: Single-line glitter wordmark */}
          <a
            href="#hero"
            data-cursor="View"
            className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c76a] rounded"
          >
            <GlitterBrand size="nav" showStars />
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#f6e7d0]/82 md:flex"
          >
            {[
              { label: 'Menu', href: '#menu' },
              { label: 'Signature', href: '#signature' },
              { label: 'Story', href: '#story' },
              { label: 'Gallery', href: '#gallery' },
              { label: 'Visit', href: '#visit' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-cursor="View"
                onClick={() => cafeAudio.playClickChime()}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#f5c76a] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#f5c76a] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action button */}
          <div className="shrink-0">
            <button
              type="button"
              data-cursor="Order"
              onClick={() => {
                cafeAudio.playClickChime();
                setDrawerOpen(true);
              }}
              className="tabular-nums rounded-full border border-[#f5c76a]/55 bg-[#25150e] px-5 py-2 text-xs font-semibold tracking-wide text-[#f5c76a] transition-colors duration-200 hover:bg-[#f5c76a] hover:text-[#1b0f0a] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c76a]"
            >
              {totalCount > 0 ? `Order (${totalCount})` : 'Order Now'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <HeroSection
          onOrderNow={() => {
            setDrawerOpen(true);
          }}
        />

        <RevealSection>
          <MenuSection onAddToCart={addItemToCart} />
        </RevealSection>

        <RevealSection>
          <SignatureSpotlight
            onAddSignature={() =>
              addItemToCart({
                id: SIGNATURE_SPOTLIGHT.id,
                name: SIGNATURE_SPOTLIGHT.name,
                price: SIGNATURE_SPOTLIGHT.price,
                category: SIGNATURE_SPOTLIGHT.category,
              })
            }
          />
        </RevealSection>

        <RevealSection>
          <StorySection />
        </RevealSection>

        <RevealSection>
          <GalleryStrip />
        </RevealSection>

        <RevealSection>
          <ReviewsSlider />
        </RevealSection>

        <RevealSection>
          <VisitFooterSection />
        </RevealSection>
      </main>

      {/* Floating Soft Cafe Jazz Audio Toggle (Off by default) */}
      <button
        type="button"
        aria-label={audioPlaying ? 'Mute ambient cafe jazz' : 'Play soft ambient cafe jazz'}
        aria-pressed={audioPlaying}
        data-cursor="Listen"
        onClick={handleToggleAudio}
        title={audioPlaying ? 'Pause Soft Cafe Jazz' : 'Play Soft Cafe Jazz'}
        className={`fixed bottom-5 right-5 z-[75] flex h-11 items-center gap-2 rounded-full border px-4 text-xs font-medium shadow-xl backdrop-blur-md transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c76a] ${
          audioPlaying
            ? 'border-[#f5c76a] bg-[#2a170f]/95 text-[#f5c76a] shadow-[0_0_24px_rgba(245,199,106,0.3)]'
            : 'border-[#f5c76a]/30 bg-[#1b0f0a]/90 text-[#f6e7d0]/80 hover:border-[#f5c76a]/65 hover:text-[#f5c76a]'
        }`}
      >
        {audioPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        <span className="hidden sm:inline whitespace-nowrap">
          {audioPlaying ? 'Jazz On' : 'Cafe Jazz'}
        </span>
      </button>

      {/* Slide-over Salon Order Drawer */}
      <OrderDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={cart}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onQuickAddSignature={() =>
          addItemToCart({
            id: SIGNATURE_SPOTLIGHT.id,
            name: SIGNATURE_SPOTLIGHT.name,
            price: SIGNATURE_SPOTLIGHT.price,
            category: SIGNATURE_SPOTLIGHT.category,
          })
        }
        onClearCart={() => setCart([])}
      />
    </div>
  );
}
