const { timingSafeEqual } = require('node:crypto');

// Guards admin-only endpoints (listing all submissions). The key is sent in the
// "x-admin-key" header and compared in constant time to the ADMIN_KEY env var.
module.exports = function adminAuth(req, res, next) {
  const configuredKey = process.env.ADMIN_KEY;

  if (!configuredKey) {
    return res.status(503).json({ message: 'Admin access is not configured on the server.' });
  }

  const provided = Buffer.from(String(req.get('x-admin-key') || ''));
  const expected = Buffer.from(configuredKey);

  const isMatch = provided.length === expected.length && timingSafeEqual(provided, expected);

  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid admin key.' });
  }

  next();
};
