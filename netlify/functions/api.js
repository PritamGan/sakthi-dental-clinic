// Netlify Function entry point. It wraps the Express app so the same API code
// runs locally (backend/src/server.js) and on Netlify without changes.
const serverless = require('serverless-http');
const app = require('../../backend/src/app');

exports.handler = serverless(app);
