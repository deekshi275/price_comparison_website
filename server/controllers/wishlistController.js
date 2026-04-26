import { 
  addToWishlist, 
  removeFromWishlist, 
  getUserWishlist,
  isInWishlist,
  updateWishlistNotes,
  getWishlistStats,
  clearWishlist
} from '../services/wishlistService.js';

/**
 * Add product to wishlist
 * POST /api/wishlist
 */
export const addToWishlistController = async (req, res) => {
  try {
    const { userId, productId, productName, category, currentPrice, bestPlatform, productLink, notes } = req.body;

    if (!userId || !productId || !productName || !currentPrice || !bestPlatform || !productLink) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
        message: 'userId, productId, productName, currentPrice, bestPlatform, and productLink are required'
      });
    }

    const wishlistItem = await addToWishlist({
      userId,
      productId,
      productName,
      category,
      currentPrice,
      bestPlatform,
      productLink,
      notes
    });

    res.status(201).json({
      success: true,
      message: 'Product added to wishlist',
      data: wishlistItem
    });
  } catch (error) {
    console.error('Add to wishlist error:', error);
    res.status(400).json({
      success: false,
      error: error.message || 'Failed to add to wishlist'
    });
  }
};

/**
 * Remove product from wishlist
 * DELETE /api/wishlist/:productId
 */
export const removeFromWishlistController = async (req, res) => {
  try {
    const { productId } = req.params;
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }

    await removeFromWishlist(userId, productId);

    res.json({
      success: true,
      message: 'Product removed from wishlist'
    });
  } catch (error) {
    console.error('Remove from wishlist error:', error);
    res.status(400).json({
      success: false,
      error: error.message || 'Failed to remove from wishlist'
    });
  }
};

/**
 * Get user's wishlist
 * GET /api/wishlist?userId=xxx
 */
export const getWishlistController = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }

    const wishlist = await getUserWishlist(userId);

    res.json({
      success: true,
      count: wishlist.length,
      data: wishlist
    });
  } catch (error) {
    console.error('Get wishlist error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
};

/**
 * Check if product is in wishlist
 * GET /api/wishlist/check?userId=xxx&productId=yyy
 */
export const checkWishlistController = async (req, res) => {
  try {
    const { userId, productId } = req.query;

    if (!userId || !productId) {
      return res.status(400).json({
        success: false,
        error: 'User ID and Product ID are required'
      });
    }

    const inWishlist = await isInWishlist(userId, productId);

    res.json({
      success: true,
      data: { inWishlist }
    });
  } catch (error) {
    console.error('Check wishlist error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
};

/**
 * Update wishlist item notes
 * PATCH /api/wishlist/:productId/notes
 */
export const updateWishlistNotesController = async (req, res) => {
  try {
    const { productId } = req.params;
    const { userId, notes } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }

    const updatedItem = await updateWishlistNotes(userId, productId, notes);

    res.json({
      success: true,
      message: 'Notes updated',
      data: updatedItem
    });
  } catch (error) {
    console.error('Update notes error:', error);
    res.status(400).json({
      success: false,
      error: error.message || 'Failed to update notes'
    });
  }
};

/**
 * Get wishlist statistics
 * GET /api/wishlist/stats?userId=xxx
 */
export const getWishlistStatsController = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }

    const stats = await getWishlistStats(userId);

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Get wishlist stats error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
};

/**
 * Clear entire wishlist
 * DELETE /api/wishlist/clear?userId=xxx
 */
export const clearWishlistController = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }

    await clearWishlist(userId);

    res.json({
      success: true,
      message: 'Wishlist cleared'
    });
  } catch (error) {
    console.error('Clear wishlist error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
};
