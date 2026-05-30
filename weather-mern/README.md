# 🌤️ Skye — MERN Weather App

A beautiful, fully responsive weather application built with the **MERN stack** (MongoDB, Express, React, Node.js), powered by the **Open-Meteo API** (100% free, no API key required).

---

## ✨ Features

| Feature | Details |
|---|---|
| 🔍 City Search | Search any city worldwide with autocomplete history |
| 📍 GPS Location | One-tap current location detection |
| 🌡️ °C / °F Toggle | Switch units instantly |
| ☁️ Current Weather | Temp, feels like, humidity, wind, pressure, visibility |
| ⏱️ 24-Hour Forecast | Scrollable hourly strip with precipitation probability |
| 📅 7-Day Forecast | Daily high/low, conditions, UV index, rain chance |
| 🕐 Search History | MongoDB-backed recent searches (last 8) |
| ⚡ Server Cache | 10-minute server-side caching to reduce API calls |
| 📱 Fully Responsive | Works perfectly on mobile, tablet, and desktop |
| 🎨 Dynamic Themes | Background adapts to weather conditions & time of day |

---

## 🗂️ Project Structure

```
weather-mern/
├── package.json              ← Root (runs both with concurrently)
├── server/
│   ├── index.js              ← Express server entry point
│   ├── .env.example          ← Copy to .env
│   ├── routes/
│   │   ├── weather.js        ← Weather API routes
│   │   └── search.js         ← Search history routes
│   ├── controllers/
│   │   ├── weatherController.js  ← Open-Meteo fetch + caching
│   │   └── searchController.js   ← MongoDB CRUD
│   └── models/
│       └── SearchHistory.js  ← Mongoose schema
└── client/
    ├── public/index.html
    └── src/
        ├── App.js
        ├── index.js
        ├── index.css          ← Global design tokens + animations
        ├── context/
        │   └── WeatherContext.js  ← Global state (React Context)
        ├── hooks/
        │   └── useGeolocation.js
        ├── utils/
        │   ├── api.js          ← Axios calls to backend
        │   └── weather.js      ← Formatting helpers
        ├── components/
        │   ├── SearchBar       ← Search + history dropdown
        │   ├── HeroCard        ← Main temp display
        │   ├── StatsGrid       ← 8 weather stats
        │   ├── HourlyForecast  ← Scrollable 24h strip
        │   ├── DailyForecast   ← 7-day list
        │   └── LoadingSkeleton ← Shimmer loading state
        └── pages/
            └── Home.js         ← Main page layout
```

---

## 🚀 Quick Start

### 1. Clone & install dependencies

```bash
# Install root deps
npm install

# Install server deps
cd server && npm install

# Install client deps
cd ../client && npm install
```

### 2. Configure environment

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```env
PORT=5000
CLIENT_URL=http://localhost:3000

# Optional: MongoDB Atlas for search history
# Free at https://cloud.mongodb.com
MONGO_URI=mongodb://localhost:27017/weatherapp
```

> **Note**: Open-Meteo is completely free and requires **no API key**!

### 3. Run in development

```bash
# From root — runs both server + client
npm run dev
```

Or run separately:
```bash
# Terminal 1 — Backend (port 5000)
cd server && npm run dev

# Terminal 2 — Frontend (port 3000)
cd client && npm start
```

Open **http://localhost:3000** 🎉

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/weather/city?name=Chennai` | Get weather by city name |
| GET | `/api/weather/coords?lat=13.08&lon=80.27` | Get weather by coordinates |
| GET | `/api/search/history` | Get recent search history |
| POST | `/api/search/save` | Save a search entry |
| DELETE | `/api/search/clear` | Clear all history |
| GET | `/api/health` | Server health check |

---

## 🌐 External APIs Used

- **[Open-Meteo Weather API](https://api.open-meteo.com)** — Current, hourly & daily forecasts
- **[Open-Meteo Geocoding API](https://geocoding-api.open-meteo.com)** — City search & reverse geocoding

Both are **free**, **open-source**, and require **no registration**.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Context API, CSS3 |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB + Mongoose |
| **HTTP** | Axios |
| **Caching** | node-cache (server-side, 10min TTL) |
| **Rate Limiting** | express-rate-limit |
| **Dev Tools** | nodemon, concurrently |
| **Fonts** | Fraunces + Outfit (Google Fonts) |

---

## 📦 Build for Production

```bash
# Build React app
cd client && npm run build

# Serve from Express (add this to server/index.js)
# app.use(express.static(path.join(__dirname, '../client/build')));
```

---

## 🌍 Deploy

- **Frontend**: Vercel, Netlify, or serve via Express
- **Backend**: Railway, Render, Heroku, or any Node.js host
- **Database**: MongoDB Atlas (free tier)

---

## 📄 License

MIT — free to use and modify.
