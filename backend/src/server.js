require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await connectDB();
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('Could not connect to MongoDB:', err.message);
    process.exit(1);
  }

  const server = app.listen(PORT, () => {
    console.log(`API server running at http://localhost:${PORT}`);
  });

  // Close the HTTP server and database connection cleanly when stopped (Ctrl + C).
  const shutdown = () => {
    server.close(async () => {
      try {
        await require('mongoose').connection.close();
      } finally {
        process.exit(0);
      }
    });
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start();
