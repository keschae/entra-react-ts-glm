/**
 * JWT Authentication Middleware
 * 
 * This middleware validates JWT tokens sent in the Authorization header.
 * It supports both "Bearer <token>" and raw token formats.
 */

const jwt = require('jsonwebtoken');
const logger = require('../utils/logger');

/**
 * Verify JWT token and attach user information to the request object
 */
const verifyToken = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.'
      });
    }

    // Extract token (support both "Bearer <token>" and raw token)
    const token = authHeader.startsWith('Bearer ') 
      ? authHeader.substring(7) 
      : authHeader;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. Invalid token format.'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user information to request
    req.user = {
      id: decoded.sub || decoded.userId,
      email: decoded.email,
      name: decoded.name,
      oid: decoded.oid, // Azure AD object ID
      upn: decoded.upn, // User Principal Name
      roles: decoded.roles || [],
      iat: decoded.iat,
      exp: decoded.exp
    };

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      logger.warn('Token expired', { error: error.message });
      return res.status(401).json({
        success: false,
        message: 'Token has expired.',
        code: 'TOKEN_EXPIRED'
      });
    }

    if (error.name === 'JsonWebTokenError') {
      logger.warn('Invalid token', { error: error.message });
      return res.status(401).json({
        success: false,
        message: 'Invalid token.',
        code: 'INVALID_TOKEN'
      });
    }

    logger.error('Authentication error', { error: error.message, stack: error.stack });
    return res.status(500).json({
      success: false,
      message: 'Authentication failed.',
      code: 'AUTH_ERROR'
    });
  }
};

/**
 * Check if user has required role(s)
 * @param {string|string[]} roles - Single role or array of roles
 */
const hasRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.'
      });
    }

    const userRoles = req.user.roles || [];
    const requiredRoles = Array.isArray(roles) ? roles : [roles];
    const hasRequiredRole = requiredRoles.some(role => userRoles.includes(role));

    if (!hasRequiredRole) {
      logger.warn('Access denied - insufficient permissions', {
        userId: req.user.id,
        userRoles: userRoles,
        requiredRoles: requiredRoles
      });
      
      return res.status(403).json({
        success: false,
        message: 'Access denied. Insufficient permissions.',
        code: 'INSUFFICIENT_PERMISSIONS'
      });
    }

    next();
  };
};

/**
 * Optional authentication - attaches user if token is valid, but doesn't require it
 */
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return next();
  }

  const token = authHeader.startsWith('Bearer ') 
    ? authHeader.substring(7) 
    : authHeader;

  if (!token) {
    return next();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = {
      id: decoded.sub || decoded.userId,
      email: decoded.email,
      name: decoded.name,
      oid: decoded.oid,
      upn: decoded.upn,
      roles: decoded.roles || [],
      iat: decoded.iat,
      exp: decoded.exp
    };
  } catch (error) {
    // Token is invalid, but we continue anyway (optional auth)
    logger.debug('Optional auth failed', { error: error.message });
  }

  next();
};

module.exports = {
  verifyToken,
  hasRole,
  optionalAuth
};
