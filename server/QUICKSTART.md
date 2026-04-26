# Quick Start - Real API Integration

## 🚀 5-Minute Setup

### Step 1: Install Dependencies (Already Done ✅)
```bash
cd server
npm install axios
```

### Step 2: Get Your Free API Key

1. Go to: https://rapidapi.com/hub
2. Sign up (free account)
3. Search for: "Real-Time Product Search"
4. Click "Subscribe" → Choose Free Plan (500 requests/month)
5. Copy your API key from the code snippet

### Step 3: Add API Key to .env

Open `server/.env` and replace:
```env
RAPIDAPI_KEY=your_rapidapi_key_here
```

With your actual key:
```env
RAPIDAPI_KEY=paste_your_actual_key_here
```

### Step 4: Start the Server
```bash
npm run dev
```

You should see:
```
🔌 External API Configuration:
   Status: ✅ Configured
   Host: real-time-product-search.p.rapidapi.com
   Key: 32 characters
```

### Step 5: Test It!

**Option A: Use the Browser**
- Open your React app
- Search for any product
- See real results!

**Option B: Use cURL**
```bash
curl http://localhost:5000/api/search?query=iPhone
```

**Option C: Run Tests**
```bash
node examples/testApiIntegration.js
```

---

## 🆓 No API Key? No Problem!

The app works **without an API key** using mock data:

1. Leave `.env` as is (with `your_rapidapi_key_here`)
2. Start the server: `npm run dev`
3. Search products - uses mock database automatically!

You'll see:
```
⚠️  Using mock products as fallback
```

---

## 📋 API Endpoints

| Endpoint | Description | Example |
|----------|-------------|---------|
| `GET /api/search` | Search products | `?query=laptop` |
| `GET /api/compare` | Compare prices | `?query=phone` |
| `GET /api/products` | Get all products | (homepage) |
| `GET /api/status` | Check API status | (no params) |

---

## 🧪 Quick Tests

### Test 1: Check Status
```bash
curl http://localhost:5000/api/status
```

### Test 2: Search Product
```bash
curl http://localhost:5000/api/search?query=shoes
```

### Test 3: Compare Prices
```bash
curl http://localhost:5000/api/compare?query=headphones
```

---

## 📖 Full Documentation

- **API_INTEGRATION.md** - Complete setup guide
- **IMPLEMENTATION_SUMMARY.md** - Architecture & features
- **examples/externalApiExample.js** - Code examples
- **examples/testApiIntegration.js** - Test suite

---

## ❓ Troubleshooting

### "RAPIDAPI_KEY not configured"
- This is normal if you haven't added your key
- App will use mock data automatically ✅

### "API rate limit exceeded"
- You've used all 500 free requests
- Wait for next month or upgrade plan
- App falls back to mock data ✅

### "Invalid API key"
- Check your key in RapidAPI dashboard
- Make sure subscription is active
- Verify key is correctly in `.env`

---

## ✅ Success Checklist

- [ ] Installed axios dependency
- [ ] Got RapidAPI key (optional)
- [ ] Added key to `.env` (optional)
- [ ] Server starts without errors
- [ ] API status shows configured (if key added)
- [ ] Search returns products
- [ ] Tests pass

---

## 🎯 You're Ready!

Your price comparison app now supports:
- ✅ Real product data from APIs
- ✅ Automatic fallback to mock data
- ✅ Complete error handling
- ✅ Clean service layer
- ✅ Production-ready code

**Happy coding!** 🚀
