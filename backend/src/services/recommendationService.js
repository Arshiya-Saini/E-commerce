import Product from '../models/Product.js';

export const getRecommendedProducts = async ({ productId, category, tags = [], limit = 8 } = {}) => {
  const query = { status: 'active', stock: { $gt: 0 } };

  if (productId) {
    query._id = { $ne: productId };
  }

  const signals = [];
  if (category) signals.push({ category });
  if (tags.length) signals.push({ tags: { $in: tags } });
  signals.push({ isTrending: true }, { isBestSeller: true }, { isFeatured: true });

  query.$or = signals;

  return Product.find(query)
    .populate('category', 'name slug')
    .sort({ ratingAverage: -1, soldCount: -1, createdAt: -1 })
    .limit(limit);
};

export const getFrequentlyBoughtTogether = async (product, limit = 3) => {
  if (product.aiSignals?.frequentlyBoughtTogether?.length) {
    return Product.find({
      _id: { $in: product.aiSignals.frequentlyBoughtTogether },
      status: 'active'
    })
      .populate('category', 'name slug')
      .limit(limit);
  }

  return getRecommendedProducts({
    productId: product._id,
    category: product.category,
    tags: product.tags,
    limit
  });
};
