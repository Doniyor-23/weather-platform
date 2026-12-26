# Havo — weather platform 

Telegram bot (Telegraf) + single-page website (React, Vite, Tailwind) sharing one Express backend. Data: Open-Meteo forecast, geocoding and air-quality APIs (no key needed).

## Requirements
Node.js 22+, MongoDB (bot only), a Telegram bot token, a Gemini API key (tips only).

## Get the keys
- **Telegram:** message @BotFather, send /newbot, copy the token.
- **Gemini:** open https://aistudio.google.com/apikey, sign in, choose "Create API key".
- **MongoDB:** run it locally (`mongodb://127.0.0.1:27017/weather-platform`), or create a MongoDB Atlas cluster, add a database user, allow your server IP under Network Access, and copy the `mongodb+srv://` connection string (add `/weather-platform` before the `?`).

## Install and run
    cp .env.example .env
    cd backend && npm install && npm run dev      # API and Telegram bot, port 4000
    cd frontend && npm install && npm run dev     # second terminal: http://localhost:5173

The Telegram bot starts with the backend; look for "Telegram bot started", then send /start. Without a token or MongoDB only the website API runs.

## Environment variables
| Name | Where | Purpose |
|---|---|---|
| PORT | backend | API port (default 4000) |
| MONGODB_URI, TELEGRAM_BOT_TOKEN | backend | Bot and user storage |
| GEMINI_API_KEY, GEMINI_MODEL | backend | Tips (default model gemini-3.5-flash-lite) |
| CORS_ORIGIN | backend | Allowed frontend origin(s) |
| TRUST_PROXY | backend | 1 behind one reverse proxy |
| VITE_API_URL | frontend | Public backend URL, read at build time |

Never put keys in a `VITE_` variable: those are visible in the browser.

## Deployment
**Backend** (Render, Railway, Fly.io, VPS): root directory `backend`, build `npm ci`, start `npm start`. Set the backend variables in the host's dashboard. Run exactly one always-on instance, because the bot uses long polling; hosts that sleep will stop the bot. Check `/api/health`.

**Frontend** (Vercel, Netlify, any static host): root directory `frontend`, build `npm run build`, output `dist`, set `VITE_API_URL=https://your-backend.example.com`. Then set the backend's `CORS_ORIGIN` to the frontend URL and restart.

**Single server alternative:** build the frontend with an empty `VITE_API_URL`, then start the backend; it serves `frontend/dist`.

## API
- GET /api/health
- GET /api/cities?q=Tashkent
- GET /api/forecast?lat=41.3&lon=69.24

## Recommendations
"💡 Qisqacha tavsiya" calls Gemini only when pressed, using the data saved with that message (kept 7 days). One tip per message; 8 per user per 10 minutes. Sentences containing numbers are removed.

Open-Meteo's free API is for non-commercial use; check its terms before commercial launch.
