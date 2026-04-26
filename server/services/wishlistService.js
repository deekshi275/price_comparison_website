import Wishlist from '../models/Wishlist.js';

/**
 * Wishlist Service
 * Handles user wishlist operations
 */

/**
 * Add product to wishlist
 * @param {Object} wishlistData - Wishlist item data
 * @returns {Object} - Created wishlist item
 */
export const addToWishlist = async (wishlistData) => {
  try {
    const { userId, productId, productName, category, currentPrice, bestPlatform, productLink, notes = '' } = wishlistData;

    // Check if already in wishlist
    const exists = await Wishlist.isInWishlist(userId, productId);
    if (exists) {
      throw new Error('Product already in wishlist');
    }

    const wishlistItem = new Wishlist({
      userId,
      productId,
      productName,
      category,
      currentPrice,
      bestPlatform,
      productLink,
      notes,
      priceWhenAdded: currentPrice
    });

    await wishlistItem.save();
    return wishlistItem;
  } catch (error) {
    console.error('Error adding to wishlist:', error);
    throw error;
  }
};

/**
 * Remove product from wishlist
 * @param {string} userId - User ID
 * @param {string} productId - Product ID
 * @returns {Object} - Deletion result
 */
export const removeFromWishlist = async (userId, productId) => {
  try {
    const result = await Wishlist.findOneAndUpdate(
      { userId, productId, isActive: true },
      { $set: { isActive: false } },
      { new: true }
    );

    if (!result) {
      throw new Error('Wishlist item not found');
    }

    return result;
  } catch (error) {
    console.error('Error removing from wishlist:', error);
    throw error;
  }
};

/**
 * Get user's wishlist
 * @param {string} userId - User ID
 * @returns {Array} - Wishlist items
 */
export const getUserWishlist = async (userId) => {
  try {
    return await Wishlist.getUserWishlist(userId);
  } catch (error) {
    console.error('Error getting wishlist:', error);
    throw error;
  }
};

/**
 * Check if product is in wishlist
 * @param {string} userId - User ID
 * @param {string} productId - Product ID
 * @returns {boolean} - Whether product is in wishlist
 */
export const isInWishlist = async (userId, productId) => {
  try {
    return await Wishlist.isInWishlist(userId, productId);
  } catch (error) {
    console.error('Error checking wishlist:', error);
    throw error;
  }
};

/**
 * Update wishlist item notes
 * @param {string} userId - User ID
 * @param {string} productId - Product ID
 * @param {string} notes - New notes
 * @returns {Object} - Updated wishlist item
 */
export const updateWishlistNotes = async (userId, productId, notes) => {
  try {
    const result = await Wishlist.findOneAndUpdate(
      { userId, productId, isActive: true },
      { $set: { notes } },
      { new: true }
    );

    if (!result) {
      throw new Error('Wishlist item not found');
    }

    return result;
  } catch (error) {
    console.error('Error updating wishlist notes:', error);
    throw error;
  }
};

/**
 * Get wishlist statistics
 * @param {string} userId - User ID
 * @returns {Object} - Wishlist stats
 */
export const getWishlistStats = async (userId) => {
  try {
    const wishlist = await Wishlist.getUserWishlist(userId);
    
    const totalItems = wishlist.length;
    const totalPrice = wishlist.reduce((sum, item) => sum + item.currentPrice, 0);
    const totalSaved = wishlist.reduce((sum, item) => {
      const savings = item.priceWhenAdded - item.currentPrice;
      return sum + (savings > 0 ? savings : 0);
    }, 0);

    return {
      totalItems,
      totalPrice: Math.round(totalPrice * 100) / 100,
      totalSaved: Math.round(totalSaved * 100) / 100,
      averagePrice: totalItems > 0 ? Math.round((totalPrice / totalItems) * 100) / 100 : 0
    };
  } catch (error) {
    console.error('Error getting wishlist stats:', error);
    throw error;
  }
};

/**
 * Clear entire wishlist
 * @param {string} userId - User ID
 * @returns {Object} - Deletion result
 */
export const clearWishlist = async (userId) => {
  try {
    const result = await Wishlist.updateMany(
      { userId, isActive: true },
      { $set: { isActive: false } }
    );

    return result;
  } catch (error) {
    console.error('Error clearing wishlist:', error);
    throw error;
  }
};
