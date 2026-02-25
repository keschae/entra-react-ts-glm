/**
 * JWT Token Utilities
 * 
 * Handles creation and verification of JWT tokens for API authentication.
 */

const jwt = require('jsonwebtoken');
const logger = require('./logger');

/**
 * Generate a JWT token from Azure AD token claims
 * @param {Object} claims - Claims from Azure AD token
 * @returns {string} JWT token
 */
const generateToken = (claims) => {
  try {
    // Extract relevant claims from Azure AD token
    const payload = {
      sub: claims.oid || claims.sub, // Azure AD object ID
      email: claims.email || claims.preferred_username || claims.upn,
      name: claims.name,
      oid: claims.oid,
      upn: claims.upn,
      roles: claims.roles || [],
      iat: Math.floor(Date.now() / 1000)
    };

    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || '1h',
        issuer: 'entre-api',
        audience: 'entre-react-app'
      }
    );

    logger.info('JWT token generated', {
      userId: payload.sub,
      email: payload.email
    });

    return token;
  } catch (error) {
    logger.error('Failed to generate JWT token', {
      error: error.message,
      stack: error.stack
    });
    throw new Error('Failed to generate authentication token');
  }
};

/**
 * Verify a JWT token
 * @param {string} token - JWT token to verify
 * @returns {Object} Decoded token payload
 */
const verifyToken = (token) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      issuer: 'entre-api',
      audience: 'entre-react-app'
    });
    return decoded;
  } catch (error) {
    logger.warn('Token verification failed', {
      error: error.message
    });
    throw error;
  }
};

/**
 * Decode a token without verification (for debugging)
 * @param {string} token - JWT token to decode
 * @returns {Object} Decoded token payload
 */
const decodeToken = (token) => {
  return jwt.decode(token);
};

module.exports = {
  generateToken,
  verifyToken,
  decodeToken
};
