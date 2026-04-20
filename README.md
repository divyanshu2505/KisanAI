# KisanAI 🌾

Smart Farming Assistant — AI-powered super-app for Indian farmers.

## Features

- 🤖 **AI Sahayak** — Chat with AI for crop disease detection, soil analysis, mandi prices & irrigation planning
- 🌦️ **Weather Intelligence** — Live weather forecasts with farming-specific risk signals
- 📈 **Mandi Bhav** — Real-time market prices for crops across mandis
- 💰 **Finance Tracker** — Income/expense tracking with AI harvest forecast
- 💧 **Sinchai Control** — Irrigation zone management with AI-recommended schedules
- 📸 **Disease Detection** — Upload crop photos for instant AI diagnosis
- 🧪 **Soil Analysis** — NPK, pH, moisture analysis with fertilizer recommendations

## Tech Stack

- **Frontend:** React 18 + Vite
- **Backend:** Express.js + MongoDB Atlas
- **AI:** Anthropic Claude API (via backend proxy)
- **Weather:** Open-Meteo API
- **Styling:** Vanilla CSS with mobile-first design system

## Getting Started

```bash
# Install dependencies
npm install
cd server && npm install && cd ..

# Copy env files
cp .env.example .env
cp server/.env.example server/.env

# Add your API keys in server/.env
# ANTHROPIC_API_KEY=your-key-here
# MONGODB_URI=your-mongodb-uri

# Start development
npm run dev           # Frontend (port 5173)
npm run dev:server    # Backend (port 5000)
```

## Project Structure

```
├── src/
│   ├── agents/          # AI agent + tool definitions
│   ├── components/      # React UI components
│   ├── context/         # Global state (AppContext)
│   ├── hooks/           # Custom hooks (useAI, useFinance)
│   ├── screens/         # Screen components
│   ├── services/        # API service layers
│   └── styles.css       # Full design system
├── server/
│   └── src/
│       ├── routes/      # Express API routes
│       ├── db.js        # MongoDB connection
│       └── index.js     # Server entry point
└── index.html
```

## License

MIT
