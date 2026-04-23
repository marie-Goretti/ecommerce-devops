// Compteurs simples en mémoire
const metrics = {
  requestsTotal: 0,
  requestsByRoute: {},
  errorsByStatus: {},
  responseTimes: []
};

// Middleware qui enregistre chaque requête
const metricsMiddleware = (req, res, next) => {
  const start = Date.now();
  metrics.requestsTotal++;

  // Quand la réponse est envoyée
  res.on('finish', () => {
    const duration = Date.now() - start;
    const route = `${req.method} ${req.route?.path || req.path}`;
    
    metrics.requestsByRoute[route] = (metrics.requestsByRoute[route] || 0) + 1;
    metrics.responseTimes.push(duration);
    
    if (res.statusCode >= 400) {
      metrics.errorsByStatus[res.statusCode] = (metrics.errorsByStatus[res.statusCode] || 0) + 1;
    }

    // Garder uniquement les 1000 derniers temps de réponse
    if (metrics.responseTimes.length > 1000) {
      metrics.responseTimes.shift();
    }
  });

  next();
};

// Endpoint pour exposer les métriques
const getMetrics = (req, res) => {
  const avgResponseTime = metrics.responseTimes.length > 0
    ? metrics.responseTimes.reduce((a, b) => a + b, 0) / metrics.responseTimes.length
    : 0;

  res.json({
    requestsTotal: metrics.requestsTotal,
    requestsByRoute: metrics.requestsByRoute,
    errorsByStatus: metrics.errorsByStatus,
    avgResponseTimeMs: Math.round(avgResponseTime),
    timestamp: new Date()
  });
};

module.exports = { metricsMiddleware, getMetrics };