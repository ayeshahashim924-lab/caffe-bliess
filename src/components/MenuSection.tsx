import React, { useState } from 'react';
import { Coffee, Plus } from 'lucide-react';
import { MENU_ITEMS, MenuCategory, MenuItem } from '../cafeConfig';
import { cafeAudio } from '../utils/ambientAudio';

interface MenuSectionProps {
  onAddToCart: (item: { id: string; name: string; price: number; category: string }) => void;
}

const CATEGORIES: Array<'All' | MenuCategory> = ['All', 'Hot', 'Iced', 'Desserts'];

const MenuCard: React.FC<{
  item: MenuItem;
  index: number;
  onAdd: (item: MenuItem) => void;
}> = ({ item, index, onAdd }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, shineX: 50, shineY: 50, hovering: false });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * 9;
    const ry = (x - 0.5) * 9;
    setTilt({ rx, ry, shineX: x * 100, shineY: y * 100, hovering: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, shineX: 50, shineY: 50, hovering: false });
  };

  const showRealPhoto = Boolean(item.imagePath) && !imgError;

  return (
    <article
      data-cursor="View"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.hovering
          ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        transitionDelay: `${index * 40}ms`,
      }}
      className="group relative flex flex-col overflow-hidden rounded-[1.25rem] border border-[#f5c76a]/20 bg-[#25150e] p-4 shadow-[0_16px_40px_rgba(0,0,0,0.42)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#f5c76a]/55 hover:shadow-[0_22px_54px_rgba(245,199,106,0.14)]"
    >
      {/* Dynamic cursor-reactive specular shine streak */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle 220px at ${tilt.shineX}% ${tilt.shineY}%, rgba(245,199,106,0.14), transparent 70%)`,
          opacity: tilt.hovering ? 1 : 0,
        }}
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
      />

      {/* Image or Bespoke Editorial Tasting Plate */}
      <div className="luxury-photo-frame aspect-[4/3] w-full bg-[#1b0f0a]">
        {showRealPhoto ? (
          <img
            src={item.imagePath}
            alt={item.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
          />
        ) : (
          /* Styled bespoke gradient & tasting-plate frame when slot awaits custom user photo */
          <div
            className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br ${item.accentGradient} p-6 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
          >
            {/* Fine concentric golden espresso-ring accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#f5c76a]/18"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-4 h-32 w-32 rounded-full border border-[#ffb8c6]/15"
            />

            <div className="relative z-10 flex items-center justify-between text-xs tracking-widest text-[#f5c76a]/80 uppercase">
              <span>{item.category} Selection</span>
              <Coffee className="h-4 w-4 text-[#d99a5b]" aria-hidden="true" />
            </div>

            <div className="relative z-10">
              <p className="font-serif-display text-xl italic leading-snug text-[#f6e7d0]">
                {item.name}
              </p>
              <div className="mt-2.5 h-px w-12 bg-[#f5c76a]/45" />
              <p className="mt-2.5 text-xs tracking-wide text-[#f6e7d0]/70">{item.notes}</p>
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="relative z-20 flex flex-1 flex-col justify-between px-1 pt-5 pb-1">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif-display text-xl font-semibold text-[#f6e7d0]">
              {item.name}
            </h3>
            <span className="tabular-nums text-base font-semibold text-[#f5c76a] shrink-0">
              ${item.price.toFixed(2)}
            </span>
          </div>

          <p className="mt-2 text-xs font-medium tracking-wide text-[#d99a5b]">
            {item.category} · {item.notes}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[#f6e7d0]/78">{item.description}</p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#f5c76a]/12 pt-4">
          <span className="text-xs text-[#f6e7d0]/55">Prepared to order</span>
          <button
            type="button"
            data-cursor="Order"
            onClick={() => {
              cafeAudio.playClickChime();
              onAdd(item);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#f5c76a]/40 bg-[#1b0f0a] px-4 py-2 text-xs font-medium text-[#f5c76a] transition-colors duration-200 hover:border-[#f5c76a] hover:bg-[#f5c76a] hover:text-[#1b0f0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c76a] whitespace-nowrap shrink-0"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add to Order</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export const MenuSection: React.FC<MenuSectionProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<'All' | MenuCategory>('All');

  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:px-12">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.22em] text-[#d99a5b] uppercase">
            Curated Selection
          </p>
          <h2 className="mt-2 font-serif-display text-3xl font-semibold text-[#f6e7d0] sm:text-4xl">
            From the Espresso Bar &amp; Patisserie
          </h2>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter menu by category"
          className="inline-flex w-fit items-center gap-1 rounded-full border border-[#f5c76a]/20 bg-[#25150e] p-1"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                data-cursor="View"
                onClick={() => {
                  cafeAudio.playClickChime();
                  setActiveCategory(cat);
                }}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c76a] ${
                  active
                    ? 'bg-gradient-to-r from-[#f5c76a] to-[#d99a5b] text-[#1b0f0a] shadow-sm'
                    : 'text-[#f6e7d0]/75 hover:text-[#f6e7d0]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="my-8 h-px w-full bg-gradient-to-r from-[#f5c76a]/30 via-[#d99a5b]/15 to-transparent" />

      {/* Uniform 3-Column Desktop Grid */}
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, idx) => (
          <MenuCard
            key={item.id}
            item={item}
            index={idx}
            onAdd={(picked) =>
              onAddToCart({
                id: picked.id,
                name: picked.name,
                price: picked.price,
                category: picked.category,
              })
            }
          />
        ))}
      </div>
    </section>
  );
};
