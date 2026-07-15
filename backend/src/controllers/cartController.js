import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { calculateTotals } from '../services/cartService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const populateCart = (query) =>
  query.populate({
    path: 'items.product',
    select: 'name slug brand images price compareAtPrice stock ratingAverage'
  });

const getOrCreateCart = async (userId) => {
  let cart = await populateCart(Cart.findOne({ user: userId }));

  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
    cart = await populateCart(Cart.findById(cart._id));
  }

  return cart;
};

const sendCart = async (res, cart, couponCode = '') => {
  const validItems = cart.items.filter((item) => item.product);
  const totals = await calculateTotals(validItems, couponCode);
  res.json({ cart: { ...cart.toObject(), items: validItems }, totals });
};

export const getCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  await sendCart(res, cart, req.query.coupon);
});

export const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity = 1, selectedColor, selectedSize } = req.body;
  const product = await Product.findById(productId);

  if (!product || product.status !== 'active') {
    res.status(404);
    throw new Error('Product not found');
  }

  if (product.stock < quantity) {
    res.status(400);
    throw new Error('Requested quantity is not available');
  }

  const cart = await Cart.findOne({ user: req.user._id }) || new Cart({ user: req.user._id, items: [] });
  const existingItem = cart.items.find(
    (item) =>
      item.product.toString() === productId &&
      item.selectedColor === selectedColor &&
      item.selectedSize === selectedSize &&
      !item.savedForLater
  );

  if (existingItem) {
    existingItem.quantity += Number(quantity);
  } else {
    cart.items.push({ product: productId, quantity, selectedColor, selectedSize });
  }

  await cart.save();
  const populatedCart = await populateCart(Cart.findById(cart._id));
  await sendCart(res, populatedCart);
});

export const updateCartItem = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  const item = cart?.items.id(req.params.itemId);

  if (!item) {
    res.status(404);
    throw new Error('Cart item not found');
  }

  item.quantity = Math.max(Number(req.body.quantity) || 1, 1);
  await cart.save();

  const populatedCart = await populateCart(Cart.findById(cart._id));
  await sendCart(res, populatedCart);
});

export const removeCartItem = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  const item = cart?.items.id(req.params.itemId);

  if (!item) {
    res.status(404);
    throw new Error('Cart item not found');
  }

  item.deleteOne();
  await cart.save();

  const populatedCart = await populateCart(Cart.findById(cart._id));
  await sendCart(res, populatedCart);
});

export const saveForLater = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  const item = cart?.items.id(req.params.itemId);

  if (!item) {
    res.status(404);
    throw new Error('Cart item not found');
  }

  item.savedForLater = true;
  await cart.save();

  const populatedCart = await populateCart(Cart.findById(cart._id));
  await sendCart(res, populatedCart);
});

export const moveToCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  const item = cart?.items.id(req.params.itemId);

  if (!item) {
    res.status(404);
    throw new Error('Cart item not found');
  }

  item.savedForLater = false;
  await cart.save();

  const populatedCart = await populateCart(Cart.findById(cart._id));
  await sendCart(res, populatedCart);
});

export const clearCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOneAndUpdate(
    { user: req.user._id },
    { items: [] },
    { new: true, upsert: true }
  );

  await sendCart(res, cart);
});
