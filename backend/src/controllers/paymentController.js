import { createDemoPayment, createRazorpayOrder } from '../services/paymentService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createDemoPaymentIntent = asyncHandler(async (req, res) => {
  res.json({ payment: createDemoPayment(req.body.amount || 0) });
});

export const createRazorpayPaymentOrder = asyncHandler(async (req, res) => {
  const order = await createRazorpayOrder({
    amount: req.body.amount,
    receipt: req.body.receipt || `velora_${Date.now()}`
  });

  res.json({ order });
});
