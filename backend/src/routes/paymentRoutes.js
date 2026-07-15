import express from 'express';
import {
  createDemoPaymentIntent,
  createRazorpayPaymentOrder
} from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.post('/demo', createDemoPaymentIntent);
router.post('/razorpay/order', createRazorpayPaymentOrder);

export default router;
