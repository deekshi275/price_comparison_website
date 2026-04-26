import PriceAlert from '../models/PriceAlert.js';

/**
 * Price Alert Service
 * Handles price drop alert creation, monitoring, and triggering
 */

/**
 * Create a price alert
 * @param {Object} alertData - Alert configuration
 * @returns {Object} - Created alert
 */
export const createPriceAlert = async (alertData) => {
  try {
    const { 
      userId, 
      productId, 
      productName, 
      targetPrice, 
      currentPrice, 
      platform = 'Any',
      notificationEmail 
    } = alertData;

    // Validate target price is lower than current price
    if (targetPrice >= currentPrice) {
      throw new Error('Target price must be lower than current price');
    }

    // Check if alert already exists
    const existingAlert = await PriceAlert.findOne({
      userId,
      productId,
      platform,
      isActive: true,
      isTriggered: false
    });

    if (existingAlert) {
      throw new Error('Price alert already exists for this product');
    }

    const alert = new PriceAlert({
      userId,
      productId,
      productName,
      targetPrice,
      currentPrice,
      platform,
      notificationEmail
    });

    await alert.save();
    return alert;
  } catch (error) {
    console.error('Error creating price alert:', error);
    throw error;
  }
};

/**
 * Check and trigger price alerts for a product
 * @param {string} productId - Product ID
 * @param {number} newPrice - New price
 * @returns {Array} - Triggered alerts
 */
export const checkAndTriggerAlerts = async (productId, newPrice) => {
  try {
    if (!productId || !newPrice) {
      return [];
    }

    // Find alerts that should be triggered
    const alertsToTrigger = await PriceAlert.checkPriceDrop(productId, newPrice);

    if (alertsToTrigger.length === 0) {
      return [];
    }

    // Trigger all matching alerts
    const triggeredAlerts = [];

    for (const alert of alertsToTrigger) {
      try {
        await PriceAlert.triggerAlert(alert._id, newPrice);
        
        // Log the trigger
        console.log(`🔔 Price alert triggered for ${alert.productName}`);
        console.log(`   Target: $${alert.targetPrice}, Now: $${newPrice}`);
        
        triggeredAlerts.push({
          alertId: alert._id,
          userId: alert.userId,
          productName: alert.productName,
          targetPrice: alert.targetPrice,
          triggeredPrice: newPrice,
          savings: alert.targetPrice - newPrice,
          notificationEmail: alert.notificationEmail
        });
      } catch (err) {
        console.warn(`Failed to trigger alert ${alert._id}:`, err.message);
      }
    }

    return triggeredAlerts;
  } catch (error) {
    // Don't throw - just log and return empty
    console.warn('Warning: Failed to check price alerts:', error.message);
    return [];
  }
};

/**
 * Get user's active price alerts
 * @param {string} userId - User ID
 * @returns {Array} - Active alerts
 */
export const getUserAlerts = async (userId) => {
  try {
    return await PriceAlert.getUserAlerts(userId);
  } catch (error) {
    console.error('Error getting user alerts:', error);
    throw error;
  }
};

/**
 * Delete a price alert
 * @param {string} userId - User ID
 * @param {string} alertId - Alert ID
 * @returns {Object} - Deletion result
 */
export const deletePriceAlert = async (userId, alertId) => {
  try {
    const result = await PriceAlert.findOneAndUpdate(
      { _id: alertId, userId },
      { $set: { isActive: false } },
      { new: true }
    );

    if (!result) {
      throw new Error('Price alert not found');
    }

    return result;
  } catch (error) {
    console.error('Error deleting price alert:', error);
    throw error;
  }
};

/**
 * Update price alert target price
 * @param {string} userId - User ID
 * @param {string} alertId - Alert ID
 * @param {number} newTargetPrice - New target price
 * @returns {Object} - Updated alert
 */
export const updateAlertTargetPrice = async (userId, alertId, newTargetPrice) => {
  try {
    const result = await PriceAlert.findOneAndUpdate(
      { _id: alertId, userId, isActive: true },
      { $set: { targetPrice: newTargetPrice } },
      { new: true }
    );

    if (!result) {
      throw new Error('Price alert not found');
    }

    return result;
  } catch (error) {
    console.error('Error updating alert target price:', error);
    throw error;
  }
};

/**
 * Get alert statistics for a user
 * @param {string} userId - User ID
 * @returns {Object} - Alert stats
 */
export const getAlertStats = async (userId) => {
  try {
    const alerts = await PriceAlert.find({ userId });

    const totalAlerts = alerts.length;
    const activeAlerts = alerts.filter(a => a.isActive && !a.isTriggered).length;
    const triggeredAlerts = alerts.filter(a => a.isTriggered).length;
    const expiredAlerts = alerts.filter(a => !a.isActive || a.expiresAt < new Date()).length;

    return {
      totalAlerts,
      activeAlerts,
      triggeredAlerts,
      expiredAlerts
    };
  } catch (error) {
    console.error('Error getting alert stats:', error);
    throw error;
  }
};

/**
 * Clean expired alerts
 * @returns {Object} - Cleanup result
 */
export const cleanExpiredAlerts = async () => {
  try {
    const expiredAlerts = await PriceAlert.getExpiredAlerts();
    
    if (expiredAlerts.length === 0) {
      return { cleaned: 0 };
    }

    const result = await PriceAlert.updateMany(
      { expiresAt: { $lte: new Date() }, isActive: true },
      { $set: { isActive: false } }
    );

    console.log(`Cleaned ${result.modifiedCount} expired price alerts`);
    return { cleaned: result.modifiedCount };
  } catch (error) {
    console.error('Error cleaning expired alerts:', error);
    throw error;
  }
};

/**
 * Get all active alerts (for monitoring service)
 * @returns {Array} - Active alerts
 */
export const getAllActiveAlerts = async () => {
  try {
    return await PriceAlert.find({
      isActive: true,
      isTriggered: false,
      expiresAt: { $gt: new Date() }
    });
  } catch (error) {
    console.error('Error getting active alerts:', error);
    throw error;
  }
};
