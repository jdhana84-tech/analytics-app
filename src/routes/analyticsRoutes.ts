import express from 'express';
import { getDashboardStats, getPerformanceAnalytics } from '../controllers/analyticsController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/summary', protect, getDashboardStats);
router.get('/performance', protect, getPerformanceAnalytics);

export default router;
