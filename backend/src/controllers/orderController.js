import Cart from '../models/Cart.js';
import Coupon from '../models/Coupon.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { calculateTotals } from '../services/cartService.js';
import { createDemoPayment } from '../services/paymentService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, billingAddress, couponCode, paymentMethod = 'cod' } = req.body;
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

  if (!cart) {
    res.status(400);
    throw new Error('Cart is empty');
  }

  const activeItems = cart.items.filter((item) => !item.savedForLater && item.product);

  if (!activeItems.length) {
    res.status(400);
    throw new Error('Cart is empty');
  }

  const totals = await calculateTotals(activeItems, couponCode);
  const orderItems = activeItems.map((item) => ({
    product: item.product._id,
    name: item.product.name,
    image: item.product.images?.[0]?.url,
    brand: item.product.brand,
    price: item.product.price,
    quantity: item.quantity,
    selectedColor: item.selectedColor,
    selectedSize: item.selectedSize
  }));

  const paymentResult =
    paymentMethod === 'demo' ? createDemoPayment(totals.total) : req.body.paymentResult || {};

  const order = await Order.create({
    user: req.user._id,
    orderItems,
    shippingAddress,
    billingAddress: billingAddress || shippingAddress,
    paymentMethod,
    paymentResult,
    subtotal: totals.subtotal,
    tax: totals.tax,
    shipping: totals.shipping,
    discount: totals.discount,
    total: totals.total,
    couponCode: totals.coupon?.code,
    isPaid: paymentResult.status === 'paid',
    paidAt:
  paymentResult.status === 'paid'
    ? new Date()
    : undefined,
    status: 'Processing'
  });

  await Promise.all(
    activeItems.map((item) =>
      Product.findByIdAndUpdate(item.product._id, {
        $inc: { stock: -item.quantity, soldCount: item.quantity }
      })
    )
  );

  if (totals.coupon) {
    await Coupon.findByIdAndUpdate(totals.coupon._id, { $inc: { usedCount: 1 } });
  }

  cart.items = cart.items.filter((item) => item.savedForLater);
  await cart.save();

  res.status(201).json({ order });
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ orders });
});

export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('You cannot view this order');
  }

  res.json({ order });
});

export const cancelMyOrder = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id });

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (!['Pending', 'Processing'].includes(order.status)) {
    res.status(400);
    throw new Error('Only pending or processing orders can be cancelled');
  }

  order.status = 'Cancelled';
  order.cancelledAt = new Date();
  await order.save();

  res.json({ order });
});

export const getOrdersForAdmin = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json({ orders });
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  order.status = req.body.status || order.status;
  order.tracking = {
    ...order.tracking,
    ...req.body.tracking
  };

  if (order.status === 'Delivered') {
    order.deliveredAt = new Date();
  }

  await order.save();

  req.app.get('io')?.to(`order:${order._id}`).emit('order-status-updated', {
    orderId: order._id,
    status: order.status
  });

  res.json({ order });
});
