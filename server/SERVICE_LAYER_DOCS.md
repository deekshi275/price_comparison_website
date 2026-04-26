# Service Layer Documentation

## Overview

The service layer provides a clean, modular architecture for handling product data from both external APIs and local mock databases.

---

## Service Architecture

```
┌─────────────────────────────────────────┐
│         External API Service            │
│    (externalApiService.js)              │
│    - RapidAPI integration               │
│    - Data normalization                 │
│    - Error handling                     │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│          Product Service                │
│    (productService.js)                  │
│    - Business logic                     │
│    - Fallback mechanism                 │
│    - Data aggregation                   │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│           Controller                    │
│    (productController.js)               │
│    - Request/Response handling          │
│    - Validation                         │
│    - Error formatting                   │
└─────────────────────────────────────────┘
```

---

## 1. External API Service

**File:** `services/externalApiService.js`

### Purpose
Handles all communication with external product APIs (RapidAPI).

### Exports

#### `searchProductsFromAPI(query, limit)`
Search for products using RapidAPI.

**Parameters:**
- `query` (string): Search term
- `limit` (number): Max results (default: 20)

**Returns:** `Array<Object>` - Normalized products

**Throws:**
- Error if API key missing
- Error if rate limit exceeded
- Error if authentication fails

**Example:**
```javascript
import { searchProductsFromAPI } from './services/externalApiService.js';

const products = await searchProductsFromAPI('iPhone 15', 10);
console.log(products[0].name); // "Apple iPhone 15 Pro"
```

---

#### `getProductDetails(productId)`
Get details for a specific product.

**Parameters:**
- `productId` (string): Product ID or search term

**Returns:** `Object|null` - Product details

**Example:**
```javascript
const product = await getProductDetails('macbook-pro');
if (product) {
  console.log(product.prices[0].price);
}
```

---

#### `comparePricesAcrossPlatforms(query)`
Search multiple sources for comprehensive price comparison.

**Parameters:**
- `query` (string): Product to search

**Returns:** `Array<Object>` - Products from multiple sources

**Example:**
```javascript
const products = await comparePricesAcrossPlatforms('laptop');
console.log(`Found ${products.length} products`);
```

---

#### `searchProductsWithFallback(query, useFallback)`
Search with automatic fallback to mock data.

**Parameters:**
- `query` (string): Search term
- `useFallback` (boolean): Enable fallback (default: true)

**Returns:** `Array<Object>` - Products from API or mock

**Example:**
```javascript
// Will use mock data if API fails
const products = await searchProductsWithFallback('shoes', true);
```

---

#### `validateAPIConfig()`
Check if API configuration is valid.

**Returns:** `Object`
```javascript
{
  configured: true,
  host: 'real-time-product-search.p.rapidapi.com',
  keyLength: '32 characters'
}
```

**Example:**
```javascript
const config = validateAPIConfig();
if (!config.configured) {
  console.log('Please add RAPIDAPI_KEY to .env');
}
```

---

### Data Normalization

All API responses are normalized to this format:

```javascript
{
  id: "string",           // Unique identifier
  name: "string",         // Product name
  category: "string",     // Product category
  prices: [               // Array of price objects
    {
      platform: "string", // Platform name (e.g., "Amazon")
      price: 99.99,      // Number (float)
      link: "string",    // Product URL
      rating: 4.5,       // Number (nullable)
      inStock: true      // Boolean
    }
  ],
  bestDeal: {             // Best price object
    platform: "string",
    price: 99.99,
    link: "string",
    savings: 20.00
  }
}
```

---

### Error Handling

The service handles these error cases:

| Error Type | Status Code | Action |
|------------|-------------|--------|
| Missing API Key | N/A | Throw error with message |
| Rate Limit | 429 | Throw error |
| Invalid Key | 403 | Throw error |
| Network Error | N/A | Catch and rethrow |
| Invalid Response | N/A | Return empty array |

---

## 2. Product Service

**File:** `services/productService.js`

### Purpose
Business logic layer that coordinates between external API and mock database.

### Exports

#### `searchProducts(query)` (Async)
Search for products with automatic fallback.

**Flow:**
1. If query is empty → return mock products
2. Try external API
3. If API fails → fallback to mock data
4. Return normalized products

**Parameters:**
- `query` (string): Search term

**Returns:** `Promise<Array>` - Products

**Example:**
```javascript
import { searchProducts } from './services/productService.js';

const products = await searchProducts('iPhone');
console.log(`Found ${products.length} products`);
```

---

#### `getAllProducts()`
Get all products from mock database (for homepage).

**Returns:** `Array` - All mock products

**Example:**
```javascript
const allProducts = getAllProducts();
console.log(`Total: ${allProducts.length} products`);
```

---

#### `searchWithPriceComparison(query)` (Async)
Search with multi-source price comparison.

**Parameters:**
- `query` (string): Product to search

**Returns:** `Promise<Array>` - Products with comparisons

**Example:**
```javascript
const products = await searchWithPriceComparison('laptop');
// Products aggregated from multiple searches
```

---

#### `getProductById(id)`
Get single product by ID from mock database.

**Parameters:**
- `id` (number): Product ID

**Returns:** `Object|null` - Product or null

**Example:**
```javascript
const product = getProductById(1);
if (product) {
  console.log(product.name);
}
```

---

#### `getBestDeal(prices)`
Find the lowest price from a list of platform prices.

**Parameters:**
- `prices` (Array): Array of price objects

**Returns:** `Object|null` - Best deal object

**Example:**
```javascript
const bestDeal = getBestDeal(product.prices);
console.log(`Best price: $${bestDeal.price} at ${bestDeal.platform}`);
```

---

#### `analyzeAllPrices()`
Analyze all products in the database.

**Returns:** `Object` - Price analysis

**Example:**
```javascript
const analysis = analyzeAllPrices();
console.log(analysis.lowest);
console.log(analysis.highest);
```

---

### Fallback Mechanism

```javascript
export const searchProducts = async (query) => {
  if (!query) {
    return mockProducts; // Homepage
  }

  try {
    // Try real API first
    const apiProducts = await searchProductsWithFallback(query, true);
    return apiProducts;
  } catch (error) {
    // Fallback to mock data
    const filteredProducts = mockProducts.filter(/* ... */);
    return filteredProducts;
  }
};
```

---

## Usage Patterns

### Pattern 1: Basic Search
```javascript
import { searchProducts } from './services/productService.js';

const products = await searchProducts('iPhone 15');
// Uses API if configured, otherwise mock data
```

### Pattern 2: Force API Usage
```javascript
import { searchProductsFromAPI } from './services/externalApiService.js';

try {
  const products = await searchProductsFromAPI('iPhone', 10);
  // Real API data only
} catch (error) {
  // Handle error
}
```

### Pattern 3: Price Comparison
```javascript
import { searchWithPriceComparison } from './services/productService.js';

const products = await searchWithPriceComparison('laptop');
// Aggregated from multiple searches
```

### Pattern 4: Check Configuration
```javascript
import { validateAPIConfig } from './services/externalApiService.js';

const config = validateAPIConfig();
if (config.configured) {
  console.log('API ready!');
} else {
  console.log('Using mock data');
}
```

---

## Best Practices

### ✅ DO:
- Always use `await` with async functions
- Handle errors with try-catch
- Use fallback for production reliability
- Log important operations
- Validate API configuration on startup

### ❌ DON'T:
- Don't mix sync and async patterns
- Don't ignore error messages
- Don't hardcode API keys
- Don't skip validation
- Don't return raw API responses

---

## Testing

### Unit Test Example
```javascript
import { searchProductsFromAPI } from '../services/externalApiService.js';

describe('External API Service', () => {
  it('should search products', async () => {
    const products = await searchProductsFromAPI('iPhone', 5);
    expect(products).toBeArray();
    expect(products.length).toBeLessThanOrEqual(5);
  });

  it('should validate config', () => {
    const config = validateAPIConfig();
    expect(config).toHaveProperty('configured');
  });
});
```

---

## Configuration

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `RAPIDAPI_KEY` | No* | Your RapidAPI key |
| `RAPIDAPI_HOST` | No | API host URL |

*Required for real API, optional for mock mode

---

## Logging

The service logs important events:

```javascript
// On startup
🔌 External API Configuration:
   Status: ✅ Configured
   Host: real-time-product-search.p.rapidapi.com
   Key: 32 characters

// On search
🔍 Searching for: "iPhone 15"
✅ Found 20 products from API

// On fallback
⚠️  Using 5 mock products as fallback
```

---

## Performance

### Optimizations:
- ✅ Axios connection pooling
- ✅ 10-second timeout
- ✅ Concurrent search support
- ✅ Deduplication logic
- ✅ Minimal data transformation

### Rate Limits:
- Free tier: 500 requests/month
- Monitor usage in RapidAPI dashboard
- Implement caching if needed

---

## Migration Guide

### From Mock to Real API

**Before (Mock Only):**
```javascript
const products = searchProducts(query); // Sync
```

**After (Real API):**
```javascript
const products = await searchProducts(query); // Async
```

**Changes Required:**
1. Make controller functions async
2. Add `await` to service calls
3. Handle promise rejections
4. Test with and without API key

---

## Support

- **Documentation:** See `API_INTEGRATION.md`
- **Examples:** See `examples/externalApiExample.js`
- **Tests:** See `examples/testApiIntegration.js`
- **Quick Start:** See `QUICKSTART.md`

---

**Service layer is production-ready!** 🚀
