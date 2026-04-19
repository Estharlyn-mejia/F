const errorHandler = (err, req, res, next) => {
  console.error('❌ ERROR REAL:', err);

  res.status(500).json({
    error: err.message,
    code: err.code
  });
};

module.exports = errorHandler;