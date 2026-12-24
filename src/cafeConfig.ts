/* ============================================================================
   CAFFE BLIESS — SITE CONFIGURATION
   Edit this file to customize photos, menu prices, address, hours, and contacts.
   ============================================================================ */

export type MenuCategory = 'Hot' | 'Iced' | 'Desserts';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number; // Update item prices here (USD)
  notes: string; // Unboxed editorial tasting notes
  /**
   * REPLACE IMAGE PATH HERE:
   * Drop your custom photo in `/public/images/...` and set e.g. "/images/my-drink.jpg".
   * Leave empty ("") on secondary cards to show the bespoke tasting-plate artwork.
   */
  imagePath: string;
  imageAlt: string;
  accentGradient: string;
}

export interface GalleryCard {
  id: string;
  index: string;
  title: string;
  caption: string;
  detail: string;
  /**
   * REPLACE IMAGE PATH HERE:
   * Optional custom photo path (e.g. "/images/gallery-1.jpg") to override the
   * architectural CSS texture frame.
   */
  imagePath: string;
  paletteClass: string;
}

export interface GuestReview {
  id: string;
  quote: string;
  author: string;
  role: string;
  orderedItem: string;
}

/* ============================================================================
   1. PRIMARY PHOTOGRAPHY PATHS (Replace with your own photography if desired)
   ============================================================================ */
export const CAFE_IMAGES = {
  // Hero steaming cappuccino photo
  heroCup: '/src/assets/images/hero_steaming_cappuccino_1796906247988.jpg',
  // Signature spotlight iced salted caramel latte photo
  signatureDrink: '/src/assets/images/signature_iced_caramel_latte_1796906250713.jpg',
  // Cozy luxury cafe interior photo in Our Story section
  storyInterior: '/src/assets/images/story_cozy_luxury_cafe_1796906249929.jpg',
};

/* ============================================================================
   2. SIGNATURE DRINK SPOTLIGHT (Price, name, and tasting notes)
   ============================================================================ */
export const SIGNATURE_SPOTLIGHT = {
  id: 'sig-caramel-gold',
  name: '24K Salted Caramel Gold Latte',
  category: 'Signature Pour' as const,
  price: 8.5, // <-- Replace signature price here
  tagline: 'Double ristretto poured over hand-burnt sea-salt caramel and cold sweet cream.',
  tastingNotes: 'Burnt Caramel · Madagascar Vanilla · Single-Origin Espresso',
  imagePath: CAFE_IMAGES.signatureDrink,
  imageAlt: 'Tall crystal glass of 24K Salted Caramel Gold Latte with golden caramel drips',
};

/* ============================================================================
   3. MENU ITEMS & PRICES (Hot, Iced, Desserts)
   ============================================================================ */
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'hot-velvet-ristretto',
    name: 'Velvet Tiger Ristretto',
    category: 'Hot',
    description:
      'Double-pulled Ethiopian Yirgacheffe shot crowned with thick hazelnut tiger crema.',
    price: 5.5, // <-- Replace price here
    notes: 'Dark Cacao · Roasted Hazelnut · Molasses',
    imagePath: '/src/assets/images/menu_espresso_crema_beans_1796906249779.jpg',
    imageAlt: 'Double ristretto espresso shot with rich tiger crema and roasted coffee beans',
    accentGradient: 'from-[#3b1e12] via-[#24120b] to-[#1b0f0a]',
  },
  {
    id: 'hot-saffron-flat-white',
    name: 'Saffron Honey Oat Flat White',
    category: 'Hot',
    description:
      'Silky 62°C microfoam infused with wildflower blossom honey and Kashmiri saffron.',
    price: 6.75, // <-- Replace price here
    notes: 'Warm Saffron · Blossom Honey · Toasted Oat',
    imagePath: '', // <-- REPLACE IMAGE PATH HERE (e.g. "/images/saffron-flat-white.jpg")
    imageAlt: 'Saffron Honey Oat Flat White steaming in matte ceramic cup',
    accentGradient: 'from-[#4a2b14] via-[#2c180e] to-[#1b0f0a]',
  },
  {
    id: 'iced-rose-cold-brew',
    name: 'Iced Damask Rose Cold Brew',
    category: 'Iced',
    description:
      '18-hour Kyoto slow-drip cold brew layered with rosewater cream and crushed pistachio.',
    price: 7.25, // <-- Replace price here
    notes: 'Damask Rose · Sweet Cream · Cacao Nib',
    imagePath: '', // <-- REPLACE IMAGE PATH HERE (e.g. "/images/rose-cold-brew.jpg")
    imageAlt: 'Iced Damask Rose Cold Brew layered with blush cream foam',
    accentGradient: 'from-[#3d1c22] via-[#261214] to-[#1b0f0a]',
  },
  {
    id: 'iced-blood-orange-tonic',
    name: 'Espresso & Blood Orange Tonic',
    category: 'Iced',
    description:
      'Chilled single-origin espresso floated over sparkling botanical tonic and candied citrus.',
    price: 7.0, // <-- Replace price here
    notes: 'Blood Orange · Bergamot · Crisp Espresso',
    imagePath: '', // <-- REPLACE IMAGE PATH HERE (e.g. "/images/espresso-tonic.jpg")
    imageAlt: 'Chilled Espresso Blood Orange Tonic over crystal ice',
    accentGradient: 'from-[#462413] via-[#26140c] to-[#1b0f0a]',
  },
  {
    id: 'dessert-almond-croissant',
    name: 'Almond & Cocoa Butter Croissant',
    category: 'Desserts',
    description:
      '27-layer cultured Normandy butter pastry drizzled with dark chocolate and toasted almonds.',
    price: 6.25, // <-- Replace price here
    notes: 'Cultured Butter · Roasted Almond · 70% Dark',
    imagePath: '/src/assets/images/menu_french_butter_croissant_1796906249893.jpg',
    imageAlt: 'Flaky French butter croissant drizzled with dark chocolate and sliced almonds',
    accentGradient: 'from-[#422813] via-[#26170c] to-[#1b0f0a]',
  },
  {
    id: 'dessert-ganache-torte',
    name: 'Belgian Ganache Torte & Cookie',
    category: 'Desserts',
    description:
      'Five-layer dark Belgian fudge slice with gold leaf paired with a sea-salt chunk cookie.',
    price: 9.5, // <-- Replace price here
    notes: '72% Couverture · Maldon Salt · Brown Butter',
    imagePath: '/src/assets/images/menu_chocolate_cake_cookie_1796906250875.jpg',
    imageAlt: 'Rich dark Belgian chocolate ganache cake with edible gold leaf beside a sea-salt cookie',
    accentGradient: 'from-[#321811] via-[#21100b] to-[#1b0f0a]',
  },
];

/* ============================================================================
   4. STORY STATS & HORIZONTAL GALLERY JOURNAL
   ============================================================================ */
export const STORY_STATS = [
  { value: '100%', label: 'Single-Origin Roasted Beans' },
  { value: '24', label: 'Artisanal Drinks & Pastries' },
  { value: '18,400+', label: 'Happy Salon Guests' },
];

export const GALLERY_CARDS: GalleryCard[] = [
  {
    id: 'gal-1',
    index: '01',
    title: 'Small-Batch Drum Roast',
    caption: '204°C Precision Profile',
    detail: 'Roasted every Tuesday and Friday in cast-iron drums for caramelized sweetness.',
    imagePath: '', // <-- REPLACE IMAGE PATH HERE
    paletteClass: 'from-[#3a2013] via-[#24130b] to-[#170c07]',
  },
  {
    id: 'gal-2',
    index: '02',
    title: '62°C Silk Microfoam',
    caption: 'Velvet Texture Craft',
    detail: 'Steamed to exact glossy micro-bubbles for free-pour rosettas that hold to the final sip.',
    imagePath: '', // <-- REPLACE IMAGE PATH HERE
    paletteClass: 'from-[#442817] via-[#27150c] to-[#170c07]',
  },
  {
    id: 'gal-3',
    index: '03',
    title: '72-Hour Cold Proof',
    caption: 'French Laminations',
    detail: 'Cultured European butter folded twenty-seven times for an audibly crisp honeycombed crumb.',
    imagePath: '', // <-- REPLACE IMAGE PATH HERE
    paletteClass: 'from-[#3d2514] via-[#25150d] to-[#170c07]',
  },
  {
    id: 'gal-4',
    index: '04',
    title: 'Salted Gold Caramel',
    caption: 'Copper Kettle Reduction',
    detail: 'Slow-cooked amber sugar finished with Madagascar vanilla bean and flaky sea salt.',
    imagePath: '', // <-- REPLACE IMAGE PATH HERE
    paletteClass: 'from-[#4c2e16] via-[#29170d] to-[#170c07]',
  },
  {
    id: 'gal-5',
    index: '05',
    title: 'Single-Estate Cacao',
    caption: '72% Belgian Couverture',
    detail: 'Tempered daily into mirror-gloss ganache drizzles and warm molten cookies.',
    imagePath: '', // <-- REPLACE IMAGE PATH HERE
    paletteClass: 'from-[#361b17] via-[#22100d] to-[#170c07]',
  },
  {
    id: 'gal-6',
    index: '06',
    title: 'Candlelit Velvet Salon',
    caption: 'Evening Acoustic Lounge',
    detail: 'Warm brass light, vinyl jazz resonance, and unhurried conversation after dusk.',
    imagePath: '', // <-- REPLACE IMAGE PATH HERE
    paletteClass: 'from-[#391e1a] via-[#23120f] to-[#170c07]',
  },
];

/* ============================================================================
   5. GUEST REVIEWS
   ============================================================================ */
export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    quote:
      'The 24K Salted Caramel Gold Latte is pure velvet. Paired with a warm almond croissant at the brass counter, it feels like stepping into a Parisian evening.',
    author: 'Elena Vance',
    role: 'Architectural Editor · Mayfair',
    orderedItem: '24K Salted Caramel Gold Latte',
  },
  {
    id: 'rev-2',
    quote:
      'Most luxury cafes focus only on decor, but Caffe Bliess pulls the cleanest, sweetest double ristretto in the city. The Belgian ganache torte melts like silk.',
    author: 'Julian Mercer',
    role: 'Pastry Chef & Culinary Consultant',
    orderedItem: 'Velvet Tiger Ristretto & Ganache Torte',
  },
  {
    id: 'rev-3',
    quote:
      'Quiet candlelight, vinyl jazz humming in the background, and rose-infused cold brew served in crystal. My favorite sanctuary for late afternoon reading.',
    author: 'Amara Laurent',
    role: 'Fine Art Curator',
    orderedItem: 'Iced Damask Rose Cold Brew',
  },
];

/* ============================================================================
   6. ADDRESS, HOURS & CONTACT DETAILS (Replace with your real shop details)
   ============================================================================ */
export const VISIT_DETAILS = {
  brandName: 'Caffe Bliess',
  tagline: 'Coffee. Cakes. Bliss.',
  // <-- Replace street address here
  addressLine1: '428 Velvet Arcade, Amberwell Quarter',
  addressLine2: 'London W1K 4BL, United Kingdom',
  // <-- Replace opening hours here
  hours: [
    { days: 'Monday – Friday', time: '7:30 AM – 9:30 PM' },
    { days: 'Saturday', time: '8:30 AM – 10:30 PM' },
    { days: 'Sunday', time: '9:00 AM – 8:00 PM' },
  ],
  // <-- Replace phone, WhatsApp, and social links here
  phoneDisplay: '+44 20 7946 0821',
  whatsappUrl: 'https://wa.me/442079460821?text=Hello%20Caffe%20Bliess%2C%20I%20would%20like%20to%20place%20an%20order.',
  instagramUrl: 'https://instagram.com/caffebliess',
  instagramHandle: '@caffebliess',
  email: 'salon@caffebliess.com',
  directionsUrl: 'https://maps.google.com/?q=428+Velvet+Arcade+London',
};
