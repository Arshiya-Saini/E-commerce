import express from 'express';
import { body } from 'express-validator';
import {
  addToCart,
  clearCart,
  getCart,
  moveToCart,
  removeCartItem,
  saveForLater,
  updateCartItem
} from '../controllers/cartController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = express.Router();

router.use(protect);

router.get('/', getCart);
router.post(
  '/',
  [
    body('productId').notEmpty().withMessage('Product is required'),
    body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be at least 1')
  ],
  validateRequest,
  addToCart
);
router.patch('/:itemId', updateCartItem);
router.delete('/:itemId', removeCartItem);
router.patch('/:itemId/save-for-later', saveForLater);
router.patch('/:itemId/move-to-cart', moveToCart);
router.delete('/', clearCart);

export default router;
