import express from 'express';
import {
  chatWithShopMate,
  compareProducts,
  getAiRecommendations,
  getFrequentlyBought
} from '../controllers/aiController.js';

const router = express.Router();

router.post('/chat', chatWithShopMate);
router.get('/recommendations', getAiRecommendations);
router.post('/compare', compareProducts);
router.get('/frequently-bought/:productId', getFrequentlyBought);

export default router;
