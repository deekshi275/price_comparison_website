# External API Integration Guide

## Overview
This project now supports **real-time product data** from external APIs with automatic fallback to mock data.

## Setup Instructions

### 1. Get RapidAPI Key

1. Visit [RapidAPI Hub](https://rapidapi.com/hub)
2. Sign up for a free account
3. Subscribe to a product search API (recommended options below)

### 2. Recommended APIs

#### Option A: Real-Time Product Search API
- **API Name**: Real-Time Product Search
- **URL**: https://rapidapi.com/letscrape-6bRBa3QguO5/api/real-time-product-search
- **Free Tier**: 500 requests/month
- **Features**: 
  - Real product data
  - Current prices
  - Product images
  - Ratings and reviews

#### Option B: Shopping Data API
- **API Name**: Shopping Data API
- **URL**: https://rapidapi.com/hub
- **Free Tier**: Varies
- **Features**:
  - Multi-platform prices
  - Product comparisons
  - Historical data

### 3. Configure Environment Variables

Copy `.env.example` to `.env` and add your API key:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pricecomparison
NODE_ENV=development

# RapidAPI Configuration
RAPIDAPI_KEY=your_api_key_here
RAPIDAPI_HOST=real-time-product-search.p.rapidapi.com
```

### 4. Test the Integration

Check API status:
```bash
GET http://localhost:5000/api/status
```

Search for products:
```bash
GET http://localhost:5000/api/search?query=iPhone
```

Compare prices:
```bash
GET http://localhost:5000/api/compare?query=laptop
```

## API Endpoints

### 1. Search Products
```
GET /api/search?query=product_name
```
- Searches using real API
- Falls back to mock data if API fails
- Returns normalized product data

### 2. Compare Prices
```
GET /api/compare?query=product_name
```
- Searches multiple sources
- Aggregates prices from different platforms
- Returns comprehensive comparison

### 3. Get All Products
```
GET /api/products
```
- Returns mock database (for homepage)
- Fast and reliable

### 4. Check API Status
```
GET /api/status
```
- Shows API configuration status
- Database statistics
- System health

## Data Normalization

All API responses are normalized to this format:

```javascript
{
  id: "unique_id",
  name: "Product Name",
  category: "Category",
  prices: [
    {
      platform: "Platform Name",
      price: 99.99,
      link: "https://...",
      rating: 4.5,
      inStock: true
    }
  ],
  bestDeal: {
    platform: "Platform Name",
    price: 99.99,
    link: "https://...",
    savings: 20.00
  }
}
```

## Error Handling

The service layer handles these scenarios:

1. **API Key Missing**: Falls back to mock data
2. **Rate Limit Exceeded**: Returns error with message
3. **Invalid API Key**: Returns authentication error
4. **Network Error**: Uses fallback data
5. **Invalid Response**: Graceful error handling

## Fallback Mechanism

If the external API is unavailable:
- System automatically uses mock data
- Logs warning messages
- Continues to function normally
- No service interruption

## Testing

### Test with Real API
```bash
# Make sure RAPIDAPI_KEY is set in .env
npm run dev
```

### Test Fallback Mode
```bash
# Remove or comment out RAPIDAPI_KEY in .env
npm run dev
# System will use mock data
```

## Monitoring

Check server logs for:
- ✅ Successful API calls
- ❌ API errors
- ⚠️ Fallback activations
- 🔍 Search queries

## Troubleshooting

### Issue: "RAPIDAPI_KEY not configured"
**Solution**: Add your API key to `.env` file

### Issue: "API rate limit exceeded"
**Solution**: 
- Wait for rate limit to reset
- Upgrade your RapidAPI plan
- Use fallback mode

### Issue: "Invalid API key"
**Solution**: 
- Check your API key in RapidAPI dashboard
- Ensure correct key is in `.env`
- Verify subscription is active

## Architecture

```
Client Request
    ↓
Controller (productController.js)
    ↓
Service Layer (productService.js)
    ↓
External API Service (externalApiService.js)
    ↓
RapidAPI / Mock Data
    ↓
Normalized Response
    ↓
Client
```

## Service Layer Structure

- **externalApiService.js**: API integration & data normalization
- **productService.js**: Business logic & fallback handling
- **productController.js**: Request/response handling
- **productRoutes.js**: Route definitions

## Next Steps

1. Get your RapidAPI key
2. Add it to `.env`
3. Test the endpoints
4. Monitor the logs
5. Enjoy real product data! 🚀
