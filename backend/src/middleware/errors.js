function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.path}` });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  // Malformed JSON sent by the client.
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: 'Malformed JSON in request body.' });
  }

  // Body larger than the express.json() limit.
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ message: 'Request body is too large.' });
  }

  console.error('Unhandled API error:', err);
  res.status(500).json({ message: 'Something went wrong on our side. Please try again later.' });
}

module.exports = { notFound, errorHandler };
