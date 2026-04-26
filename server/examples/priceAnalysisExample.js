/**
 * ========================================
 * PRICE ANALYSIS UTILITY - Simple Example
 * ========================================
 * 
 * This file shows how to use the analyzePrices() function
 * Run with: node examples/priceAnalysisExample.js
 */

import { analyzePrices } from '../utils/priceAnalyzer.js';

// Sample product data
const products = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    category: 'Electronics',
    prices: [
      { platform: 'Amazon', price: 1299.99, inStock: true },
      { platform: 'Flipkart', price: 1249.99, inStock: true },
      { platform: 'Myntra', price: 1319.99, inStock: false }
    ]
  },
  {
    id: 2,
    name: 'Nike Air Max',
    category: 'Fashion',
    prices: [
      { platform: 'Amazon', price: 129.99, inStock: true },
      { platform: 'Flipkart', price: 119.99, inStock: true },
      { platform: 'Myntra', price: 139.99, inStock: true }
    ]
  },
  {
    id: 3,
    name: 'MacBook Air M3',
    category: 'Laptops',
    prices: [
      { platform: 'Amazon', price: 1099.99, inStock: true },
      { platform: 'Flipkart', price: 1089.99, inStock: true },
      { platform: 'Myntra', price: 1149.99, inStock: true }
    ]
  }
];

// Run the analysis
const result = analyzePrices(products);

// Display results in a readable format
console.log('╔════════════════════════════════════════════════════════╗');
console.log('║          PRICE ANALYSIS RESULTS                        ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

// 1. Lowest Price Product
console.log('🏆 LOWEST PRICE PRODUCT:');
console.log(`   Product: ${result.lowest.product.name}`);
console.log(`   Price: $${result.lowest.price}`);
console.log(`   Best Platform: ${result.lowest.platform.platform}\n`);

// 2. Highest Price Product
console.log('💰 HIGHEST PRICE PRODUCT:');
console.log(`   Product: ${result.highest.product.name}`);
console.log(`   Price: $${result.highest.price}`);
console.log(`   Highest at: ${result.highest.platform.platform}\n`);

// 3. All Products Analysis
console.log('📊 ALL PRODUCTS ANALYSIS:');
console.log('─'.repeat(60));

result.all.forEach((product, index) => {
  console.log(`\n${index + 1}. ${product.name} (${product.category})`);
  console.log(`   ├─ Lowest Price: $${product.lowestPrice}`);
  console.log(`   ├─ Highest Price: $${product.highestPrice}`);
  console.log(`   ├─ You Save: $${product.priceDifference.toFixed(2)}`);
  console.log(`   ├─ Best Deal: ${product.bestDeal.platform} ($${product.bestDeal.price})`);
  console.log(`   └─ Available: ${product.availablePlatforms}/${product.totalPlatforms} platforms`);
});

console.log('\n' + '═'.repeat(60));
console.log(`Total Products Analyzed: ${result.count}`);
console.log('═'.repeat(60));
