const mongoose = require('mongoose');

// The connection is cached globally so that serverless environments (Netlify
// Functions) reuse one open connection across warm invocations instead of
// opening a new one on every request.
let cached = global.__sdcMongo;
if (!cached) {
  cached = global.__sdcMongo = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is not set. Add it to your .env file (see .env.example).');
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 8000,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null; // allow the next request to retry
    throw err;
  }

  return cached.conn;
}

module.exports = connectDB;
