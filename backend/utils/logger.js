/**
 * Simple Logger Utility
 * 
 * Provides structured logging with different levels for the application.
 * In production, consider using a more robust logging solution like Winston or Bunyan.
 */

const logger = {
  /**
   * Log informational messages
   */
  info: (message, meta = {}) => {
    const timestamp = new Date().toISOString();
    console.log(JSON.stringify({
      timestamp,
      level: 'info',
      message,
      ...meta
    }));
  },

  /**
   * Log warning messages
   */
  warn: (message, meta = {}) => {
    const timestamp = new Date().toISOString();
    console.warn(JSON.stringify({
      timestamp,
      level: 'warn',
      message,
      ...meta
    }));
  },

  /**
   * Log error messages
   */
  error: (message, meta = {}) => {
    const timestamp = new Date().toISOString();
    console.error(JSON.stringify({
      timestamp,
      level: 'error',
      message,
      ...meta
    }));
  },

  /**
   * Log debug messages (only in development)
   */
  debug: (message, meta = {}) => {
    if (process.env.NODE_ENV !== 'production') {
      const timestamp = new Date().toISOString();
      console.debug(JSON.stringify({
        timestamp,
        level: 'debug',
        message,
        ...meta
      }));
    }
  },

  /**
   * Log HTTP request
   */
  http: (req, res, duration) => {
    const timestamp = new Date().toISOString();
    console.log(JSON.stringify({
      timestamp,
      level: 'http',
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip || req.connection.remoteAddress,
      userAgent: req.get('user-agent')
    }));
  }
};

module.exports = logger;
