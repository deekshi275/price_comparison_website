/**
 * External API Service Usage Examples
 * Demonstrates how to use the real product search API
 */

import {
  searchProductsFromAPI,
  getProductDetails,
  comparePricesAcrossPlatforms,
  searchProductsWithFallback,
  validateAPIConfig
} from '../services/externalApiService.js';

/**
 * Example 1: Basic Product Search
 */
const exampleBasicSearch = async () => {
  console.log('\n=== Example 1: Basic Product Search ===\n');
  
  try {
    const products = await searchProductsFromAPI('iPhone 15', 5);
    console.log(`Found ${products.length} products:`);
    products.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.prices[0].price}`);
    });
  } catch (error) {
    console.error('Search failed:', error.message);
  }
};

/**
 * Example 2: Product Details
 */
const exampleProductDetails = async () => {
  console.log('\n=== Example 2: Product Details ===\n');
  
  try {
    const product = await getProductDetails('MacBook Pro M3');
    if (product) {
      console.log('Product:', product.name);
      console.log('Category:', product.category);
      console.log('Price:', `$${product.prices[0].price}`);
      console.log('Rating:', product.prices[0].rating);
      console.log('Link:', product.prices[0].link);
    }
  } catch (error) {
    console.error('Failed to get details:', error.message);
  }
};

/**
 * Example 3: Price Comparison
 */
const examplePriceComparison = async () => {
  console.log('\n=== Example 3: Price Comparison ===\n');
  
  try {
    const products = await comparePricesAcrossPlatforms('Samsung Galaxy S24');
    console.log(`Found ${products.length} products with price comparison:`);
    
    products.slice(0, 3).forEach((product, index) => {
      console.log(`\n${index + 1}. ${product.name}`);
      product.prices.forEach(price => {
        console.log(`   - ${price.platform}: $${price.price}`);
      });
    });
  } catch (error) {
    console.error('Price comparison failed:', error.message);
  }
};

/**
 * Example 4: Search with Fallback
 */
const exampleSearchWithFallback = async () => {
  console.log('\n=== Example 4: Search with Fallback ===\n');
  
  try {
    // This will use API if available, otherwise mock data
    const products = await searchProductsWithFallback('Nike Air Max');
    console.log(`Found ${products.length} products (API or fallback):`);
    products.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.prices[0].price}`);
    });
  } catch (error) {
    console.error('Search failed:', error.message);
  }
};

/**
 * Example 5: Validate API Configuration
 */
const exampleValidateConfig = () => {
  console.log('\n=== Example 5: Validate API Configuration ===\n');
  
  const config = validateAPIConfig();
  console.log('API Configuration:');
  console.log('- Configured:', config.configured ? 'Yes ✅' : 'No ❌');
  console.log('- Host:', config.host);
  console.log('- Key Length:', config.keyLength);
};

/**
 * Example 6: Error Handling
 */
const exampleErrorHandling = async () => {
  console.log('\n=== Example 6: Error Handling ===\n');
  
  try {
    // This will fail gracefully if API is not configured
    const products = await searchProductsFromAPI('test product');
    console.log('Success:', products.length, 'products found');
  } catch (error) {
    console.log('Error caught:', error.message);
    console.log('This is expected if API key is not configured');
  }
};

/**
 * Run all examples
 */
const runAllExamples = async () => {
  console.log('🚀 External API Service Examples\n');
  
  // Example 5 doesn't need async
  exampleValidateConfig();
  
  // Run async examples sequentially
  await exampleBasicSearch();
  await exampleProductDetails();
  await examplePriceComparison();
  await exampleSearchWithFallback();
  await exampleErrorHandling();
  
  console.log('\n✅ All examples completed!\n');
};

// Run examples if this file is executed directly
if (process.argv[1] && process.argv[1].includes('externalApiExample.js')) {
  runAllExamples().catch(console.error);
}

export {
  exampleBasicSearch,
  exampleProductDetails,
  examplePriceComparison,
  exampleSearchWithFallback,
  exampleValidateConfig,
  exampleErrorHandling,
  runAllExamples
};
