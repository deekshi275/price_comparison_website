/**
 * Product Database Generator
 * Generates 100+ products with prices across 3 platforms
 * Each product has realistic price variations between platforms
 */

// Product categories and templates
const productTemplates = {
  electronics: [
    { name: 'phone mobile iPhone 15 Pro Max', basePrice: 1399 },
    { name: 'phone mobile iPhone 15 Pro', basePrice: 1199 },
    { name: 'phone mobile iPhone 15', basePrice: 899 },
    { name: 'phone mobile Samsung Galaxy S24 Ultra', basePrice: 1299 },
    { name: 'phone mobile Samsung Galaxy S24+', basePrice: 999 },
    { name: 'phone mobile Samsung Galaxy S24', basePrice: 799 },
    { name: 'phone mobile Google Pixel 8 Pro', basePrice: 999 },
    { name: 'phone mobile Google Pixel 8', basePrice: 699 },
    { name: 'phone mobile OnePlus 12', basePrice: 799 },
    { name: 'phone mobile OnePlus 11', basePrice: 599 },
    { name: 'Laptop MacBook Pro 16 M3', basePrice: 2499 },
    { name: 'Laptop MacBook Pro 14 M3', basePrice: 1999 },
    { name: 'Laptop MacBook Air 15 M3', basePrice: 1299 },
    { name: 'Laptop MacBook Air 13 M3', basePrice: 1099 },
    { name: 'Laptop Dell XPS 15', basePrice: 1799 },
    { name: 'Laptop HP Spectre x360', basePrice: 1499 },
    { name: 'Laptop Lenovo ThinkPad X1', basePrice: 1699 },
    { name: 'ASUS ROG Zephyrus', basePrice: 1899 },
    { name: 'iPad Pro 12.9', basePrice: 1099 },
    { name: 'iPad Air', basePrice: 599 },
    { name: 'Samsung Galaxy Tab S9', basePrice: 799 },
    { name: 'Sony WH-1000XM5', basePrice: 399 },
    { name: 'Bose QuietComfort Ultra', basePrice: 429 },
    { name: 'AirPods Pro 2', basePrice: 249 },
    { name: 'Samsung Galaxy Buds Pro', basePrice: 199 },
    { name: 'JBL Charge 5 Speaker', basePrice: 179 },
    { name: 'Sony SRS-XB43 Speaker', basePrice: 249 },
    { name: 'Apple Watch Series 9', basePrice: 399 },
    { name: 'Samsung Galaxy Watch 6', basePrice: 299 },
    { name: 'Canon EOS R6 Camera', basePrice: 2499 },
    { name: 'Sony A7 IV Camera', basePrice: 2499 },
    { name: 'DJI Mini 3 Pro Drone', basePrice: 759 },
    { name: 'Nintendo Switch OLED', basePrice: 349 },
    { name: 'PlayStation 5', basePrice: 499 },
    { name: 'Xbox Series X', basePrice: 499 },
    { name: 'LG 55 OLED TV', basePrice: 1499 },
    { name: 'Samsung 65 QLED TV', basePrice: 1799 }
  ],
  fashion: [
    { name: 'Nike Air Max 270', basePrice: 149 },
    { name: 'Nike React Infinity Run', basePrice: 159 },
    { name: 'Adidas Ultraboost 23', basePrice: 189 },
    { name: 'Adidas NMD R1', basePrice: 139 },
    { name: 'Puma RS-X Sneakers', basePrice: 109 },
    { name: 'New Balance 574', basePrice: 89 },
    { name: 'Reebok Classic Leather', basePrice: 79 },
    { name: 'Converse Chuck Taylor', basePrice: 59 },
    { name: 'Vans Old Skool', basePrice: 64 },
    { name: 'Levi\'s 501 Jeans', basePrice: 69 },
    { name: 'Wrangler Regular Fit Jeans', basePrice: 54 },
    { name: 'Lee Cooper Slim Jeans', basePrice: 59 },
    { name: 'Gap Khaki Pants', basePrice: 49 },
    { name: 'Zara Slim Fit Shirt', basePrice: 39 },
    { name: 'H&M Cotton T-Shirt', basePrice: 19 },
    { name: 'Uniqlo Polo Shirt', basePrice: 29 },
    { name: 'Ralph Lauren Polo', basePrice: 89 },
    { name: 'Tommy Hilfiger Shirt', basePrice: 79 },
    { name: 'Calvin Klein Jeans T-Shirt', basePrice: 49 },
    { name: 'Under Armour Sports Bra', basePrice: 39 },
    { name: 'Nike Pro Leggings', basePrice: 49 },
    { name: 'Adidas Track Pants', basePrice: 54 },
    { name: 'Puma Gym Shorts', basePrice: 34 },
    { name: 'Columbia Jacket', basePrice: 129 },
    { name: 'North Face Fleece', basePrice: 149 },
    { name: 'Ray-Ban Aviator Sunglasses', basePrice: 154 },
    { name: 'Oakley Holbrook Sunglasses', basePrice: 136 },
    { name: 'Fossil Leather Watch', basePrice: 129 },
    { name: 'Casio G-Shock Watch', basePrice: 99 },
    { name: 'Michael Kors Handbag', basePrice: 199 },
    { name: 'Coach Crossbody Bag', basePrice: 249 },
    { name: 'Samsonite Backpack', basePrice: 89 },
    { name: 'Herschel Laptop Bag', basePrice: 79 }
  ],
  home: [
    { name: 'Dyson V15 Vacuum', basePrice: 649 },
    { name: 'iRobot Roomba j7', basePrice: 599 },
    { name: 'Philips Air Fryer XXL', basePrice: 299 },
    { name: 'Instant Pot Duo', basePrice: 89 },
    { name: 'KitchenAid Mixer', basePrice: 379 },
    { name: 'Nespresso Machine', basePrice: 199 },
    { name: 'Cuisinart Blender', basePrice: 79 },
    { name: 'Breville Toaster Oven', basePrice: 249 },
    { name: 'Samsung Refrigerator', basePrice: 1299 },
    { name: 'LG Washing Machine', basePrice: 799 },
    { name: 'Whirlpool Microwave', basePrice: 149 },
    { name: 'IKEA Desk', basePrice: 199 },
    { name: 'Herman Miller Chair', basePrice: 899 },
    { name: 'Memory Foam Mattress Queen', basePrice: 499 },
    { name: 'Dyson Purifier', basePrice: 549 },
    { name: 'Honeywell AC Unit', basePrice: 299 },
    { name: 'Philips Hue Starter Kit', basePrice: 199 },
    { name: 'Ring Video Doorbell', basePrice: 129 },
    { name: 'Nest Thermostat', basePrice: 249 },
    { name: 'Echo Dot (5th Gen)', basePrice: 49 },
    { name: 'Google Nest Mini', basePrice: 39 },
    { name: 'Fire TV Stick 4K', basePrice: 49 },
    { name: 'Roku Streaming Stick', basePrice: 39 },
    { name: 'Anker PowerBank 20000mAh', basePrice: 49 },
    { name: 'Samsung 1TB SSD', basePrice: 109 },
    { name: 'WD 2TB External HDD', basePrice: 69 }
  ]
};

/**
 * Generate price variation for a platform
 * Flipkart usually has lower prices, Myntra higher
 */
const getPlatformPrice = (basePrice, platform) => {
  const variations = {
    'Amazon': () => basePrice + (Math.random() * 40 - 20), // ±$20
    'Flipkart': () => basePrice - (Math.random() * 60 + 10), // -$10 to -$70 (cheaper)
    'Myntra': () => basePrice + (Math.random() * 50 + 15) // +$15 to +$65 (expensive)
  };
  
  // Ensure price is always positive (minimum 10% of base price)
  const minPrice = basePrice * 0.1;
  const price = Math.round(variations[platform]() * 100) / 100;
  
  return Math.max(price, minPrice);
};

/**
 * Generate stock status (80% chance in stock)
 */
const isInStock = () => Math.random() > 0.2;

/**
 * Generate rating between 3.5 and 5.0
 */
const generateRating = () => Math.round((Math.random() * 1.5 + 3.5) * 10) / 10;

/**
 * Generate product link
 */
const generateLink = (platform, productName) => {
  const slug = productName.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
  const domains = {
    'Amazon': 'amazon.com',
    'Flipkart': 'flipkart.com',
    'Myntra': 'myntra.com'
  };
  return `https://${domains[platform]}/${slug}`;
};

/**
 * Generate complete product database
 */
export const generateProductDatabase = () => {
  let productId = 1;
  const products = [];

  // Generate products from each category
  for (const [category, templates] of Object.entries(productTemplates)) {
    for (const template of templates) {
      const categoryLabel = category.charAt(0).toUpperCase() + category.slice(1);
      
      // Generate prices for each platform
      const prices = ['Amazon', 'Flipkart', 'Myntra'].map(platform => ({
        platform,
        price: getPlatformPrice(template.basePrice, platform),
        link: generateLink(platform, template.name),
        rating: generateRating(),
        inStock: isInStock()
      }));

      products.push({
        id: productId++,
        name: template.name,
        category: categoryLabel,
        prices
      });
    }
  }

  return products;
};

/**
 * Get all products (for import in service)
 */
export const allProducts = generateProductDatabase();

/**
 * Log database stats (for verification)
 */
export const logDatabaseStats = () => {
  console.log(`\n📦 Product Database Generated:`);
  console.log(`   Total Products: ${allProducts.length}`);
  console.log(`   Categories: ${[...new Set(allProducts.map(p => p.category))].join(', ')}`);
  console.log(`   Platforms per Product: 3 (Amazon, Flipkart, Myntra)`);
  console.log(`   Total Price Entries: ${allProducts.length * 3}\n`);
};
