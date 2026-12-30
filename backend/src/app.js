const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const { rateLimit } = require('express-rate-limit');
const mongoose = require('mongoose');

const contactRoutes = require('./routes/contact');
const sanitizeBody = require('./middleware/sanitizeBody');
const { notFound, errorHandler } = require('./middleware/errors');

const app = express();

// The app runs behind proxies (Vite dev server, Netlify). This lets Express read
// the real client IP for rate limiting instead of the proxy's address.
app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors(corsOptions()));
app.use(express.json({ limit: '20kb' }));
app.use(sanitizeBody);

// Basic abuse protection: max 20 requests per IP every 15 minutes on the API.
app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    keyGenerator: (req) => req.headers['x-nf-client-connection-ip'] || req.ip || 'unknown',
    validate: { xForwardedForHeader: false },
    handler: (_req, res) => {
      res.status(429).json({ message: 'Too many requests. Please try again in a few minutes.' });
    },
  })
);

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    time: new Date().toISOString(),
  });
});

app.use('/api/contact', contactRoutes);

app.use(notFound);
app.use(errorHandler);

function corsOptions() {
  // CLIENT_URL is a comma separated list of allowed front-end URLs.
  const allowed = (process.env.CLIENT_URL || 'http://localhost:5173')
    .split(',')
    .map((url) => url.trim())
    .filter(Boolean);

  return {
    origin(origin, callback) {
      // No Origin header = same-origin request, curl, or server-to-server call.
      if (!origin) return callback(null, true);
      const isListed = allowed.includes(origin);
      const isNetlifyPreview = /^https:\/\/[\w-]+\.netlify\.app$/.test(origin);
      callback(null, isListed || isNetlifyPreview);
    },
  };
}

module.exports = app;
