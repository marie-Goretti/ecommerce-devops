require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();

// Middlewares globaux
app.use(helmet());                        // Sécurité HTTP headers
app.use(cors({ origin: 'http://localhost:5173' })); // Autorise le frontend React
app.use(morgan('dev'));                   // Log des requêtes
app.use(express.json());                  // Parse le JSON des requêtes

const { metricsMiddleware, getMetrics } = require('./middlewares/metrics');
app.use(metricsMiddleware);

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));

app.get('/api/metrics', getMetrics);  // En prod, protéger cet endpoint !

// Route de santé (pour Docker healthcheck et AWS)
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date(), env: process.env.NODE_ENV });
});

// Handler d'erreur 404
app.use((req, res) => {
  res.status(404).json({ error: 'Route introuvable' });
});

module.exports = app;