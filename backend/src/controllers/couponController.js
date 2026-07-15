import Coupon from '../models/Coupon.js';
import { calculateTotals } from '../services/cartService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const validateCoupon = asyncHandler(async (req, res) => {
  const totals = await calculateTotals(req.body.items || [], req.body.code);

  if (!totals.coupon) {
    res.status(400);
    throw new Error('Coupon is invalid for this cart');
  }

  res.json({ coupon: totals.coupon, totals });
});

export const getCoupons = asyncHandler(async (req, res) => {
  const coupons = await Coupon.find().sort({ createdAt: -1 });
  res.json({ coupons });
});

export const createCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.create(req.body);
  res.status(201).json({ coupon });
});

export const updateCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!coupon) {
    res.status(404);
    throw new Error('Coupon not found');
  }

  res.json({ coupon });
});

export const deleteCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findByIdAndDelete(req.params.id);

  if (!coupon) {
    res.status(404);
    throw new Error('Coupon not found');
  }

  res.json({ message: 'Coupon deleted successfully' });
});
