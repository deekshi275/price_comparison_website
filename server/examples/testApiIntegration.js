/**
 * API Integration Test Script
 * Tests the external API integration and fallback mechanism
 */

import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';

/**
 * Test 1: Check API Status
 */
const testAPIStatus = async () => {
  console.log('\n📋 Test 1: Check API Status');
  console.log('─'.repeat(50));
  
  try {
    const response = await axios.get(`${BASE_URL}/status`);
    console.log('✅ Status check successful');
    console.log('API Configured:', response.data.data.api.configured);
    console.log('API Status:', response.data.data.api.status);
    console.log('Database Products:', response.data.data.database.totalProducts);
    return true;
  } catch (error) {
    console.error('❌ Status check failed:', error.message);
    return false;
  }
};

/**
 * Test 2: Search Products (Real API or Fallback)
 */
const testSearchProducts = async () => {
  console.log('\n📋 Test 2: Search Products');
  console.log('─'.repeat(50));
  
  try {
    const response = await axios.get(`${BASE_URL}/search`, {
      params: { query: 'iPhone 15' }
    });
    
    console.log('✅ Search successful');
    console.log('Products Found:', response.data.count);
    console.log('Query:', response.data.query);
    
    if (response.data.data.length > 0) {
      const product = response.data.data[0];
      console.log('\nFirst Product:');
      console.log('  Name:', product.name);
      console.log('  Category:', product.category);
      console.log('  Best Price:', product.bestDeal ? `$${product.bestDeal.price}` : 'N/A');
      console.log('  Platforms:', product.prices.length);
    }
    
    return true;
  } catch (error) {
    console.error('❌ Search failed:', error.message);
    return false;
  }
};

/**
 * Test 3: Get All Products (Mock Data)
 */
const testGetAllProducts = async () => {
  console.log('\n📋 Test 3: Get All Products (Homepage)');
  console.log('─'.repeat(50));
  
  try {
    const response = await axios.get(`${BASE_URL}/products`);
    
    console.log('✅ Products retrieved successfully');
    console.log('Total Products:', response.data.count);
    console.log('Showing first 12 products for homepage');
    
    return true;
  } catch (error) {
    console.error('❌ Get products failed:', error.message);
    return false;
  }
};

/**
 * Test 4: Price Comparison
 */
const testPriceComparison = async () => {
  console.log('\n📋 Test 4: Price Comparison');
  console.log('─'.repeat(50));
  
  try {
    const response = await axios.get(`${BASE_URL}/compare`, {
      params: { query: 'laptop' }
    });
    
    console.log('✅ Price comparison successful');
    console.log('Products Compared:', response.data.count);
    
    return true;
  } catch (error) {
    console.error('❌ Price comparison failed:', error.message);
    return false;
  }
};

/**
 * Test 5: Error Handling - Empty Query
 */
const testErrorHandling = async () => {
  console.log('\n📋 Test 5: Error Handling (Empty Query)');
  console.log('─'.repeat(50));
  
  try {
    await axios.get(`${BASE_URL}/search`, {
      params: { query: '' }
    });
    console.log('❌ Should have returned error');
    return false;
  } catch (error) {
    if (error.response && error.response.status === 400) {
      console.log('✅ Error handling works correctly');
      console.log('Error Message:', error.response.data.message);
      return true;
    } else {
      console.error('❌ Unexpected error:', error.message);
      return false;
    }
  }
};

/**
 * Test 6: Data Normalization
 */
const testDataNormalization = async () => {
  console.log('\n📋 Test 6: Data Normalization');
  console.log('─'.repeat(50));
  
  try {
    const response = await axios.get(`${BASE_URL}/search`, {
      params: { query: 'shoes' }
    });
    
    const product = response.data.data[0];
    
    // Check required fields
    const hasRequiredFields = 
      product.id &&
      product.name &&
      product.category &&
      product.prices &&
      product.prices.length > 0;
    
    // Check price object structure
    const price = product.prices[0];
    const hasPriceFields = 
      price.platform &&
      typeof price.price === 'number' &&
      price.link &&
      typeof price.inStock === 'boolean';
    
    if (hasRequiredFields && hasPriceFields) {
      console.log('✅ Data normalization correct');
      console.log('Required Fields: Present');
      console.log('Price Structure: Valid');
      console.log('Data Types: Correct');
      return true;
    } else {
      console.error('❌ Data normalization incomplete');
      return false;
    }
  } catch (error) {
    console.error('❌ Normalization test failed:', error.message);
    return false;
  }
};

/**
 * Run all tests
 */
const runTests = async () => {
  console.log('🧪 API Integration Tests');
  console.log('═'.repeat(50));
  console.log(`Starting tests at: ${new Date().toLocaleString()}`);
  
  const results = {
    'API Status': await testAPIStatus(),
    'Search Products': await testSearchProducts(),
    'Get All Products': await testGetAllProducts(),
    'Price Comparison': await testPriceComparison(),
    'Error Handling': await testErrorHandling(),
    'Data Normalization': await testDataNormalization()
  };
  
  // Summary
  console.log('\n📊 Test Summary');
  console.log('═'.repeat(50));
  
  let passed = 0;
  let failed = 0;
  
  for (const [test, result] of Object.entries(results)) {
    const status = result ? '✅ PASS' : '❌ FAIL';
    console.log(`${status} - ${test}`);
    if (result) passed++;
    else failed++;
  }
  
  console.log('\n' + '─'.repeat(50));
  console.log(`Total: ${passed + failed} | Passed: ${passed} | Failed: ${failed}`);
  console.log('═'.repeat(50));
  
  if (failed === 0) {
    console.log('\n🎉 All tests passed!\n');
  } else {
    console.log(`\n⚠️  ${failed} test(s) failed. Check the output above.\n`);
  }
};

// Run tests
runTests().catch(error => {
  console.error('\n💥 Test runner failed:', error.message);
  console.error('Make sure the server is running: npm run dev\n');
});
