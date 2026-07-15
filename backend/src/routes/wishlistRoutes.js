import express from 'express';
import {
  addToWishlist,
  getWishlist,
  moveWishlistItemToCart,
  removeFromWishlist
} from '../controllers/wishlistController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getWishlist);
router.post('/', addToWishlist);
router.delete('/:productId', removeFromWishlist);
router.post('/:productId/move-to-cart', moveWishlistItemToCart);

export default router;
