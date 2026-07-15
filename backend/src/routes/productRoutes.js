import express from 'express';
import { body } from 'express-validator';
import {
  createProduct,
  deleteProduct,
  getProduct,
  getProductCollections,
  getProducts,
  getRecommendations,
  getSearchSuggestions,
  updateProduct
} from '../controllers/productController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/collections', getProductCollections);
router.get('/suggestions', getSearchSuggestions);
router.get('/recommendations', getRecommendations);
router.get('/:idOrSlug', getProduct);

router.post(
  '/',
  protect,
  authorize('admin'),
  [
    body('name').notEmpty().withMessage('Product name is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('brand').notEmpty().withMessage('Brand is required'),
    body('category').notEmpty().withMessage('Category is required'),
    body('price').isNumeric().withMessage('Price must be a number')
  ],
  validateRequest,
  createProduct
);

router.patch('/:id', protect, authorize('admin'), updateProduct);
router.delete('/:id', protect, authorize('admin'), deleteProduct);

export default router;
