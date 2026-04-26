/**
 * Analyzes product prices to find lowest, highest, and complete product list
 * 
 * @param {Array} products - Array of product objects with prices
 * @returns {Object} Object containing lowest, highest, and all products
 * 
 * Logic:
 * 1. Find the best (lowest) deal for each product
 * 2. Compare all products to find the absolute lowest and highest prices
 * 3. Return complete analysis with all relevant data
 */
export const analyzePrices = (products) => {
  // Validate input
  if (!Array.isArray(products) || products.length === 0) {
    return {
      lowest: null,
      highest: null,
      all: [],
      count: 0
    };
  }

  // Helper function to get the lowest price for a single product
  const getLowestPrice = (product) => {
    if (!product.prices || product.prices.length === 0) return Infinity;
    
    // Filter only in-stock items and find minimum price
    const availablePrices = product.prices
      .filter(price => price.inStock)
      .map(price => price.price);
    
    return availablePrices.length > 0 ? Math.min(...availablePrices) : Infinity;
  };

  // Helper function to get the highest price for a single product
  const getHighestPrice = (product) => {
    if (!product.prices || product.prices.length === 0) return -Infinity;
    
    // Find maximum price across all platforms
    const allPrices = product.prices.map(price => price.price);
    return Math.max(...allPrices);
  };

  // Find product with the absolute lowest price
  const lowestPriceProduct = products.reduce((lowest, current) => {
    const currentLowest = getLowestPrice(current);
    const lowestLowest = getLowestPrice(lowest);
    
    return currentLowest < lowestLowest ? current : lowest;
  }, products[0]);

  // Find product with the absolute highest price
  const highestPriceProduct = products.reduce((highest, current) => {
    const currentHighest = getHighestPrice(current);
    const highestHighest = getHighestPrice(highest);
    
    return currentHighest > highestHighest ? current : highest;
  }, products[0]);

  // Build enriched product list with analysis
  const allProductsAnalyzed = products.map(product => {
    const lowestPrice = getLowestPrice(product);
    const highestPrice = getHighestPrice(product);
    const priceDifference = highestPrice - lowestPrice;
    
    // Find which platform has the best deal
    const bestDeal = product.prices
      .filter(p => p.inStock)
      .reduce((best, current) => current.price < best.price ? current : best, product.prices[0]);
    
    // Find which platform has the highest price
    const worstDeal = product.prices.reduce((worst, current) => 
      current.price > worst.price ? current : worst, product.prices[0]);

    return {
      id: product.id,
      name: product.name,
      category: product.category,
      lowestPrice: lowestPrice === Infinity ? null : lowestPrice,
      highestPrice: highestPrice === -Infinity ? null : highestPrice,
      priceDifference: priceDifference === Infinity ? null : priceDifference,
      bestDeal: bestDeal || null,
      worstDeal: worstDeal || null,
      totalPlatforms: product.prices.length,
      availablePlatforms: product.prices.filter(p => p.inStock).length
    };
  });

  return {
    lowest: {
      product: lowestPriceProduct,
      price: getLowestPrice(lowestPriceProduct),
      platform: lowestPriceProduct.prices
        .filter(p => p.inStock)
        .reduce((min, current) => current.price < min.price ? current : min, lowestPriceProduct.prices[0])
    },
    highest: {
      product: highestPriceProduct,
      price: getHighestPrice(highestPriceProduct),
      platform: highestPriceProduct.prices
        .reduce((max, current) => current.price > max.price ? current : max, highestPriceProduct.prices[0])
    },
    all: allProductsAnalyzed,
    count: products.length
  };
};

/**
 * Simple usage examples and test cases
 */
export const runPriceAnalysisTests = () => {
  console.log('=== Price Analysis Utility Tests ===\n');

  // Sample test data
  const testProducts = [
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
      name: 'Nike Shoes',
      category: 'Fashion',
      prices: [
        { platform: 'Amazon', price: 129.99, inStock: true },
        { platform: 'Flipkart', price: 119.99, inStock: true },
        { platform: 'Myntra', price: 139.99, inStock: true }
      ]
    }
  ];

  // Run analysis
  const analysis = analyzePrices(testProducts);

  console.log('Lowest Price Product:');
  console.log(`  ${analysis.lowest.product.name} - $${analysis.lowest.price}`);
  console.log(`  Best at: ${analysis.lowest.platform.platform}\n`);

  console.log('Highest Price Product:');
  console.log(`  ${analysis.highest.product.name} - $${analysis.highest.price}`);
  console.log(`  Highest at: ${analysis.highest.platform.platform}\n`);

  console.log('All Products Analysis:');
  analysis.all.forEach(product => {
    console.log(`  ${product.name}:`);
    console.log(`    Lowest: $${product.lowestPrice} | Highest: $${product.highestPrice}`);
    console.log(`    Savings: $${product.priceDifference}`);
    console.log(`    Available on ${product.availablePlatforms}/${product.totalPlatforms} platforms\n`);
  });
};
