import { analyzePrices } from '../utils/priceAnalyzer.js';
import { allProducts as mockProducts } from '../data/productDatabase.js';
import { logDatabaseStats } from '../data/productDatabase.js';
import { 
  searchProductsFromAPI, 
  comparePricesAcrossPlatforms,
  searchProductsWithFallback,
  validateAPIConfig
} from './externalApiService.js';
import { trackProductPrices } from './priceHistoryService.js';
import { checkAndTriggerAlerts } from './priceAlertService.js';

// Log database stats on server start
logDatabaseStats();

// Log API configuration status
const apiConfig = validateAPIConfig();
console.log('\n🔌 External API Configuration:');
console.log(`   Status: ${apiConfig.configured ? '✅ Configured' : '❌ Not configured'}`);
console.log(`   Host: ${apiConfig.host}`);
console.log(`   Key: ${apiConfig.keyLength}\n`);

/**
 * Search products by query string
 * Uses real API with fallback to mock data
 * @param {string} query - Search term
 * @returns {Array} - Array of matching products with prices
 */
export const searchProducts = async (query) => {
  if (!query || query.trim() === '') {
    // Return mock products for empty query (homepage)
    return mockProducts;
  }

  try {
    // Try real API first
    console.log(`\n🔍 Searching for: "${query}"`);
    const apiProducts = await searchProductsWithFallback(query, true);
    
    console.log(`✅ Found ${apiProducts.length} products from API`);
    
    // Track prices for all returned products (non-blocking)
    if (apiProducts.length > 0) {
      setImmediate(async () => {
        try {
          const trackingPromises = apiProducts.map(product => 
            trackProductPrices(product.id, product.name, product.prices)
          );
          
          await Promise.all(trackingPromises);
          console.log('📊 Price history updated for all products');
          
          // Check if any price alerts should be triggered
          const alertPromises = apiProducts.map(product => {
            const bestPrice = Math.min(...product.prices.map(p => p.price));
            return checkAndTriggerAlerts(product.id, bestPrice);
          });
          
          const triggeredResults = await Promise.all(alertPromises);
          const totalTriggered = triggeredResults.flat().length;
          if (totalTriggered > 0) {
            console.log(`🔔 Triggered ${totalTriggered} price alerts`);
          }
        } catch (err) {
          console.warn('Warning: Price tracking failed:', err.message);
        }
      });
    }
    
    return apiProducts;
  } catch (error) {
    console.error('❌ Search failed:', error.message);
    
    // Fallback to mock data if API fails
    const searchTerm = query.toLowerCase().trim();
    const filteredProducts = mockProducts.filter(product => 
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm)
    );
    
    console.log(`⚠️  Using ${filteredProducts.length} mock products as fallback`);
    return filteredProducts;
  }
};

/**
 * Get single product by ID
 * @param {number} id - Product ID
 * @returns {Object|null} - Product object or null
 */
export const getProductById = (id) => {
  return mockProducts.find(product => product.id === parseInt(id)) || null;
};

/**
 * Get all products
 * Returns mock products for homepage display
 * @returns {Array} - All products
 */
export const getAllProducts = () => {
  return mockProducts;
};

/**
 * Search products with real-time price comparison
 * @param {string} query - Search term
 * @returns {Array} - Products with compared prices
 */
export const searchWithPriceComparison = async (query) => {
  try {
    console.log(`\n💰 Comparing prices for: "${query}"`);
    const products = await comparePricesAcrossPlatforms(query);
    console.log(`✅ Found ${products.length} products with price comparison`);
    return products;
  } catch (error) {
    console.error('❌ Price comparison failed:', error.message);
    throw error;
  }
};

/**
 * Get total product count
 * @returns {number} - Total number of products
 */
export const getProductCount = () => {
  return mockProducts.length;
};

/**
 * Get best deal for a product (lowest price)
 * @param {Array} prices - Array of platform prices
 * @returns {Object} - Best deal information
 */
export const getBestDeal = (prices) => {
  if (!prices || prices.length === 0) return null;
  
  const availablePrices = prices.filter(p => p.inStock);
  if (availablePrices.length === 0) return null;
  
  const bestDeal = availablePrices.reduce((min, current) => 
    current.price < min.price ? current : min
  );
  
  return bestDeal;
};

/**
 * Analyze all product prices
 * @returns {Object} - Price analysis with lowest, highest, and all products
 */
export const analyzeAllPrices = () => {
  return analyzePrices(mockProducts);
};
