# Advanced Features Implementation Guide

## 🎯 Overview

Three advanced features have been implemented for the Price Comparison App:

1. **Price History Tracking** - Track and analyze price changes over time
2. **Wishlist Feature** - Save products for later viewing
3. **Price Drop Alerts** - Get notified when prices drop

---

## 📊 Feature 1: Price History Tracking

### What It Does
- Automatically tracks prices every time products are searched
- Stores historical price data for analysis
- Provides price trends, statistics, and drop percentages

### Database Model
**File:** `models/PriceHistory.js`

```javascript
{
  productId: String,      // Product identifier
  productName: String,    // Product name
  platform: String,       // Amazon, Flipkart, etc.
  price: Number,          // Price at time of tracking
  inStock: Boolean,       // Availability status
  trackedAt: Date         // When price was tracked
}
```

### API Endpoints

#### 1. Get Price History
```http
GET /api/price-history/:productId?platform=Amazon&days=30
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "price": 999.99,
      "trackedAt": "2024-01-20T10:00:00Z",
      "inStock": true
    }
  ]
}
```

#### 2. Get Price Statistics
```http
GET /api/price-history/:productId/stats?platform=Amazon&days=30
```

**Response:**
```json
{
  "success": true,
  "data": {
    "lowest": 899.99,
    "highest": 1099.99,
    "average": 999.99,
    "current": 949.99,
    "count": 15
  }
}
```

#### 3. Get Price Drop Info
```http
GET /api/price-history/:productId/drop?platform=Amazon&days=7
```

**Response:**
```json
{
  "success": true,
  "data": {
    "dropPercentage": 5.5,
    "hasDrop": true,
    "highest": 999.99,
    "current": 944.99,
    "savings": 55.00
  }
}
```

### How It Works

1. **Automatic Tracking**: Every search triggers price tracking
2. **Data Storage**: Prices stored in MongoDB with timestamps
3. **Analysis**: Aggregate queries calculate stats
4. **Trends**: Historical data shows price movements

### Service Functions

```javascript
// Track prices
trackProductPrices(productId, productName, prices)

// Get history
getPriceHistory(productId, platform, days)

// Get statistics
getPriceStatistics(productId, platform, days)

// Get price drop %
getPriceDropPercentage(productId, platform, days)
```

---

## ❤️ Feature 2: Wishlist Feature

### What It Does
- Users can save products to a personal wishlist
- Track price changes for saved items
- Add notes to wishlist items
- View wishlist statistics

### Database Model
**File:** `models/Wishlist.js`

```javascript
{
  userId: String,           // User identifier
  productId: String,        // Product ID
  productName: String,      // Product name
  currentPrice: Number,     // Current price
  priceWhenAdded: Number,   // Price when added
  bestPlatform: String,     // Best platform
  productLink: String,      // Product URL
  notes: String,            // User notes
  isActive: Boolean         // Active status
}
```

### API Endpoints

#### 1. Add to Wishlist
```http
POST /api/wishlist
```

**Request Body:**
```json
{
  "userId": "user123",
  "productId": "prod456",
  "productName": "iPhone 15 Pro",
  "currentPrice": 999.99,
  "bestPlatform": "Amazon",
  "productLink": "https://amazon.com/...",
  "category": "Electronics",
  "notes": "Wait for price drop"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Product added to wishlist",
  "data": { ... }
}
```

#### 2. Get User's Wishlist
```http
GET /api/wishlist?userId=user123
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "productId": "...",
      "productName": "...",
      "currentPrice": 999.99,
      "priceWhenAdded": 1099.99,
      "savings": 100.00
    }
  ]
}
```

#### 3. Check if in Wishlist
```http
GET /api/wishlist/check?userId=user123&productId=prod456
```

**Response:**
```json
{
  "success": true,
  "data": {
    "inWishlist": true
  }
}
```

#### 4. Remove from Wishlist
```http
DELETE /api/wishlist/:productId?userId=user123
```

#### 5. Get Wishlist Statistics
```http
GET /api/wishlist/stats?userId=user123
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalItems": 5,
    "totalPrice": 4999.95,
    "totalSaved": 250.00,
    "averagePrice": 999.99
  }
}
```

#### 6. Update Notes
```http
PATCH /api/wishlist/:productId/notes
```

**Request Body:**
```json
{
  "userId": "user123",
  "notes": "Buy during sale"
}
```

#### 7. Clear Wishlist
```http
DELETE /api/wishlist/clear?userId=user123
```

### Service Functions

```javascript
// Add product
addToWishlist(wishlistData)

// Remove product
removeFromWishlist(userId, productId)

// Get wishlist
getUserWishlist(userId)

// Check if exists
isInWishlist(userId, productId)

// Update notes
updateWishlistNotes(userId, productId, notes)

// Get stats
getWishlistStats(userId)

// Clear all
clearWishlist(userId)
```

---

## 🔔 Feature 3: Price Drop Alerts

### What It Does
- Users set target prices for products
- System automatically checks prices during searches
- Alerts trigger when price drops to target
- Ready for email/push notification integration

### Database Model
**File:** `models/PriceAlert.js`

```javascript
{
  userId: String,           // User identifier
  productId: String,        // Product ID
  productName: String,      // Product name
  targetPrice: Number,      // Desired price
  currentPrice: Number,     // Price when alert created
  platform: String,         // Platform or "Any"
  isActive: Boolean,        // Alert active status
  isTriggered: Boolean,     // Whether alert fired
  triggeredAt: Date,        // When alert triggered
  triggeredPrice: Number,   // Price that triggered alert
  notificationEmail: String,// Email for notifications
  expiresAt: Date           // Alert expiration (90 days)
}
```

### API Endpoints

#### 1. Create Price Alert
```http
POST /api/price-alerts
```

**Request Body:**
```json
{
  "userId": "user123",
  "productId": "prod456",
  "productName": "iPhone 15 Pro",
  "targetPrice": 899.99,
  "currentPrice": 999.99,
  "platform": "Amazon",
  "notificationEmail": "user@email.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Price alert created successfully",
  "data": { ... }
}
```

#### 2. Get User's Alerts
```http
GET /api/price-alerts?userId=user123
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "productName": "iPhone 15 Pro",
      "targetPrice": 899.99,
      "currentPrice": 999.99,
      "isActive": true,
      "isTriggered": false
    }
  ]
}
```

#### 3. Delete Alert
```http
DELETE /api/price-alerts/:alertId?userId=user123
```

#### 4. Update Alert Target Price
```http
PATCH /api/price-alerts/:alertId
```

**Request Body:**
```json
{
  "userId": "user123",
  "targetPrice": 849.99
}
```

#### 5. Get Alert Statistics
```http
GET /api/price-alerts/stats?userId=user123
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalAlerts": 10,
    "activeAlerts": 7,
    "triggeredAlerts": 2,
    "expiredAlerts": 1
  }
}
```

#### 6. Trigger Alerts (Testing)
```http
POST /api/price-alerts/trigger
```

**Request Body:**
```json
{
  "productId": "prod456",
  "newPrice": 899.99
}
```

#### 7. Clean Expired Alerts
```http
POST /api/price-alerts/clean
```

### Service Functions

```javascript
// Create alert
createPriceAlert(alertData)

// Check and trigger
checkAndTriggerAlerts(productId, newPrice)

// Get user alerts
getUserAlerts(userId)

// Delete alert
deletePriceAlert(userId, alertId)

// Update target
updateAlertTargetPrice(userId, alertId, newTargetPrice)

// Get stats
getAlertStats(userId)

// Clean expired
cleanExpiredAlerts()
```

---

## 🔄 Automatic Integration

### Price Tracking & Alerts on Search

Every time a user searches for products:

1. **Prices are tracked automatically**
   ```javascript
   trackProductPrices(product.id, product.name, product.prices)
   ```

2. **Alerts are checked automatically**
   ```javascript
   checkAndTriggerAlerts(product.id, bestPrice)
   ```

3. **Console logs show activity**
   ```
   📊 Price history updated for all products
   🔔 Triggered 2 price alerts
   ```

---

## 📁 File Structure

```
server/
├── models/
│   ├── PriceHistory.js      # Price history schema
│   ├── Wishlist.js          # Wishlist schema
│   └── PriceAlert.js        # Price alert schema
│
├── services/
│   ├── priceHistoryService.js   # History tracking logic
│   ├── wishlistService.js       # Wishlist operations
│   └── priceAlertService.js     # Alert management
│
├── controllers/
│   ├── priceHistoryController.js  # History endpoints
│   ├── wishlistController.js      # Wishlist endpoints
│   └── priceAlertController.js    # Alert endpoints
│
├── routes/
│   ├── priceHistoryRoutes.js  # History routes
│   ├── wishlistRoutes.js      # Wishlist routes
│   └── priceAlertRoutes.js    # Alert routes
│
└── index.js                   # Main server (routes integrated)
```

---

## 🧪 Testing Examples

### Test Price History
```bash
# Get price history
curl http://localhost:5000/api/price-history/prod123?platform=Amazon&days=30

# Get statistics
curl http://localhost:5000/api/price-history/prod123/stats?platform=Amazon&days=30

# Get price drop
curl http://localhost:5000/api/price-history/prod123/drop?platform=Amazon&days=7
```

### Test Wishlist
```bash
# Add to wishlist
curl -X POST http://localhost:5000/api/wishlist \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "productId": "prod456",
    "productName": "iPhone 15",
    "currentPrice": 999.99,
    "bestPlatform": "Amazon",
    "productLink": "https://amazon.com/..."
  }'

# Get wishlist
curl http://localhost:5000/api/wishlist?userId=user123

# Check if in wishlist
curl http://localhost:5000/api/wishlist/check?userId=user123&productId=prod456
```

### Test Price Alerts
```bash
# Create alert
curl -X POST http://localhost:5000/api/price-alerts \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "productId": "prod456",
    "productName": "iPhone 15",
    "targetPrice": 899.99,
    "currentPrice": 999.99,
    "platform": "Amazon"
  }'

# Get alerts
curl http://localhost:5000/api/price-alerts?userId=user123

# Trigger alerts (test)
curl -X POST http://localhost:5000/api/price-alerts/trigger \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "prod456",
    "newPrice": 899.99
  }'
```

---

## 🚀 Next Steps for Production

### 1. Email Notifications
```javascript
// In priceAlertService.js - checkAndTriggerAlerts()
import nodemailer from 'nodemailer';

// Send email when alert triggers
await sendEmail({
  to: alert.notificationEmail,
  subject: `Price Drop Alert: ${alert.productName}`,
  text: `Price dropped to $${newPrice}!`
});
```

### 2. Frontend Integration
```javascript
// React components needed:
- WishlistButton.jsx      // Add/remove from wishlist
- WishlistPage.jsx        // Display user's wishlist
- PriceHistoryChart.jsx   // Show price trend chart
- PriceAlertForm.jsx      // Create price alerts
- AlertBadge.jsx          // Show triggered alerts
```

### 3. Scheduled Tasks
```javascript
// Clean old data periodically
cron.schedule('0 0 * * 0', async () => {
  await cleanOldPriceHistory(180);  // Clean 6-month-old data
  await cleanExpiredAlerts();        // Clean expired alerts
});
```

### 4. Caching
```javascript
// Cache frequently accessed data
import cacheManager from 'cache-manager';

const cache = await cacheManager.caching({
  store: 'memory',
  ttl: 3600 // 1 hour
});
```

---

## ✅ Features Summary

| Feature | Status | Auto-Track | API Ready |
|---------|--------|------------|-----------|
| Price History | ✅ Complete | ✅ Yes | ✅ Yes |
| Wishlist | ✅ Complete | ❌ Manual | ✅ Yes |
| Price Alerts | ✅ Complete | ✅ Yes | ✅ Yes |

---

## 🎉 Ready to Use!

All three features are:
- ✅ Fully implemented
- ✅ Database models created
- ✅ Services with business logic
- ✅ Controllers with error handling
- ✅ Routes registered
- ✅ Automatic price tracking
- ✅ Automatic alert checking
- ✅ Production-ready structure

**Start testing the endpoints!** 🚀
