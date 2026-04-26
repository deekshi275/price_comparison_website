# 💰 Price Comparison Web App

A full-stack web application for comparing prices across multiple stores, built with React, Node.js, and Express.

## 📁 Project Structure

```
pricecomparison/
├── client/                  # React Frontend (Vite)
│   ├── src/
│   │   ├── App.jsx         # Main application component
│   │   ├── App.css         # App styles
│   │   ├── main.jsx        # Entry point
│   │   └── index.css       # Global styles
│   ├── index.html          # HTML template
│   ├── vite.config.js      # Vite configuration
│   └── package.json        # Frontend dependencies
├── server/                  # Node.js Backend (Express)
│   ├── index.js            # Server entry point
│   ├── .env.example        # Environment variables template
│   └── package.json        # Backend dependencies
├── package.json            # Root package.json
└── README.md               # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (optional, for future database integration)

### Installation

**Option 1: Install all dependencies at once**
```bash
npm run install-all
```

**Option 2: Install manually**
```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install
cd ..

# Install client dependencies
cd client
npm install
cd ..
```

### Development

**Run both frontend and backend together:**
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend app on `http://localhost:3000`

**Run separately:**

Backend only:
```bash
npm run dev:server
```

Frontend only:
```bash
npm run dev:client
```

### Environment Setup

1. Navigate to the server folder:
```bash
cd server
```

2. Copy the environment template:
```bash
copy .env.example .env
```

3. Update `.env` with your configuration (optional for now):
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pricecomparison
NODE_ENV=development
```

## 📡 API Endpoints

### Current Endpoints

- `GET /api/health` - Health check
- `GET /api/products` - Get all products with prices

### Example Response

```json
[
  {
    "id": 1,
    "name": "Laptop Pro 15",
    "category": "Electronics",
    "prices": [
      { "store": "Amazon", "price": 1299.99, "url": "https://amazon.com" },
      { "store": "Best Buy", "price": 1349.99, "url": "https://bestbuy.com" }
    ]
  }
]
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **CSS3** - Styling with modern features

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables
- **Mongoose** - MongoDB ODM (ready for integration)

## 📝 Features

- ✅ Responsive design
- ✅ Real-time price comparison
- ✅ Best deal highlighting
- ✅ Direct links to stores
- ✅ Clean, modern UI
- ✅ Error handling
- ✅ Loading states
- ✅ Proxy configuration for API calls

## 🔮 Future Enhancements

- [ ] MongoDB integration for persistent data
- [ ] User authentication
- [ ] Product search and filtering
- [ ] Price history tracking
- [ ] Price drop alerts
- [ ] Admin dashboard
- [ ] Product categories
- [ ] User reviews and ratings

## 🖼️ Project Photos / Screenshots

Use this section to add hosted image links from your repo or image host.

### How to add photos
- Upload images to a folder like `assets/screenshots/`
- Use markdown image syntax: `![Title](assets/screenshots/your-image.png)`
- Keep image names simple, for example: `home-page.png`, `search-results.png`

### Screenshot 01 - Homepage
![Homepage](assets/screenshots/screenshot-01-homepage.png)

## 📖 Scripts Reference

| Command | Description |
|---------|-------------|
| `npm run install-all` | Install all dependencies (root + client + server) |
| `npm run dev` | Run both frontend and backend in development mode |
| `npm run dev:server` | Run backend only |
| `npm run dev:client` | Run frontend only |
| `npm run build` | Build frontend for production |

## 🤝 Contributing

Feel free to fork this project and submit pull requests!

## 📄 License

MIT License - feel free to use this project for learning or personal use.

---

Happy coding! 🎉

### Screenshot 02 - Placeholder
![Screenshot 02](assets/screenshots/screenshot-02.png)

### Screenshot 03 - Placeholder
![Screenshot 03](assets/screenshots/screenshot-03.png)

### Screenshot 04 - Placeholder
![Screenshot 04](assets/screenshots/screenshot-04.png)

### Screenshot 05 - Placeholder
![Screenshot 05](assets/screenshots/screenshot-05.png)

### Screenshot 06 - Placeholder
![Screenshot 06](assets/screenshots/screenshot-06.png)

### Screenshot 07 - Placeholder
![Screenshot 07](assets/screenshots/screenshot-07.png)

### Screenshot 08 - Placeholder
![Screenshot 08](assets/screenshots/screenshot-08.png)

### Screenshot 09 - Placeholder
![Screenshot 09](assets/screenshots/screenshot-09.png)

### Screenshot 10 - Placeholder
![Screenshot 10](assets/screenshots/screenshot-10.png)

### Screenshot 11 - Placeholder
![Screenshot 11](assets/screenshots/screenshot-11.png)

### Screenshot 12 - Placeholder
![Screenshot 12](assets/screenshots/screenshot-12.png)

### Screenshot 13 - Placeholder
![Screenshot 13](assets/screenshots/screenshot-13.png)

### Screenshot 14 - Placeholder
![Screenshot 14](assets/screenshots/screenshot-14.png)

### Screenshot 15 - Placeholder
![Screenshot 15](assets/screenshots/screenshot-15.png)

### Screenshot 16 - Placeholder
![Screenshot 16](assets/screenshots/screenshot-16.png)

### Screenshot 17 - Placeholder
![Screenshot 17](assets/screenshots/screenshot-17.png)

### Screenshot 18 - Placeholder
![Screenshot 18](assets/screenshots/screenshot-18.png)

### Screenshot 19 - Placeholder
![Screenshot 19](assets/screenshots/screenshot-19.png)

### Screenshot 20 - Placeholder
![Screenshot 20](assets/screenshots/screenshot-20.png)
