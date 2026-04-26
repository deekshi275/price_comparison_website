import PriceHistory from '../models/PriceHistory.js';

/**
 * Price History Service
 * Handles tracking and analyzing price changes over time
 */

/**
 * Track price for a product
 * @param {Object} priceData - Price information to track
 * @returns {Object} - Created price history record
 */
export const trackPrice = async (priceData) => {
  try {
    const { productId, productName, platform, price, inStock = true } = priceData;

    const historyEntry = new PriceHistory({
      productId,
      productName,
      platform,
      price,
      inStock
    });

    await historyEntry.save();
    return historyEntry;
  } catch (error) {
    console.error('Error tracking price:', error);
    throw error;
  }
};

/**
 * Track prices for all platforms of a product
 * @param {string} productId - Product ID
 * @param {string} productName - Product name
 * @param {Array} prices - Array of platform prices
 * @returns {Array} - Created history entries
 */
export const trackProductPrices = async (productId, productName, prices) => {
  try {
    if (!productId || !prices || prices.length === 0) {
      return [];
    }

    const trackingPromises = prices.map(price => 
      trackPrice({
        productId,
        productName: productName || 'Unknown Product',
        platform: price.platform,
        price: price.price,
        inStock: price.inStock
      }).catch(err => {
        // Silently fail for individual price tracking
        return null;
      })
    );

    const results = await Promise.all(trackingPromises);
    return results.filter(r => r !== null);
  } catch (error) {
    // Don't throw - just log and return empty
    console.warn('Warning: Failed to track product prices:', error.message);
    return [];
  }
};

/**
 * Get price history for a product
 * @param {string} productId - Product ID
 * @param {string} platform - Platform name (optional)
 * @param {number} days - Number of days to look back
 * @returns {Array} - Price history records
 */
export const getPriceHistory = async (productId, platform = null, days = 30) => {
  try {
    if (platform) {
      return await PriceHistory.getPriceTrend(productId, platform, days);
    }

    // Get all platforms
    const platforms = ['Amazon', 'Flipkart', 'Myntra', 'Online Retailer'];
    const history = {};

    for (const plat of platforms) {
      const trend = await PriceHistory.getPriceTrend(productId, plat, days);
      if (trend.length > 0) {
        history[plat] = trend;
      }
    }

    return history;
  } catch (error) {
    console.error('Error getting price history:', error);
    throw error;
  }
};

/**
 * Get price statistics for a product
 * @param {string} productId - Product ID
 * @param {string} platform - Platform name
 * @param {number} days - Number of days
 * @returns {Object} - Price statistics
 */
export const getPriceStatistics = async (productId, platform, days = 30) => {
  try {
    return await PriceHistory.getPriceStats(productId, platform, days);
  } catch (error) {
    console.error('Error getting price statistics:', error);
    throw error;
  }
};

/**
 * Get lowest price ever for a product
 * @param {string} productId - Product ID
 * @param {string} platform - Platform name
 * @param {number} days - Number of days
 * @returns {Object} - Lowest price record
 */
export const getLowestPrice = async (productId, platform, days = 90) => {
  try {
    return await PriceHistory.getLowestPrice(productId, platform, days);
  } catch (error) {
    console.error('Error getting lowest price:', error);
    throw error;
  }
};

/**
 * Get price drop percentage
 * @param {string} productId - Product ID
 * @param {string} platform - Platform name
 * @param {number} days - Number of days to compare
 * @returns {Object} - Price drop information
 */
export const getPriceDropPercentage = async (productId, platform, days = 7) => {
  try {
    const stats = await getPriceStatistics(productId, platform, days);
    
    if (!stats || stats.count < 2) {
      return { dropPercentage: 0, hasDrop: false };
    }

    const dropPercentage = ((stats.highest - stats.current) / stats.highest) * 100;
    
    return {
      dropPercentage: Math.round(dropPercentage * 100) / 100,
      hasDrop: dropPercentage > 0,
      highest: stats.highest,
      current: stats.current,
      savings: stats.highest - stats.current
    };
  } catch (error) {
    console.error('Error calculating price drop:', error);
    throw error;
  }
};

/**
 * Clean old price history (older than specified days)
 * @param {number} daysToKeep - Number of days to keep
 * @returns {Object} - Deletion result
 */
export const cleanOldPriceHistory = async (daysToKeep = 180) => {
  try {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

    const result = await PriceHistory.deleteMany({
      trackedAt: { $lt: cutoffDate }
    });

    console.log(`Cleaned ${result.deletedCount} old price history records`);
    return result;
  } catch (error) {
    console.error('Error cleaning old price history:', error);
    throw error;
  }
};
