import { 
  createPriceAlert, 
  checkAndTriggerAlerts,
  getUserAlerts,
  deletePriceAlert,
  updateAlertTargetPrice,
  getAlertStats,
  cleanExpiredAlerts
} from '../services/priceAlertService.js';

/**
 * Create a price alert
 * POST /api/price-alerts
 */
export const createPriceAlertController = async (req, res) => {
  try {
    const { 
      userId, 
      productId, 
      productName, 
      targetPrice, 
      currentPrice, 
      platform,
      notificationEmail 
    } = req.body;

    if (!userId || !productId || !productName || !targetPrice || !currentPrice) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
        message: 'userId, productId, productName, targetPrice, and currentPrice are required'
      });
    }

    const alert = await createPriceAlert({
      userId,
      productId,
      productName,
      targetPrice,
      currentPrice,
      platform,
      notificationEmail
    });

    res.status(201).json({
      success: true,
      message: 'Price alert created successfully',
      data: alert
    });
  } catch (error) {
    console.error('Create price alert error:', error);
    res.status(400).json({
      success: false,
      error: error.message || 'Failed to create price alert'
    });
  }
};

/**
 * Get user's price alerts
 * GET /api/price-alerts?userId=xxx
 */
export const getUserAlertsController = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }

    const alerts = await getUserAlerts(userId);

    res.json({
      success: true,
      count: alerts.length,
      data: alerts
    });
  } catch (error) {
    console.error('Get alerts error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
};

/**
 * Delete a price alert
 * DELETE /api/price-alerts/:alertId
 */
export const deletePriceAlertController = async (req, res) => {
  try {
    const { alertId } = req.params;
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }

    await deletePriceAlert(userId, alertId);

    res.json({
      success: true,
      message: 'Price alert deleted'
    });
  } catch (error) {
    console.error('Delete alert error:', error);
    res.status(400).json({
      success: false,
      error: error.message || 'Failed to delete price alert'
    });
  }
};

/**
 * Update alert target price
 * PATCH /api/price-alerts/:alertId
 */
export const updateAlertController = async (req, res) => {
  try {
    const { alertId } = req.params;
    const { userId, targetPrice } = req.body;

    if (!userId || !targetPrice) {
      return res.status(400).json({
        success: false,
        error: 'User ID and target price are required'
      });
    }

    const updatedAlert = await updateAlertTargetPrice(userId, alertId, targetPrice);

    res.json({
      success: true,
      message: 'Alert updated',
      data: updatedAlert
    });
  } catch (error) {
    console.error('Update alert error:', error);
    res.status(400).json({
      success: false,
      error: error.message || 'Failed to update alert'
    });
  }
};

/**
 * Get alert statistics
 * GET /api/price-alerts/stats?userId=xxx
 */
export const getAlertStatsController = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }

    const stats = await getAlertStats(userId);

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Get alert stats error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
};

/**
 * Trigger alerts manually (for testing)
 * POST /api/price-alerts/trigger
 */
export const triggerAlertsController = async (req, res) => {
  try {
    const { productId, newPrice } = req.body;

    if (!productId || !newPrice) {
      return res.status(400).json({
        success: false,
        error: 'Product ID and new price are required'
      });
    }

    const triggeredAlerts = await checkAndTriggerAlerts(productId, newPrice);

    res.json({
      success: true,
      message: `Triggered ${triggeredAlerts.length} alerts`,
      data: triggeredAlerts
    });
  } catch (error) {
    console.error('Trigger alerts error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
};

/**
 * Clean expired alerts
 * POST /api/price-alerts/clean
 */
export const cleanExpiredAlertsController = async (req, res) => {
  try {
    const result = await cleanExpiredAlerts();

    res.json({
      success: true,
      message: `Cleaned ${result.cleaned} expired alerts`,
      data: result
    });
  } catch (error) {
    console.error('Clean alerts error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
};
