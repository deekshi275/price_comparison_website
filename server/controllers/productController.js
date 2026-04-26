import { 
  searchProducts, 
  getProductById, 
  getAllProducts, 
  getBestDeal, 
  analyzeAllPrices,
  searchWithPriceComparison
} from '../services/productService.js';
import { saveSearchQuery } from '../services/searchService.js';

/**
 * Search products controller
 * GET /api/search?query=productName
 */
export const searchProductsController = async (req, res) => {
  try {
    const { query } = req.query;
    
    // Validate query parameter
    if (!query || query.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Query parameter is required',
        message: 'Please provide a search query (e.g., ?query=iPhone)'
      });
    }

    // Search for products (now async)
    const products = await searchProducts(query);

    // Format response with best deal information
    const formattedProducts = products.map(product => {
      const bestDeal = getBestDeal(product.prices);
      
      return {
        id: product.id,
        name: product.name,
        category: product.category,
        bestDeal: bestDeal ? {
          platform: bestDeal.platform,
          price: bestDeal.price,
          link: bestDeal.link,
          savings: Math.max(...product.prices.map(p => p.price)) - bestDeal.price
        } : null,
        prices: product.prices.map(price => ({
          platform: price.platform,
          price: price.price,
          link: price.link,
          rating: price.rating,
          inStock: price.inStock
        }))
      };
    });

    // Save search query to MongoDB
    await saveSearchQuery(query, formattedProducts.length);

    // Return response
    res.json({
      success: true,
      count: formattedProducts.length,
      query: query,
      data: formattedProducts
    });

  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message || 'An error occurred while searching for products'
    });
  }
};

/**
 * Get all products controller
 * GET /api/products
 */
export const getAllProductsController = async (req, res) => {
  try {
    const products = getAllProducts();

    const formattedProducts = products.map(product => {
      const bestDeal = getBestDeal(product.prices);
      
      return {
        id: product.id,
        name: product.name,
        category: product.category,
        bestDeal: bestDeal ? {
          platform: bestDeal.platform,
          price: bestDeal.price,
          link: bestDeal.link
        } : null,
        prices: product.prices
      };
    });

    // Save empty search query to MongoDB (homepage load)
    await saveSearchQuery('', formattedProducts.length);

    res.json({
      success: true,
      count: formattedProducts.length,
      data: formattedProducts
    });

  } catch (error) {
    console.error('Get all products error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

/**
 * Get product by ID controller
 * GET /api/products/:id
 */
export const getProductByIdController = (req, res) => {
  try {
    const { id } = req.params;
    
    const product = getProductById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found',
        message: `No product found with ID: ${id}`
      });
    }

    const bestDeal = getBestDeal(product.prices);

    res.json({
      success: true,
      data: {
        id: product.id,
        name: product.name,
        category: product.category,
        bestDeal: bestDeal ? {
          platform: bestDeal.platform,
          price: bestDeal.price,
          link: bestDeal.link,
          rating: bestDeal.rating
        } : null,
        prices: product.prices
      }
    });

  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

/**
 * Analyze prices controller
 * GET /api/analyze/prices
 */
export const analyzePricesController = (req, res) => {
  try {
    const analysis = analyzeAllPrices();

    res.json({
      success: true,
      data: analysis
    });

  } catch (error) {
    console.error('Price analysis error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'An error occurred while analyzing prices'
    });
  }
};

/**
 * Real-time price comparison controller
 * GET /api/compare?query=productName
 */
export const comparePricesController = async (req, res) => {
  try {
    const { query } = req.query;
    
    if (!query || query.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Query parameter is required',
        message: 'Please provide a product to compare (e.g., ?query=iPhone)'
      });
    }

    // Get price comparison from multiple sources
    const products = await searchWithPriceComparison(query);

    // Format response
    const formattedProducts = products.map(product => {
      const bestDeal = getBestDeal(product.prices);
      
      return {
        id: product.id,
        name: product.name,
        category: product.category,
        bestDeal: bestDeal ? {
          platform: bestDeal.platform,
          price: bestDeal.price,
          link: bestDeal.link,
          savings: Math.max(...product.prices.map(p => p.price)) - bestDeal.price
        } : null,
        prices: product.prices.map(price => ({
          platform: price.platform,
          price: price.price,
          link: price.link,
          rating: price.rating,
          inStock: price.inStock
        }))
      };
    });

    res.json({
      success: true,
      count: formattedProducts.length,
      query: query,
      data: formattedProducts
    });

  } catch (error) {
    console.error('Price comparison error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message || 'An error occurred while comparing prices'
    });
  }
};

/**
 * Check API status controller
 * GET /api/status
 */
export const checkAPIStatusController = (req, res) => {
  try {
    const { validateAPIConfig } = require('../services/externalApiService.js');
    const apiConfig = validateAPIConfig();

    res.json({
      success: true,
      data: {
        api: {
          configured: apiConfig.configured,
          host: apiConfig.host,
          status: apiConfig.configured ? 'ready' : 'not_configured'
        },
        database: {
          totalProducts: getAllProducts().length,
          status: 'ready'
        },
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('API status check error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to check API status'
    });
  }
};
