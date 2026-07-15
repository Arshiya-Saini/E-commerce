import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import Wishlist from '../models/Wishlist.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const getOrCreateWishlist = async (userId) => {
  let wishlist = await Wishlist.findOne({ user: userId }).populate(
    'items.product',
    'name slug brand images price compareAtPrice ratingAverage stock'
  );

  if (!wishlist) {
    wishlist = await Wishlist.create({ user: userId, items: [] });
    wishlist = await Wishlist.findById(wishlist._id).populate(
      'items.product',
      'name slug brand images price compareAtPrice ratingAverage stock'
    );
  }

  return wishlist;
};

export const getWishlist = asyncHandler(async (req, res) => {
  const wishlist = await getOrCreateWishlist(req.user._id);
  res.json({ wishlist });
});

export const addToWishlist = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.body.productId);

  if (!product || product.status !== 'active') {
    res.status(404);
    throw new Error('Product not found');
  }

  const wishlist =
    (await Wishlist.findOne({ user: req.user._id })) ||
    new Wishlist({ user: req.user._id, items: [] });

  const exists = wishlist.items.some((item) => item.product.toString() === req.body.productId);

  if (!exists) {
    wishlist.items.push({ product: req.body.productId });
    await wishlist.save();
  }

  const populatedWishlist = await getOrCreateWishlist(req.user._id);
  res.status(201).json({ wishlist: populatedWishlist });
});

export const removeFromWishlist = asyncHandler(async (req, res) => {
  const wishlist = await Wishlist.findOne({ user: req.user._id });

  if (!wishlist) {
    res.status(404);
    throw new Error('Wishlist not found');
  }

  wishlist.items = wishlist.items.filter((item) => item.product.toString() !== req.params.productId);
  await wishlist.save();

  const populatedWishlist = await getOrCreateWishlist(req.user._id);
  res.json({ wishlist: populatedWishlist });
});

export const moveWishlistItemToCart = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.productId);

  if (!product || product.stock < 1) {
    res.status(400);
    throw new Error('Product is unavailable');
  }

  const cart = (await Cart.findOne({ user: req.user._id })) || new Cart({ user: req.user._id, items: [] });
  const existing = cart.items.find(
    (item) => item.product.toString() === req.params.productId && !item.savedForLater
  );

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.items.push({ product: req.params.productId, quantity: 1 });
  }

  await cart.save();
  await removeFromWishlist(req, res);
});
