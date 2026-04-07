const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const weatherRoutes = require('./routes/weather');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  methods: ['GET'],
  allowedHeaders: ['Content-Type'],
}));

app.use(express.json());

// ─── Request logger (dev only) ────────────────
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// ─── Routes ───────────────────────────────────
app.use('/api/weather', weatherRoutes);

// ─── Health Check ─────────────────────────────
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'WeatherPulse Backend',
    timestamp: new Date().toISOString(),
  });
});

// ─── 404 Handler ──────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Route ${req.originalUrl} not found`,
    code: 'NOT_FOUND',
  });
});

// ─── Global Error Handler ─────────────────────
app.use(errorHandler);

// ─── Start Server ─────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🌤️  WeatherPulse backend running on http://localhost:${PORT}`);
  console.log(`📡  Health check: http://localhost:${PORT}/health`);
  console.log(`🔑  API key loaded: ${process.env.OPENWEATHER_API_KEY ? 'YES' : 'NO — check your .env'}\n`);
});