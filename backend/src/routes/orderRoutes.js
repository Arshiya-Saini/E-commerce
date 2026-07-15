import express from 'express';
import {
  cancelMyOrder,
  createOrder,
  getMyOrders,
  getOrderById,
  getOrdersForAdmin,
  updateOrderStatus
} from '../controllers/orderController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/mine', getMyOrders);
router.post('/', createOrder);
router.get('/:id', getOrderById);
router.patch('/:id/cancel', cancelMyOrder);

router.get('/', authorize('admin'), getOrdersForAdmin);
router.patch('/:id/status', authorize('admin'), updateOrderStatus);

export default router;
