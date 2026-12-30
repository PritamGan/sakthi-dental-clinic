// Rejects request bodies whose keys look like NoSQL operators, for example
// { "email": { "$ne": null } } or { "name": "x", "$where": "..." }.
// Field values are validated separately by express-validator.
const UNSAFE_KEY = /^\$|\./;

module.exports = function sanitizeBody(req, res, next) {
  if (req.body && typeof req.body === 'object') {
    // Check the top level and one level nested, e.g. { "name": { "$ne": null } }
    const hasUnsafeKey = Object.entries(req.body).some(
      ([key, value]) =>
        UNSAFE_KEY.test(key) ||
        (value && typeof value === 'object' && Object.keys(value).some((nested) => UNSAFE_KEY.test(nested)))
    );
    if (hasUnsafeKey) {
      return res.status(400).json({ message: 'Invalid request data.' });
    }
  }
  next();
};
