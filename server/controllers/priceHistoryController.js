import { 
  trackProductPrices, 
  getPriceHistory, 
  getPriceStatistics,
  getLowestPrice,
  getPriceDropPercentage
} from '../services/priceHistoryService.js';

/**
 * Get price history for a product
 * GET /api/price-history/:productId?platform=Amazon&days=30
 */
export const getPriceHistoryController = async (req, res) => {
  try {
    const { productId } = req.params;
    const { platform, days = 30 } = req.query;

    if (!productId) {
      return res.status(400).json({
        success: false,
        error: 'Product ID is required'
      });
    }

    const history = await getPriceHistory(productId, platform, parseInt(days));

    res.json({
      success: true,
      data: history
    });
  } catch (error) {
    console.error('Get price history error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
};

/**
 * Get price statistics
 * GET /api/price-history/:productId/stats?platform=Amazon&days=30
 */
export const getPriceStatsController = async (req, res) => {
  try {
    const { productId } = req.params;
    const { platform, days = 30 } = req.query;

    if (!productId || !platform) {
      return res.status(400).json({
        success: false,
        error: 'Product ID and platform are required'
      });
    }

    const stats = await getPriceStatistics(productId, platform, parseInt(days));

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Get price stats error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
};

/**
 * Get price drop information
 * GET /api/price-history/:productId/drop?platform=Amazon&days=7
 */
export const getPriceDropController = async (req, res) => {
  try {
    const { productId } = req.params;
    const { platform, days = 7 } = req.query;

    if (!productId || !platform) {
      return res.status(400).json({
        success: false,
        error: 'Product ID and platform are required'
      });
    }

    const dropInfo = await getPriceDropPercentage(productId, platform, parseInt(days));

    res.json({
      success: true,
      data: dropInfo
    });
  } catch (error) {
    console.error('Get price drop error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
};
