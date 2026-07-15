import Razorpay from 'razorpay';
import env from '../config/env.js';

export const createDemoPayment = (amount) => ({
  id: `demo_${Date.now()}`,
  amount,
  currency: 'INR',
  status: 'paid',
  provider: 'demo'
});

export const createRazorpayOrder = async ({ amount, receipt }) => {
  if (!env.razorpayKeyId || !env.razorpayKeySecret) {
    throw new Error('Razorpay keys are not configured');
  }

  const razorpay = new Razorpay({
    key_id: env.razorpayKeyId,
    key_secret: env.razorpayKeySecret
  });

  return razorpay.orders.create({
    amount: Math.round(amount * 100),
    currency: 'INR',
    receipt
  });
};
