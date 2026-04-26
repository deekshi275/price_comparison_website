import express from 'express';
import {
  addToWishlistController,
  removeFromWishlistController,
  getWishlistController,
  checkWishlistController,
  updateWishlistNotesController,
  getWishlistStatsController,
  clearWishlistController
} from '../controllers/wishlistController.js';

const router = express.Router();

/**
 * @route   POST /api/wishlist
 * @desc    Add product to wishlist
 * @access  Public
 * @body    { userId, productId, productName, currentPrice, bestPlatform, productLink, category?, notes? }
 */
router.post('/', addToWishlistController);

/**
 * @route   GET /api/wishlist
 * @desc    Get user's wishlist
 * @access  Public
 * @query   string userId
 */
router.get('/', getWishlistController);

/**
 * @route   GET /api/wishlist/check
 * @desc    Check if product is in wishlist
 * @access  Public
 * @query   string userId, string productId
 */
router.get('/check', checkWishlistController);

/**
 * @route   GET /api/wishlist/stats
 * @desc    Get wishlist statistics
 * @access  Public
 * @query   string userId
 */
router.get('/stats', getWishlistStatsController);

/**
 * @route   PATCH /api/wishlist/:productId/notes
 * @desc    Update wishlist item notes
 * @access  Public
 * @param   string productId
 * @body    { userId, notes }
 */
router.patch('/:productId/notes', updateWishlistNotesController);

/**
 * @route   DELETE /api/wishlist/:productId
 * @desc    Remove product from wishlist
 * @access  Public
 * @param   string productId
 * @query   string userId
 */
router.delete('/:productId', removeFromWishlistController);

/**
 * @route   DELETE /api/wishlist/clear
 * @desc    Clear entire wishlist
 * @access  Public
 * @query   string userId
 */
router.delete('/clear', clearWishlistController);

export default router;
