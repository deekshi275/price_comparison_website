# Price Comparison API Documentation

## Base URL
```
http://localhost:5000/api
```

## Endpoints

### 1. Health Check
**GET** `/api/health`

Check if the API is running.

**Response:**
```json
{
  "status": "OK",
  "message": "Price Comparison API is running",
  "timestamp": "2026-04-26T12:00:00.000Z"
}
```

---

### 2. Search Products
**GET** `/api/search?query=productName`

Search for products by name or category.

**Query Parameters:**
- `query` (required): Search term (product name or category)

**Example Request:**
```
GET /api/search?query=iPhone
```

**Response:**
```json
{
  "success": true,
  "count": 1,
  "query": "iPhone",
  "data": [
    {
      "id": 1,
      "name": "iPhone 15 Pro",
      "category": "Electronics",
      "bestDeal": {
        "platform": "Flipkart",
        "price": 1249.99,
        "link": "https://flipkart.com/iphone-15-pro",
        "savings": 70
      },
      "prices": [
        {
          "platform": "Amazon",
          "price": 1299.99,
          "link": "https://amazon.com/iphone-15-pro",
          "rating": 4.5,
          "inStock": true
        },
        {
          "platform": "Flipkart",
          "price": 1249.99,
          "link": "https://flipkart.com/iphone-15-pro",
          "rating": 4.4,
          "inStock": true
        },
        {
          "platform": "Myntra",
          "price": 1319.99,
          "link": "https://myntra.com/iphone-15-pro",
          "rating": 4.3,
          "inStock": false
        }
      ]
    }
  ]
}
```

---

### 3. Get All Products
**GET** `/api/products`

Retrieve all products with prices from all platforms.

**Response:**
```json
{
  "success": true,
  "count": 6,
  "data": [
    {
      "id": 1,
      "name": "iPhone 15 Pro",
      "category": "Electronics",
      "bestDeal": {
        "platform": "Flipkart",
        "price": 1249.99,
        "link": "https://flipkart.com/iphone-15-pro"
      },
      "prices": [...]
    }
  ]
}
```

---

### 4. Get Product by ID
**GET** `/api/products/:id`

Get detailed information about a specific product.

**Parameters:**
- `id` (required): Product ID

**Example Request:**
```
GET /api/products/1
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "iPhone 15 Pro",
    "category": "Electronics",
    "bestDeal": {
      "platform": "Flipkart",
      "price": 1249.99,
      "link": "https://flipkart.com/iphone-15-pro",
      "rating": 4.4
    },
    "prices": [...]
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Query parameter is required",
  "message": "Please provide a search query (e.g., ?query=iPhone)"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Product not found",
  "message": "No product found with ID: 999"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Something went wrong!",
  "message": "Error details (in development mode)"
}
```

---

## Data Structure

### Product Object
| Field | Type | Description |
|-------|------|-------------|
| id | number | Unique product identifier |
| name | string | Product name |
| category | string | Product category |
| bestDeal | object | Best price deal information |
| prices | array | Array of prices from all platforms |

### Price Object
| Field | Type | Description |
|-------|------|-------------|
| platform | string | Platform name (Amazon, Flipkart, Myntra) |
| price | number | Product price |
| link | string | Purchase link |
| rating | number | Product rating (1-5) |
| inStock | boolean | Availability status |

### Best Deal Object
| Field | Type | Description |
|-------|------|-------------|
| platform | string | Platform with lowest price |
| price | number | Lowest price |
| link | string | Purchase link |
| savings | number | Amount saved vs highest price |
| rating | number | Platform rating |

---

## Available Products

The mock database includes:
1. iPhone 15 Pro (Electronics)
2. Samsung Galaxy S24 Ultra (Electronics)
3. MacBook Air M3 (Laptops)
4. Nike Air Max Shoes (Fashion)
5. Sony WH-1000XM5 Headphones (Electronics)
6. Adidas Running Shoes (Fashion)

---

## Testing with cURL

```bash
# Search for products
curl http://localhost:5000/api/search?query=iPhone

# Get all products
curl http://localhost:5000/api/products

# Get specific product
curl http://localhost:5000/api/products/1

# Health check
curl http://localhost:5000/api/health
```

---

## Notes

- All responses include a `success` field indicating request status
- The `bestDeal` field shows the platform with the lowest available price
- Products with `inStock: false` are excluded from best deal calculations
- Search is case-insensitive and matches both product names and categories
