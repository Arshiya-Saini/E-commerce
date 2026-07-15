export const fallbackProducts = [
  {
    _id: 'fallback-1',
    name: 'AeroFlex Knit Runner',
    slug: 'aeroflex-knit-runner',
    brand: 'Nike Atelier',
    price: 7499,
    compareAtPrice: 9999,
    ratingAverage: 4.9,
    description: 'Lightweight premium cushioning for city runs and everyday comfort.',
    images: [{ url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85', alt: 'orange knit running shoe' }],
    category: { _id: 'fashion', name: 'Fashion', slug: 'fashion' },
    discount: 25,
    stock: 45,
    tags: ['featured', 'trending']
  },
  {
    _id: 'fallback-2',
    name: 'Nova X1 Noise-Canceling Headphones',
    slug: 'nova-x1-noise-canceling-headphones',
    brand: 'Sony Meridian',
    price: 18999,
    compareAtPrice: 24999,
    ratingAverage: 4.8,
    description: 'Studio-grade sound with adaptive noise cancelling and all-day battery life.',
    images: [{ url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=85', alt: 'black premium headphones' }],
    category: { _id: 'electronics', name: 'Electronics', slug: 'electronics' },
    discount: 24,
    stock: 28,
    tags: ['featured', 'best-seller']
  },
  {
    _id: 'fallback-3',
    name: 'LunaEdge Smartwatch Pro',
    slug: 'lunaedge-smartwatch-pro',
    brand: 'Apple Circuit',
    price: 32999,
    compareAtPrice: 38999,
    ratingAverage: 4.7,
    description: 'Elevated wellness tracking and a luxe display for modern routines.',
    images: [{ url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85', alt: 'smartwatch on yellow background' }],
    category: { _id: 'electronics', name: 'Electronics', slug: 'electronics' },
    discount: 15,
    stock: 19,
    tags: ['new-arrival']
  },
  {
    _id: 'fallback-4',
    name: 'Atelier Linen Blazer',
    slug: 'atelier-linen-blazer',
    brand: 'Maison Vale',
    price: 12999,
    compareAtPrice: 16999,
    ratingAverage: 4.6,
    description: 'Structured tailoring with a soft linen finish for elevated workwear.',
    images: [{ url: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85', alt: 'linen blazer on mannequin' }],
    category: { _id: 'fashion', name: 'Fashion', slug: 'fashion' },
    discount: 23,
    stock: 14,
    tags: ['trending']
  },
  {
    _id: 'fallback-5',
    name: 'Halo Pendant Lamp',
    slug: 'halo-pendant-lamp',
    brand: 'Lumen House',
    price: 8999,
    compareAtPrice: 11999,
    ratingAverage: 4.8,
    description: 'A sculptural lighting piece designed for warmer evenings at home.',
    images: [{ url: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=85', alt: 'warm pendant light' }],
    category: { _id: 'home-luxe', name: 'Home Luxe', slug: 'home-luxe' },
    discount: 25,
    stock: 9,
    tags: ['featured']
  },
  {
    _id: 'fallback-6',
    name: 'Nike AirVerse Street Runner',
    slug: 'nike-airverse-street-runner',
    brand: 'Nike Atelier',
    price: 8299,
    compareAtPrice: 10999,
    ratingAverage: 4.6,
    description: 'Lightweight street sneaker with responsive cushioning and style for daily wear.',
    images: [{ url: 'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=85', alt: 'Nike street runner sneaker' }],
    category: { _id: 'fashion', name: 'Fashion', slug: 'fashion' },
    discount: 24,
    stock: 22,
    tags: ['nike', 'sneakers', 'running']
  },
  {
    _id: 'fallback-7',
    name: 'Nike Circuit Training Sneaker',
    slug: 'nike-circuit-training-sneaker',
    brand: 'Nike Atelier',
    price: 6799,
    compareAtPrice: 8999,
    ratingAverage: 4.4,
    description: 'Durable training sneaker built for gym sessions and everyday comfort.',
    images: [{ url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=85', alt: 'white nike training sneaker' }],
    category: { _id: 'fashion', name: 'Fashion', slug: 'fashion' },
    discount: 24,
    stock: 34,
    tags: ['nike', 'training', 'sneakers']
  },
  {
    _id: 'fallback-8',
    name: 'Nike Club Street Runner',
    slug: 'nike-club-street-runner',
    brand: 'Nike Atelier',
    price: 7199,
    compareAtPrice: 9499,
    ratingAverage: 4.5,
    description: 'Polished street-ready sneaker with bold graphics and cushioned support.',
    images: [{ url: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1200&q=85', alt: 'black nike street sneaker' }],
    category: { _id: 'fashion', name: 'Fashion', slug: 'fashion' },
    discount: 24,
    stock: 18,
    tags: ['nike', 'street', 'sneakers']
  },
  {
    _id: 'fallback-9',
    name: 'Ember Ceramic Diffuser',
    slug: 'ember-ceramic-diffuser',
    brand: 'Nest Atelier',
    price: 4999,
    compareAtPrice: 6999,
    ratingAverage: 4.7,
    description: 'A ceramic diffuser that fills rooms with subtle warmth and fragrant mist.',
    images: [{ url: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=85', alt: 'ceramic essential oil diffuser' }],
    category: { _id: 'home-luxe', name: 'Home Luxe', slug: 'home-luxe' },
    discount: 29,
    stock: 16,
    tags: ['home', 'wellness', 'new-arrival']
  },
  {
    _id: 'fallback-10',
    name: 'GlowSkin Radiant Serum',
    slug: 'glowskin-radiant-serum',
    brand: 'Dior Botanics',
    price: 4599,
    compareAtPrice: 5999,
    ratingAverage: 4.6,
    description: 'A lightweight serum for brighter, smoother skin with a natural glow.',
    images: [{ url: 'https://images.unsplash.com/photo-1588289839776-636f0609c048?auto=format&fit=crop&w=1200&q=85', alt: 'beauty serum bottle' }],
    category: { _id: 'beauty', name: 'Beauty', slug: 'beauty' },
    discount: 23,
    stock: 26,
    tags: ['skincare', 'beauty', 'new-arrival']
  },
  {
    _id: 'fallback-11',
    name: 'Bloom Compact Makeup Palette',
    slug: 'bloom-compact-makeup-palette',
    brand: 'Myntra Luxe',
    price: 2799,
    compareAtPrice: 3499,
    ratingAverage: 4.5,
    description: 'A curated palette of everyday shades for face, eyes, and cheeks.',
    images: [{ url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=85', alt: 'makeup palette open' }],
    category: { _id: 'beauty', name: 'Beauty', slug: 'beauty' },
    discount: 20,
    stock: 31,
    tags: ['beauty', 'makeup', 'featured']
  },
  {
    _id: 'fallback-12',
    name: 'TerraGrip Hiking Backpack',
    slug: 'terragrip-hiking-backpack',
    brand: 'Patagonia Way',
    price: 10999,
    compareAtPrice: 13999,
    ratingAverage: 4.8,
    description: 'A rugged, weather-resistant pack for weekend hikes and adventure travel.',
    images: [{ url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85', alt: 'outdoor hiking backpack' }],
    category: { _id: 'travel', name: 'Travel', slug: 'travel' },
    discount: 21,
    stock: 20,
    tags: ['travel', 'adventure', 'best-seller']
  },
  {
    _id: 'fallback-13',
    name: 'Drift Luxe Duffel Bag',
    slug: 'drift-luxe-duffel-bag',
    brand: 'Rimowa Scout',
    price: 15999,
    compareAtPrice: 19999,
    ratingAverage: 4.7,
    description: 'A premium duffel with organized compartments and luxe travel hardware.',
    images: [{ url: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1200&q=85', alt: 'luxury travel duffel bag' }],
    category: { _id: 'travel', name: 'Travel', slug: 'travel' },
    discount: 20,
    stock: 13,
    tags: ['travel', 'luggage', 'new-arrival']
  },
  {
    _id: 'fallback-14',
    name: 'Stride Performance Shorts',
    slug: 'stride-performance-shorts',
    brand: 'Adidas Studio',
    price: 3999,
    compareAtPrice: 5499,
    ratingAverage: 4.6,
    description: 'Breathable training shorts with stretch and quick-dry comfort.',
    images: [{ url: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=85', alt: 'athletic shorts on model' }],
    category: { _id: 'active', name: 'Active', slug: 'active' },
    discount: 27,
    stock: 28,
    tags: ['active', 'training', 'performance']
  },
  {
    _id: 'fallback-15',
    name: 'ZenCharge Wireless Charger',
    slug: 'zencharge-wireless-charger',
    brand: 'Herman Home',
    price: 3299,
    compareAtPrice: 4299,
    ratingAverage: 4.5,
    description: 'A sleek fast wireless charger with night-light and cooling pad.',
    images: [{ url: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1200&q=85', alt: 'wireless charging pad' }],
    category: { _id: 'electronics', name: 'Electronics', slug: 'electronics' },
    discount: 23,
    stock: 34,
    tags: ['electronics', 'charger', 'home']
  },
  {
    _id: 'fallback-16',
    name: 'Aura Scented Candle Set',
    slug: 'aura-scented-candle-set',
    brand: 'Nest Atelier',
    price: 2599,
    compareAtPrice: 3499,
    ratingAverage: 4.6,
    description: 'A set of designer candles with warm cedar, amber, and lavender notes.',
    images: [{ url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85', alt: 'scented candle set' }],
    category: { _id: 'home-luxe', name: 'Home Luxe', slug: 'home-luxe' },
    discount: 26,
    stock: 22,
    tags: ['home', 'wellness', 'gift']
  }
];

export const fallbackCategories = [
  {
    _id: 'fashion',
    name: 'Fashion',
    slug: 'fashion',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85',
    description: 'Designer-ready clothing, sneakers, and everyday essentials.'
  },
  {
    _id: 'electronics',
    name: 'Electronics',
    slug: 'electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=85',
    description: 'Smart devices, audio gear, wearables, and productivity tech.'
  },
  {
    _id: 'home-luxe',
    name: 'Home Luxe',
    slug: 'home-luxe',
    image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=85',
    description: 'Modern home accents and comfort upgrades.'
  },
  {
    _id: 'beauty',
    name: 'Beauty',
    slug: 'beauty',
    image: 'https://images.unsplash.com/photo-1588289839776-636f0609c048?auto=format&fit=crop&w=1200&q=85',
    description: 'Skin, scent, and grooming essentials for a polished routine.'
  },
  {
    _id: 'active',
    name: 'Active',
    slug: 'active',
    image: 'https://images.unsplash.com/photo-1526401485004-4f54c3b50eb8?auto=format&fit=crop&w=1200&q=85',
    description: 'Performance and recovery gear for training, travel, and wellness.'
  },
  {
    _id: 'travel',
    name: 'Travel',
    slug: 'travel',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
    description: 'Premium carry, organizers, and intelligent travel essentials.'
  }
];

export const fallbackCollections = {
  featured: fallbackProducts
    .filter((product) => product.tags?.includes('featured') || product.ratingAverage >= 4.7)
    .slice(0, 4),
  trending: fallbackProducts
    .filter((product) => product.tags?.includes('trending') || product.discount >= 22)
    .slice(0, 4),
  bestSellers: fallbackProducts
    .slice()
    .sort((a, b) => b.ratingAverage - a.ratingAverage)
    .slice(0, 4),
  newArrivals: fallbackProducts
    .filter((product) => product.tags?.includes('new-arrival'))
    .slice(-4),
  flashSale: fallbackProducts
    .slice()
    .sort((a, b) => b.discount - a.discount)
    .slice(0, 3)
};
