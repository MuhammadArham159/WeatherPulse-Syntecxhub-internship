const errorHandler = (err, req, res, next) => {
  console.error(`[WeatherPulse Error] ${err.message}`);

  if (err.response) {
    const status = err.response.status;
    if (status === 404) {
      return res.status(404).json({
        success: false,
        error: 'City not found. Please check the name and try again.',
        code: 'CITY_NOT_FOUND',
      });
    }
    if (status === 401) {
      return res.status(401).json({
        success: false,
        error: 'Invalid API key. Contact support.',
        code: 'INVALID_API_KEY',
      });
    }
    if (status === 429) {
      return res.status(429).json({
        success: false,
        error: 'Too many requests. Please slow down.',
        code: 'RATE_LIMITED',
      });
    }
  }

  res.status(500).json({
    success: false,
    error: 'Something went wrong on our end. Please try again.',
    code: 'SERVER_ERROR',
  });
};

module.exports = errorHandler;