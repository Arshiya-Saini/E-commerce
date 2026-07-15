import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import AIChatHistory from '../models/AIChatHistory.js';
import Cart from '../models/Cart.js';
import Category from '../models/Category.js';
import Coupon from '../models/Coupon.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Review from '../models/Review.js';
import User from '../models/User.js';
import Wishlist from '../models/Wishlist.js';

const image = (id, alt) => ({
  url: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`,
  alt
});

const categories = [
  {
    name: 'Fashion',
    description: 'Designer-ready clothing, sneakers, and everyday essentials.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85',
    icon: 'Sparkles',
    isFeatured: true,
    sortOrder: 1
  },
  {
    name: 'Electronics',
    description: 'Smart devices, audio gear, wearables, and productivity tech.',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=85',
    icon: 'Cpu',
    isFeatured: true,
    sortOrder: 2
  },
  {
    name: 'Home Luxe',
    description: 'Modern home accents and comfort upgrades.',
    image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=85',
    icon: 'Armchair',
    isFeatured: true,
    sortOrder: 3
  },
  {
    name: 'Beauty',
    description: 'Skin, scent, and grooming products with clean formulas.',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=85',
    icon: 'Gem',
    isFeatured: true,
    sortOrder: 4
  },
  {
    name: 'Active',
    description: 'Performance gear for training, travel, and recovery.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=85',
    icon: 'Dumbbell',
    isFeatured: true,
    sortOrder: 5
  },
  {
    name: 'Travel',
    description: 'Premium carry, organizers, and intelligent travel gear.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
    icon: 'Plane',
    isFeatured: true,
    sortOrder: 6
  }
];

const buildProducts = (categoryMap) => [
  {
    name: 'AeroFlex Knit Runner',
    brand: 'Nike Atelier',
    category: categoryMap.Fashion,
    description:
      'A featherweight knit sneaker with responsive cushioning, a sculpted heel, and breathable all-day comfort for city movement.',
    shortDescription: 'Premium knit runners for everyday speed.',
    images: [
      image('photo-1542291026-7eec264c27ff', 'orange knit running shoe'),
      image('photo-1460353581641-37baddab0fa2', 'white running sneaker')
    ],
    price: 7499,
    compareAtPrice: 9999,
    cost: 4200,
    stock: 45,
    sku: 'VEL-SNK-001',
    colors: ['Solar Orange', 'Cloud White', 'Midnight Black'],
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
    specifications: {
      Upper: 'Engineered knit',
      Cushioning: 'Dual-density foam',
      Weight: '245g'
    },
    tags: ['sneakers', 'running', 'fashion', 'comfort'],
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
    flashSale: { isActive: true, endsAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) },
    aiSignals: {
      style: ['sport luxe', 'streetwear'],
      occasion: ['daily commute', 'travel'],
      customerIntent: ['comfortable sneakers', 'premium running shoes']
    }
  },
  {
    name: 'Nova X1 Noise-Canceling Headphones',
    brand: 'Sony Meridian',
    category: categoryMap.Electronics,
    description:
      'Immersive over-ear headphones with adaptive noise cancellation, spatial audio tuning, and 38-hour battery life.',
    shortDescription: 'Studio calm in a travel-ready headset.',
    images: [
      image('photo-1505740420928-5e560c06d30e', 'black premium headphones'),
      image('photo-1484704849700-f032a568e944', 'headphones close up')
    ],
    price: 18999,
    compareAtPrice: 24999,
    cost: 12000,
    stock: 28,
    sku: 'VEL-AUD-002',
    colors: ['Graphite', 'Champagne', 'Navy'],
    specifications: {
      Battery: '38 hours',
      Charging: 'USB-C fast charge',
      Audio: 'Adaptive ANC with spatial profile'
    },
    tags: ['headphones', 'audio', 'travel', 'electronics'],
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
    aiSignals: {
      style: ['minimal', 'premium tech'],
      occasion: ['work', 'flights', 'focus'],
      customerIntent: ['noise cancelling', 'premium headphones']
    }
  },
  {
    name: 'LunaEdge Smartwatch Pro',
    brand: 'Apple Circuit',
    category: categoryMap.Electronics,
    description:
      'A refined smartwatch with health tracking, sapphire-inspired glass, GPS workout mapping, and a vivid always-on display.',
    shortDescription: 'Health, style, and productivity on the wrist.',
    images: [
      image('photo-1523275335684-37898b6baf30', 'smartwatch on yellow background'),
      image('photo-1434493789847-2f02dc6ca35d', 'watch on wrist')
    ],
    price: 32999,
    compareAtPrice: 38999,
    cost: 22500,
    stock: 19,
    sku: 'VEL-WCH-003',
    colors: ['Titanium', 'Starlight', 'Ink'],
    sizes: ['41mm', '45mm'],
    specifications: {
      Display: 'Always-on AMOLED',
      Sensors: 'Heart, sleep, oxygen, GPS',
      Battery: '2 days'
    },
    tags: ['smartwatch', 'fitness', 'electronics', 'apple'],
    isFeatured: true,
    isNewArrival: true,
    isTrending: true,
    aiSignals: {
      style: ['modern tech'],
      occasion: ['fitness', 'work'],
      customerIntent: ['fitness watch', 'premium smartwatch']
    }
  },
  {
    name: 'Maison Linen Overshirt',
    brand: 'Myntra Luxe',
    category: categoryMap.Fashion,
    description:
      'Relaxed linen overshirt with a structured collar, pearl buttons, and a breathable drape for elevated layering.',
    shortDescription: 'A crisp linen layer for warm-weather polish.',
    images: [
      image('photo-1520975954732-35dd22299614', 'linen shirt on model'),
      image('photo-1515886657613-9f3515b0c78f', 'fashion model streetwear')
    ],
    price: 4299,
    compareAtPrice: 5999,
    cost: 2100,
    stock: 52,
    sku: 'VEL-LIN-004',
    colors: ['Oat', 'Sage', 'Black'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    specifications: {
      Material: 'European linen blend',
      Fit: 'Relaxed',
      Care: 'Cold wash'
    },
    tags: ['linen', 'shirt', 'fashion', 'summer'],
    isFeatured: true,
    isNewArrival: true,
    aiSignals: {
      style: ['quiet luxury', 'minimal'],
      occasion: ['brunch', 'office casual'],
      customerIntent: ['linen shirt', 'summer outfit']
    }
  },
  {
    name: 'PulseForm Training Set',
    brand: 'Adidas Studio',
    category: categoryMap.Active,
    description:
      'Sweat-wicking performance tee and tapered joggers engineered for training, warmups, and athleisure styling.',
    shortDescription: 'A matching set that moves through gym and street.',
    images: [
      image('photo-1515886657613-9f3515b0c78f', 'athleisure outfit'),
      image('photo-1518611012118-696072aa579a', 'fitness training outfit')
    ],
    price: 6799,
    compareAtPrice: 8499,
    cost: 3900,
    stock: 33,
    sku: 'VEL-ACT-005',
    colors: ['Obsidian', 'Stone', 'Cobalt'],
    sizes: ['S', 'M', 'L', 'XL'],
    specifications: {
      Fabric: 'Recycled performance knit',
      Stretch: '4-way',
      Use: 'Training and travel'
    },
    tags: ['activewear', 'training', 'joggers', 'gym'],
    isTrending: true,
    isBestSeller: true,
    aiSignals: {
      style: ['athleisure', 'performance'],
      occasion: ['gym', 'travel'],
      customerIntent: ['workout clothes', 'activewear set']
    }
  },
  {
    name: 'Aura Glow Serum Duo',
    brand: 'Dior Botanics',
    category: categoryMap.Beauty,
    description:
      'A brightening vitamin C serum paired with a barrier-supporting night serum for visible glow and hydration.',
    shortDescription: 'Two-step glow ritual with clean actives.',
    images: [
      image('photo-1620916566398-39f1143ab7be', 'skincare serum bottle'),
      image('photo-1608248543803-ba4f8c70ae0b', 'beauty product set')
    ],
    price: 5899,
    compareAtPrice: 7499,
    cost: 3100,
    stock: 61,
    sku: 'VEL-BEA-006',
    specifications: {
      Formula: 'Vitamin C, niacinamide, peptides',
      SkinType: 'All skin types',
      Volume: '2 x 30ml'
    },
    tags: ['beauty', 'skincare', 'serum', 'glow'],
    isFeatured: true,
    isBestSeller: true,
    aiSignals: {
      style: ['clean beauty'],
      occasion: ['daily routine'],
      customerIntent: ['glow serum', 'skincare gift']
    }
  },
  {
    name: 'ArcCloud Modular Sofa Chair',
    brand: 'Herman Home',
    category: categoryMap['Home Luxe'],
    description:
      'A low-profile modular accent chair with cloud foam, stain-resistant upholstery, and sculptural living-room presence.',
    shortDescription: 'Statement comfort for modern interiors.',
    images: [
      image('photo-1506439773649-6e0eb8cfb237', 'modern accent chair'),
      image('photo-1555041469-a586c61ea9bc', 'living room furniture')
    ],
    price: 45999,
    compareAtPrice: 54999,
    cost: 31000,
    stock: 11,
    sku: 'VEL-HOM-007',
    colors: ['Ivory', 'Charcoal', 'Olive'],
    specifications: {
      Upholstery: 'Performance boucle',
      Frame: 'Kiln-dried wood',
      Warranty: '3 years'
    },
    tags: ['furniture', 'chair', 'home', 'luxury'],
    isFeatured: true,
    isNewArrival: true,
    aiSignals: {
      style: ['modern home', 'soft minimal'],
      occasion: ['living room'],
      customerIntent: ['accent chair', 'premium furniture']
    }
  },
  {
    name: 'Voyage One Carry-On',
    brand: 'Rimowa Scout',
    category: categoryMap.Travel,
    description:
      'A lightweight hard-shell carry-on with quiet spinner wheels, compression dividers, and a removable tech sleeve.',
    shortDescription: 'Cabin luggage built for fast, polished travel.',
    images: [
      image('photo-1565026057447-bc90a3dceb87', 'premium suitcase'),
      image('photo-1553531384-cc64ac80f931', 'travel luggage')
    ],
    price: 21999,
    compareAtPrice: 26999,
    cost: 15000,
    stock: 24,
    sku: 'VEL-TRV-008',
    colors: ['Graphite', 'Sandstone', 'Pacific'],
    specifications: {
      Capacity: '38L',
      Shell: 'German polycarbonate',
      Wheels: 'Silent 360 spinner'
    },
    tags: ['travel', 'luggage', 'carry on', 'suitcase'],
    isTrending: true,
    isBestSeller: true,
    flashSale: { isActive: true, endsAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000) },
    aiSignals: {
      style: ['business travel', 'minimal'],
      occasion: ['weekend trip', 'flight'],
      customerIntent: ['carry on', 'premium luggage']
    }
  },
  {
    name: 'Ember Brew Smart Mug',
    brand: 'Nest Atelier',
    category: categoryMap['Home Luxe'],
    description:
      'Temperature-controlled ceramic smart mug with app presets, wireless charging coaster, and all-morning warmth.',
    shortDescription: 'Your coffee, held at the perfect temperature.',
    images: [
      image('photo-1514228742587-6b1558fcca3d', 'coffee mug on table'),
      image('photo-1495474472287-4d71bcdd2085', 'coffee lifestyle')
    ],
    price: 8999,
    compareAtPrice: 10999,
    cost: 5600,
    stock: 38,
    sku: 'VEL-HOM-009',
    colors: ['Matte Black', 'Porcelain', 'Copper'],
    specifications: {
      Battery: '90 minutes',
      Capacity: '295ml',
      Control: 'Mobile app presets'
    },
    tags: ['home', 'coffee', 'smart mug', 'gift'],
    isNewArrival: true,
    isFeatured: true,
    aiSignals: {
      style: ['smart home', 'giftable'],
      occasion: ['office', 'home'],
      customerIntent: ['coffee gift', 'smart mug']
    }
  },
  {
    name: 'TerraTrail Daypack 24L',
    brand: 'Patagonia Way',
    category: categoryMap.Travel,
    description:
      'Weather-resistant backpack with a suspended laptop section, breathable back panel, and quick-access travel pockets.',
    shortDescription: 'A city-to-trail daypack with organized carry.',
    images: [
      image('photo-1553062407-98eeb64c6a62', 'black backpack'),
      image('photo-1509762774605-f07235a08f1f', 'travel backpack outdoors')
    ],
    price: 6999,
    compareAtPrice: 8499,
    cost: 4300,
    stock: 47,
    sku: 'VEL-TRV-010',
    colors: ['Forest', 'Black', 'Clay'],
    specifications: {
      Capacity: '24L',
      Laptop: 'Up to 16 inch',
      Fabric: 'Recycled ripstop'
    },
    tags: ['backpack', 'travel', 'laptop', 'outdoor'],
    isTrending: true,
    aiSignals: {
      style: ['outdoor urban'],
      occasion: ['commute', 'short hikes'],
      customerIntent: ['laptop backpack', 'travel bag']
    }
  }
];

const coupons = [
  {
    code: 'VELORA10',
    description: '10% off launch offer',
    type: 'percentage',
    value: 10,
    minimumCart: 1999,
    maxDiscount: 1500,
    validUntil: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000)
  },
  {
    code: 'LUXE500',
    description: 'Rs. 500 off premium orders',
    type: 'fixed',
    value: 500,
    minimumCart: 4999,
    validUntil: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000)
  }
];

const seed = async () => {
  await connectDB();

  await Promise.all([
    AIChatHistory.deleteMany(),
    Cart.deleteMany(),
    Category.deleteMany(),
    Coupon.deleteMany(),
    Order.deleteMany(),
    Product.deleteMany(),
    Review.deleteMany(),
    User.deleteMany(),
    Wishlist.deleteMany()
  ]);

  const createdCategories = await Category.create(categories);
  const categoryMap = createdCategories.reduce((acc, category) => {
    acc[category.name] = category._id;
    return acc;
  }, {});

  const users = await User.create([
    {
      name: 'Velora Admin',
      email: 'admin@velora.com',
      password: 'Admin@123',
      phone: '+91 90000 00001',
      role: 'admin',
      isEmailVerified: true
    },
    {
      name: 'Aarav Customer',
      email: 'customer@velora.com',
      password: 'Customer@123',
      phone: '+91 90000 00002',
      isEmailVerified: true,
      addresses: [
        {
          label: 'Home',
          fullName: 'Aarav Customer',
          phone: '+91 90000 00002',
          line1: '42 Skyline Avenue',
          city: 'Bengaluru',
          state: 'Karnataka',
          postalCode: '560001',
          country: 'India',
          isDefault: true
        }
      ]
    }
  ]);

  const products = await Product.create(buildProducts(categoryMap));

  await Promise.all(
    products.slice(0, 6).map((product, index) =>
      Review.create({
        user: users[1]._id,
        product: product._id,
        rating: [5, 5, 4, 5, 4, 5][index],
        title: ['Premium feel', 'Worth it', 'Beautiful finish', 'Daily favorite', 'Solid quality', 'Gift-worthy'][index],
        comment:
          'The finish, packaging, and overall buying experience feel polished. This is exactly the kind of product I would recommend to a friend.',
        status: 'approved'
      })
    )
  );

  for (const product of products) {
    const reviews = await Review.find({ product: product._id });
    if (reviews.length) {
      product.ratingAverage =
        Math.round((reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length) * 10) /
        10;
      product.ratingCount = reviews.length;
      await product.save();
    }
  }

  await Product.findByIdAndUpdate(products[0]._id, {
    'aiSignals.frequentlyBoughtTogether': [products[1]._id, products[4]._id, products[9]._id]
  });
  await Product.findByIdAndUpdate(products[1]._id, {
    'aiSignals.frequentlyBoughtTogether': [products[2]._id, products[7]._id, products[8]._id]
  });
  await Coupon.insertMany(coupons);

  console.log('Velora sample database seeded successfully');
  await mongoose.connection.close();
};

seed().catch(async (error) => {
  console.error(error);
  await mongoose.connection.close();
  process.exit(1);
});
