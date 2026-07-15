import crypto from 'crypto';
import Product from '../models/Product.js';
import { answerShopMate } from '../services/aiService.js';
import {
  getFrequentlyBoughtTogether,
  getRecommendedProducts
} from '../services/recommendationService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const chatWithShopMate = asyncHandler(async (req, res) => {
  const sessionId = req.body.sessionId || req.headers['x-session-id'] || crypto.randomUUID();

  const answer = await answerShopMate({
    message: req.body.message,
    sessionId,
    userId: req.user?._id
  });

  res.json({ sessionId, ...answer });
});

export const getAiRecommendations = asyncHandler(async (req, res) => {
  const products = await getRecommendedProducts({ limit: Number(req.query.limit) || 8 });
  res.json({ products });
});

export const compareProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({
    _id: { $in: req.body.productIds || [] },
    status: 'active'
  }).populate('category', 'name slug');

  const comparison = products.map((product) => ({
    id: product._id,
    name: product.name,
    brand: product.brand,
    price: product.price,
    rating: product.ratingAverage,
    stock: product.stock,
    category: product.category?.name,
    specifications: Object.fromEntries(product.specifications || [])
  }));

  res.json({
    comparison,
    summary:
      products.length > 1
        ? 'Compare price, rating, stock, and specifications before choosing.'
        : 'Add at least two products to compare.'
  });
});

export const getFrequentlyBought = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.productId);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const products = await getFrequentlyBoughtTogether(product, 3);
  res.json({ products });
});
