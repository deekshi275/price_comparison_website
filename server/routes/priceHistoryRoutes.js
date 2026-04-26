import express from 'express';
import {
  getPriceHistoryController,
  getPriceStatsController,
  getPriceDropController
} from '../controllers/priceHistoryController.js';

const router = express.Router();

/**
 * @route   GET /api/price-history/:productId
 * @desc    Get price history for a product
 * @access  Public
 * @param   string productId
 * @query   string? platform, number? days (default: 30)
 */
router.get('/:productId', getPriceHistoryController);

/**
 * @route   GET /api/price-history/:productId/stats
 * @desc    Get price statistics
 * @access  Public
 * @param   string productId
 * @query   string platform, number? days (default: 30)
 */
router.get('/:productId/stats', getPriceStatsController);

/**
 * @route   GET /api/price-history/:productId/drop
 * @desc    Get price drop information
 * @access  Public
 * @param   string productId
 * @query   string platform, number? days (default: 7)
 */
router.get('/:productId/drop', getPriceDropController);

export default router;
