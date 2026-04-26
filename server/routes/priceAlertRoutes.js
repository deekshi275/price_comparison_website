import express from 'express';
import {
  createPriceAlertController,
  getUserAlertsController,
  deletePriceAlertController,
  updateAlertController,
  getAlertStatsController,
  triggerAlertsController,
  cleanExpiredAlertsController
} from '../controllers/priceAlertController.js';

const router = express.Router();

/**
 * @route   POST /api/price-alerts
 * @desc    Create a price drop alert
 * @access  Public
 * @body    { userId, productId, productName, targetPrice, currentPrice, platform?, notificationEmail? }
 */
router.post('/', createPriceAlertController);

/**
 * @route   GET /api/price-alerts
 * @desc    Get user's price alerts
 * @access  Public
 * @query   string userId
 */
router.get('/', getUserAlertsController);

/**
 * @route   GET /api/price-alerts/stats
 * @desc    Get alert statistics
 * @access  Public
 * @query   string userId
 */
router.get('/stats', getAlertStatsController);

/**
 * @route   PATCH /api/price-alerts/:alertId
 * @desc    Update alert target price
 * @access  Public
 * @param   string alertId
 * @body    { userId, targetPrice }
 */
router.patch('/:alertId', updateAlertController);

/**
 * @route   DELETE /api/price-alerts/:alertId
 * @desc    Delete a price alert
 * @access  Public
 * @param   string alertId
 * @query   string userId
 */
router.delete('/:alertId', deletePriceAlertController);

/**
 * @route   POST /api/price-alerts/trigger
 * @desc    Manually trigger alerts (for testing)
 * @access  Public
 * @body    { productId, newPrice }
 */
router.post('/trigger', triggerAlertsController);

/**
 * @route   POST /api/price-alerts/clean
 * @desc    Clean expired alerts
 * @access  Public
 */
router.post('/clean', cleanExpiredAlertsController);

export default router;
