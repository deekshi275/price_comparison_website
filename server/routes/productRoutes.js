import express from 'express';
import {
  searchProductsController,
  getAllProductsController,
  getProductByIdController,
  analyzePricesController,
  comparePricesController,
  checkAPIStatusController
} from '../controllers/productController.js';

const router = express.Router();

/**
 * @route   GET /api/search
 * @desc    Search products by name or category
 * @access  Public
 * @query   string query - Search term
 */
router.get('/search', searchProductsController);

/**
 * @route   GET /api/products
 * @desc    Get all products with prices from all platforms
 * @access  Public
 */
router.get('/products', getAllProductsController);

/**
 * @route   GET /api/products/:id
 * @desc    Get single product by ID
 * @access  Public
 * @param   string id - Product ID
 */
router.get('/products/:id', getProductByIdController);

/**
 * @route   GET /api/analyze/prices
 * @desc    Analyze all product prices (lowest, highest, complete analysis)
 * @access  Public
 */
router.get('/analyze/prices', analyzePricesController);

/**
 * @route   GET /api/compare
 * @desc    Real-time price comparison from multiple sources
 * @access  Public
 * @query   string query - Product to compare
 */
router.get('/compare', comparePricesController);

/**
 * @route   GET /api/status
 * @desc    Check API configuration and status
 * @access  Public
 */
router.get('/status', checkAPIStatusController);

export default router;
