import express from 'express';
import {
  createReview,
  deleteReview,
  getProductReviews,
  getReviewsForAdmin,
  updateReviewStatus
} from '../controllers/reviewController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/product/:productId', getProductReviews);
router.post('/product/:productId', protect, createReview);
router.get('/', protect, authorize('admin'), getReviewsForAdmin);
router.patch('/:id', protect, authorize('admin'), updateReviewStatus);
router.delete('/:id', protect, authorize('admin'), deleteReview);

export default router;
