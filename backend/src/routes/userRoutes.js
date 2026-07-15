import express from 'express';
import { body } from 'express-validator';
import {
  addAddress,
  changePassword,
  deleteAddress,
  deleteUserByAdmin,
  getUsers,
  updateAddress,
  updateProfile,
  updateUserByAdmin
} from '../controllers/userController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = express.Router();

router.use(protect);

router.patch('/profile', updateProfile);
router.patch(
  '/change-password',
  [
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters')
  ],
  validateRequest,
  changePassword
);
router.post('/addresses', addAddress);
router.patch('/addresses/:addressId', updateAddress);
router.delete('/addresses/:addressId', deleteAddress);

router.get('/', authorize('admin'), getUsers);
router.patch('/:id', authorize('admin'), updateUserByAdmin);
router.delete('/:id', authorize('admin'), deleteUserByAdmin);

export default router;
