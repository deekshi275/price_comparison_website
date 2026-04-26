import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

/**
 * External Product API Service
 * Integrates with RapidAPI for real product data
 * Uses multiple API sources for price comparison
 */

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST || 'amazon-scraper23.p.rapidapi.com';

/**
 * Axios instance for RapidAPI
 */
const rapidApiClient = axios.create({
  baseURL: 'https://amazon-scraper23.p.rapidapi.com',
  timeout: 10000,
  headers: {
    'X-RapidAPI-Key': RAPIDAPI_KEY,
    'X-RapidAPI-Host': RAPIDAPI_HOST
  }
});

/**
 * Normalize product data from API response
 * Converts API format to our standard format
 * 
 * @param {Object} apiProduct - Raw product from API
 * @param {string} platform - Platform name
 * @returns {Object} - Normalized product
 */
const normalizeProduct = (apiProduct, platform = 'Multi-Platform') => {
  return {
    id: apiProduct.asin || apiProduct.product_id || Math.random().toString(36).substr(2, 9),
    name: apiProduct.title || apiProduct.product_title || 'Unknown Product',
    category: apiProduct.category || apiProduct.product_category || 'General',
    prices: [
      {
        platform: platform,
        price: parseFloat(apiProduct.price || apiProduct.product_price) || 0,
        link: apiProduct.url || apiProduct.product_url || '#',
        rating: parseFloat(apiProduct.rating || apiProduct.product_rating) || null,
        inStock: apiProduct.availability === 'in_stock' || 
                 apiProduct.product_availability === 'true' ||
                 apiProduct.inStock === true ||
                 true // Default to in stock if not specified
      }
    ],
    bestDeal: {
      platform: platform,
      price: parseFloat(apiProduct.price || apiProduct.product_price) || 0,
      link: apiProduct.url || apiProduct.product_url || '#',
      savings: 0
    }
  };
};

/**
 * Search products using Amazon Scraper API
 * 
 * @param {string} query - Search query
 * @param {number} limit - Number of results (default: 20)
 * @returns {Array} - Array of normalized products
 */
export const searchProductsFromAPI = async (query, limit = 20) => {
  try {
    if (!RAPIDAPI_KEY) {
      throw new Error('RAPIDAPI_KEY not configured. Please add it to .env file');
    }

    const response = await rapidApiClient.get('/amazon/search', {
      params: {
        searchQuery: query,
        country: 'US'
      }
    });

    if (!response.data || !response.data.products) {
      return [];
    }

    // Normalize all products
    const products = response.data.products
      .slice(0, limit)
      .map(product => normalizeProduct(product, 'Amazon'));

    return products;

  } catch (error) {
    console.error('RapidAPI Search Error:', error.response?.data || error.message);
    
    // Handle specific error cases
    if (error.response?.status === 429) {
      throw new Error('API rate limit exceeded. Please try again later.');
    }
    
    if (error.response?.status === 403) {
      throw new Error('Invalid API key. Please check your RAPIDAPI_KEY in .env');
    }
    
    throw new Error(`Failed to fetch products: ${error.message}`);
  }
};

/**
 * Get product details by searching for specific product
 * 
 * @param {string} productId - Product identifier or search term
 * @returns {Object|null} - Product details or null
 */
export const getProductDetails = async (productId) => {
  try {
    const products = await searchProductsFromAPI(productId, 1);
    return products.length > 0 ? products[0] : null;
  } catch (error) {
    console.error('Get Product Details Error:', error.message);
    throw error;
  }
};

/**
 * Compare prices across multiple searches
 * Searches the same product with different terms to get varied results
 * 
 * @param {string} query - Base search query
 * @returns {Array} - Products from multiple searches
 */
export const comparePricesAcrossPlatforms = async (query) => {
  try {
    // Perform multiple searches to get varied results
    const searchTerms = [
      query,
      `${query} buy`,
      `${query} price`
    ];

    const allProducts = [];
    const seen = new Set();

    for (const term of searchTerms) {
      try {
        const products = await searchProductsFromAPI(term, 10);
        
        // Deduplicate products
        products.forEach(product => {
          if (!seen.has(product.name.toLowerCase())) {
            seen.add(product.name.toLowerCase());
            allProducts.push(product);
          }
        });
      } catch (error) {
        console.warn(`Search failed for "${term}":`, error.message);
        continue;
      }
    }

    return allProducts;

  } catch (error) {
    console.error('Price Comparison Error:', error.message);
    throw error;
  }
};

/**
 * Fallback to mock data if API fails
 * 
 * @param {string} query - Search query
 * @returns {Array} - Mock products
 */
const getFallbackProducts = (query) => {
  console.warn('⚠️  Using fallback mock data due to API error');
  
  return [
    {
      id: 'fallback-1',
      name: `${query} - Premium Edition`,
      category: 'Electronics',
      prices: [
        {
          platform: 'Amazon',
          price: 129.99,
          link: 'https://amazon.com',
          rating: 4.5,
          inStock: true
        },
        {
          platform: 'Flipkart',
          price: 119.99,
          link: 'https://flipkart.com',
          rating: 4.3,
          inStock: true
        },
        {
          platform: 'Myntra',
          price: 139.99,
          link: 'https://myntra.com',
          rating: 4.2,
          inStock: true
        }
      ],
      bestDeal: {
        platform: 'Flipkart',
        price: 119.99,
        link: 'https://flipkart.com',
        savings: 20.00
      }
    },
    {
      id: 'fallback-2',
      name: `${query} - Pro Model`,
      category: 'Electronics',
      prices: [
        {
          platform: 'Amazon',
          price: 199.99,
          link: 'https://amazon.com',
          rating: 4.7,
          inStock: true
        },
        {
          platform: 'Flipkart',
          price: 189.99,
          link: 'https://flipkart.com',
          rating: 4.6,
          inStock: true
        },
        {
          platform: 'Myntra',
          price: 209.99,
          link: 'https://myntra.com',
          rating: 4.4,
          inStock: false
        }
      ],
      bestDeal: {
        platform: 'Flipkart',
        price: 189.99,
        link: 'https://flipkart.com',
        savings: 20.00
      }
    },
    {
      id: 'fallback-3',
      name: `${query} - Ultra Version`,
      category: 'Electronics',
      prices: [
        {
          platform: 'Amazon',
          price: 249.99,
          link: 'https://amazon.com',
          rating: 4.8,
          inStock: true
        },
        {
          platform: 'Flipkart',
          price: 239.99,
          link: 'https://flipkart.com',
          rating: 4.7,
          inStock: true
        },
        {
          platform: 'Myntra',
          price: 259.99,
          link: 'https://myntra.com',
          rating: 4.5,
          inStock: true
        }
      ],
      bestDeal: {
        platform: 'Flipkart',
        price: 239.99,
        link: 'https://flipkart.com',
        savings: 20.00
      }
    },
    {
      id: 'fallback-4',
      name: `${query} - Budget Friendly`,
      category: 'Electronics',
      prices: [
        {
          platform: 'Amazon',
          price: 79.99,
          link: 'https://amazon.com',
          rating: 4.2,
          inStock: true
        },
        {
          platform: 'Flipkart',
          price: 69.99,
          link: 'https://flipkart.com',
          rating: 4.0,
          inStock: true
        },
        {
          platform: 'Myntra',
          price: 89.99,
          link: 'https://myntra.com',
          rating: 3.9,
          inStock: true
        }
      ],
      bestDeal: {
        platform: 'Flipkart',
        price: 69.99,
        link: 'https://flipkart.com',
        savings: 20.00
      }
    }
  ];
};

/**
 * Search with fallback mechanism
 * Tries API first, falls back to mock data on failure
 * 
 * @param {string} query - Search query
 * @param {boolean} useFallback - Whether to use fallback on error
 * @returns {Array} - Products from API or fallback
 */
export const searchProductsWithFallback = async (query, useFallback = true) => {
  try {
    const products = await searchProductsFromAPI(query);
    return products;
  } catch (error) {
    if (useFallback) {
      return getFallbackProducts(query);
    }
    throw error;
  }
};

/**
 * Validate API configuration
 * Checks if required environment variables are set
 * 
 * @returns {Object} - Validation result
 */
export const validateAPIConfig = () => {
  return {
    configured: !!RAPIDAPI_KEY,
    host: RAPIDAPI_HOST,
    keyLength: RAPIDAPI_KEY ? `${RAPIDAPI_KEY.length} characters` : 'Not set'
  };
};
