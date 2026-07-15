import mongoose from 'mongoose';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Review from '../models/Review.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import {
  getFrequentlyBoughtTogether,
  getRecommendedProducts
} from '../services/recommendationService.js';

const getCategoryId = async (category) => {
  if (!category) return null;
  if (mongoose.Types.ObjectId.isValid(category)) return category;
  const foundCategory = await Category.findOne({ slug: category });
  return foundCategory?._id || null;
};

const buildProductQuery = async (queryParams) => {
  const query = { status: 'active' };
  const {
    search,
    category,
    brand,
    minPrice,
    maxPrice,
    rating,
    availability,
    discount
  } = queryParams;

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { brand: { $regex: search, $options: 'i' } },
      { tags: { $in: search.toLowerCase().split(/\W+/).filter(Boolean) } }
    ];
  }

  const categoryId = await getCategoryId(category);
  if (categoryId) query.category = categoryId;

  if (brand) {
    query.brand = { $in: brand.split(',').map((item) => new RegExp(item.trim(), 'i')) };
  }

  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  if (rating) query.ratingAverage = { $gte: Number(rating) };
  if (availability === 'in-stock') query.stock = { $gt: 0 };
  if (availability === 'out-of-stock') query.stock = 0;
  if (discount) query.discount = { $gte: Number(discount) };

  return query;
};

const getSort = (sort = '') => {
  const sorts = {
    'price-low-high': { price: 1 },
    'price-high-low': { price: -1 },
    popularity: { soldCount: -1, viewCount: -1 },
    newest: { createdAt: -1 },
    'best-rated': { ratingAverage: -1, ratingCount: -1 }
  };

  return sorts[sort] || { isFeatured: -1, soldCount: -1, createdAt: -1 };
};

export const getProducts = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Math.min(Number(req.query.limit) || 12, 48);
  const skip = (page - 1) * limit;
  const query = await buildProductQuery(req.query);
  const sort = getSort(req.query.sort);

  const [products, total, brands, categories] = await Promise.all([
    Product.find(query)
      .populate('category', 'name slug')
      .sort(sort)
      .skip(skip)
      .limit(limit),
    Product.countDocuments(query),
    Product.distinct('brand', { status: 'active' }),
    Category.find().sort({ sortOrder: 1, name: 1 })
  ]);

  res.json({
    products,
    page,
    pages: Math.ceil(total / limit) || 1,
    total,
    filters: {
      brands,
      categories
    }
  });
});

export const getProduct = asyncHandler(async (req, res) => {
  const productQuery = mongoose.Types.ObjectId.isValid(req.params.idOrSlug)
    ? { _id: req.params.idOrSlug }
    : { slug: req.params.idOrSlug };

  const product = await Product.findOne(productQuery).populate('category', 'name slug');

  if (!product || product.status !== 'active') {
    res.status(404);
    throw new Error('Product not found');
  }

  product.viewCount += 1;
  await product.save({ validateBeforeSave: false });

  const [reviews, similarProducts, frequentlyBoughtTogether] = await Promise.all([
    Review.find({ product: product._id, status: 'approved' })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 }),
    getRecommendedProducts({
      productId: product._id,
      category: product.category?._id,
      tags: product.tags,
      limit: 8
    }),
    getFrequentlyBoughtTogether(product, 3)
  ]);

  res.json({ product, reviews, similarProducts, frequentlyBoughtTogether });
});

// Priority: featured > trending > best-seller > new-arrival
// Each product appears in at most one collection.
export const getProductCollections = asyncHandler(async (req, res) => {
  const LIMIT = 8;

  const [
    featured,
    trending,
    bestSellers,
    newArrivals
  ] = await Promise.all([
    Product.find({
      status: 'active',
      isFeatured: true
    })
      .populate('category', 'name slug')
      .limit(LIMIT),

    Product.find({
      status: 'active',
      isTrending: true
    })
      .populate('category', 'name slug')
      .limit(LIMIT),

    Product.find({
      status: 'active',
      isBestSeller: true
    })
      .populate('category', 'name slug')
      .limit(LIMIT),

    Product.find({
      status: 'active',
      isNewArrival: true
    })
      .populate('category', 'name slug')
      .limit(LIMIT)
  ]);

  res.json({
    featured,
    trending,
    bestSellers,
    newArrivals
  });
});


export const getSearchSuggestions = asyncHandler(async (req, res) => {
  const search = req.query.q || '';

  const products = await Product.find({
    status: 'active',
    $or: [
      { name: { $regex: search, $options: 'i' } },
      { brand: { $regex: search, $options: 'i' } },
      { tags: { $in: search.toLowerCase().split(/\W+/).filter(Boolean) } }
    ]
  })
    .select('name slug brand images price ratingAverage')
    .limit(8);

  const trendingSearches = ['wireless sneakers', 'smartwatch', 'linen blazer', 'travel backpack'];
  res.json({ suggestions: products, trendingSearches });
});

export const getRecommendations = asyncHandler(async (req, res) => {
  const products = await getRecommendedProducts({ limit: Number(req.query.limit) || 10 });
  res.json({ products });
});

export const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json({ product });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  Object.assign(product, req.body);
  await product.save();

  res.json({ product });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  await product.deleteOne();
  res.json({ message: 'Product deleted successfully' });
});
