/**
 * Custom error handling middleware
 */

// 404 — Not Found
exports.notFound = (req, res, next) => {
  res.status(404).render('404');
};

// General error handler
exports.errorHandler = (err, req, res, next) => {
  console.error('💥 Server Error:', err.stack);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).render('error', {
    message: err.message || 'Something went wrong',
    statusCode,
  });
};
