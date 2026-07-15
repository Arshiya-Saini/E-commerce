import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import morgan from 'morgan';
import path from 'path';
import env from './config/env.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

import adminRoutes from './routes/adminRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import authRoutes from './routes/authRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import couponRoutes from './routes/couponRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import productRoutes from './routes/productRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import userRoutes from './routes/userRoutes.js';
import wishlistRoutes from './routes/wishlistRoutes.js';
import { fallbackCategories, fallbackCollections, fallbackProducts } from './data/fallbackData.js';

const app = express();
app.set('dbAvailable', false);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false
});

app.use(helmet());
app.use(limiter);
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use('/uploads', express.static(path.resolve('src/uploads')));

if (env.nodeEnv === 'development') {
  app.use(morgan('dev'));
}

app.get('/', (req, res) => {
  res.json({
    status: 'Velora backend is running',
    message: 'Visit /api/health or /api/products to access the API.',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'Velora API',
    timestamp: new Date().toISOString()
  });
});

const productSearch = (query = '') => {
  const normalized = query.toLowerCase().trim();
  return fallbackProducts.filter((product) => {
    if (!normalized) return true;
    return [product.name, product.brand, product.description, product.category?.name]
      .join(' ')
      .toLowerCase()
      .includes(normalized);
  });
};

app.get('/api/products/collections', (req, res, next) => {
  if (app.get('dbAvailable')) return next();
  res.json(fallbackCollections);
});

app.get('/api/products/suggestions', (req, res, next) => {
  if (app.get('dbAvailable')) return next();
  const filtered = productSearch(req.query.q || '').slice(0, 4);
  res.json({
    suggestions: filtered,
    trendingSearches: ['wireless sneakers', 'smartwatch', 'linen blazer', 'headphones']
  });
});

app.get('/api/products', (req, res, next) => {
  if (app.get('dbAvailable')) return next();

  const search = req.query.search || '';
  const category = req.query.category || '';
  const brand = req.query.brand || '';
  const minPrice = Number(req.query.minPrice || 0);
  const maxPrice = Number(req.query.maxPrice || Number.MAX_SAFE_INTEGER);
  const rating = Number(req.query.rating || 0);
  const discount = Number(req.query.discount || 0);
  const availability = req.query.availability || '';
  const sort = req.query.sort || '';

  let filtered = fallbackProducts.filter((product) => {
    const haystack = [product.name, product.brand, product.description, product.category?.name, product.category?.slug]
      .join(' ')
      .toLowerCase();
    const matchesSearch = !search || haystack.includes(search.toLowerCase());
    const matchesCategory = !category || product.category?.slug.toLowerCase() === category.toLowerCase();
    const matchesBrand = !brand || product.brand.toLowerCase() === brand.toLowerCase();
    const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
    const matchesRating = !rating || product.ratingAverage >= rating;
    const matchesDiscount = !discount || product.discount >= discount;
    const matchesAvailability = !availability || (availability === 'in-stock' ? product.stock > 0 : availability === 'out-of-stock' ? product.stock === 0 : true);

    return matchesSearch && matchesCategory && matchesBrand && matchesPrice && matchesRating && matchesDiscount && matchesAvailability;
  });

  if (sort) {
    filtered = filtered.slice();
    if (sort === 'price-low-high') filtered.sort((a, b) => a.price - b.price);
    if (sort === 'price-high-low') filtered.sort((a, b) => b.price - a.price);
    if (sort === 'best-rated') filtered.sort((a, b) => (b.ratingAverage || 0) - (a.ratingAverage || 0));
    if (sort === 'newest') filtered.sort((a, b) => b._id.localeCompare(a._id));
  }

  res.json({
    products: filtered,
    filters: {
      brands: [...new Set(fallbackProducts.map((product) => product.brand))],
      categories: fallbackCategories
    }
  });
});

app.get('/api/products/:slug', (req, res, next) => {
  if (app.get('dbAvailable')) return next();

  const product = fallbackProducts.find((item) => item.slug === req.params.slug);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  return res.json({ product });
});

app.get('/api/categories', (req, res, next) => {
  if (app.get('dbAvailable')) return next();
  res.json({ categories: fallbackCategories });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/coupons', couponRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/ai', aiRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
