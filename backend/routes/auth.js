/**
 * Authentication Routes
 * 
 * Handles token exchange and authentication-related endpoints.
 * Receives Azure AD access token and exchanges for application JWT.
 */

const express = require('express');
const router = express.Router();
const { ConfidentialClientApplication } = require('@azure/msal-node');
const logger = require('../utils/logger');
const { generateToken } = require('../utils/jwt');

// Initialize MSAL confidential client application
const msalConfig = {
  auth: {
    clientId: process.env.AZURE_CLIENT_ID,
    clientSecret: process.env.AZURE_CLIENT_SECRET,
    authority: `${process.env.AZURE_AUTHORITY}/${process.env.AZURE_TENANT_ID}`,
  }
};

const cca = new ConfidentialClientApplication(msalConfig);

/**
 * POST /api/auth/exchange-token
 * 
 * Exchange Azure AD access token for application JWT token.
 * This validates the token with Azure and creates a new JWT for our API.
 * 
 * Request body:
 * {
 *   "accessToken": "eyJ0eXAiOiJKV1QiLCJhbGc..." // Azure AD access token
 * }
 * 
 * Response:
 * {
 *   "success": true,
 *   "data": {
 *     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
 *     "user": {
 *       "id": "...",
 *       "name": "John Doe",
 *       "email": "john.doe@example.com"
 *     },
 *     "expiresIn": 3600
 *   }
 * }
 */
router.post('/exchange-token', async (req, res) => {
  try {
    const { accessToken } = req.body;

    if (!accessToken) {
      return res.status(400).json({
        success: false,
        message: 'Access token is required.'
      });
    }

    logger.info('Token exchange request received', {
      userAgent: req.get('user-agent'),
      ip: req.ip
    });

    // Validate the token with Azure AD by making a request to Microsoft Graph
    // This verifies the token is valid and gets user information
    try {
      const response = await fetch('https://graph.microsoft.com/v1.0/me', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        logger.warn('Azure AD token validation failed', {
          status: response.status,
          statusText: response.statusText
        });
        
        return res.status(401).json({
          success: false,
          message: 'Invalid Azure AD access token.',
          code: 'INVALID_AZURE_TOKEN'
        });
      }

      const user = await response.json();

      // Create claims object from user data
      const claims = {
        oid: user.id, // Azure AD object ID
        upn: user.userPrincipalName,
        email: user.mail || user.userPrincipalName,
        name: user.displayName || user.givenName
      };

      // Generate JWT token for our API
      const token = generateToken(claims);

      // Decode token to get expiration time
      const decodedToken = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());

      logger.info('Token exchange successful', {
        userId: user.id,
        email: claims.email
      });

      return res.status(200).json({
        success: true,
        data: {
          token,
          user: {
            id: user.id,
            name: user.displayName,
            email: user.mail || user.userPrincipalName,
            givenName: user.givenName,
            surname: user.surname
          },
          expiresIn: decodedToken.exp - decodedToken.iat
        }
      });

    } catch (graphError) {
      logger.error('Microsoft Graph API request failed', {
        error: graphError.message
      });

      return res.status(503).json({
        success: false,
        message: 'Failed to validate token with Microsoft Graph.',
        code: 'GRAPH_API_ERROR'
      });
    }

  } catch (error) {
    logger.error('Token exchange error', {
      error: error.message,
      stack: error.stack
    });

    return res.status(500).json({
      success: false,
      message: 'An error occurred during token exchange.',
      code: 'EXCHANGE_ERROR'
    });
  }
});

/**
 * POST /api/auth/verify
 * 
 * Verify if a JWT token is valid without exchanging it.
 * Useful for checking if user is still authenticated.
 * 
 * Request headers:
 * Authorization: Bearer <token>
 * 
 * Response:
 * {
 *   "success": true,
 *   "data": {
 *     "valid": true,
 *     "user": { ... }
 *   }
 * }
 */
router.post('/verify', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(400).json({
        success: false,
        message: 'Authorization header is required.'
      });
    }

    const token = authHeader.startsWith('Bearer ') 
      ? authHeader.substring(7) 
      : authHeader;

    const { verifyToken } = require('../utils/jwt');
    
    try {
      const decoded = verifyToken(token);
      
      return res.status(200).json({
        success: true,
        data: {
          valid: true,
          user: {
            id: decoded.sub,
            email: decoded.email,
            name: decoded.name
          }
        }
      });
    } catch (error) {
      return res.status(401).json({
        success: false,
        data: {
          valid: false,
          reason: error.name === 'TokenExpiredError' ? 'expired' : 'invalid'
        }
      });
    }
  } catch (error) {
    logger.error('Token verification error', {
      error: error.message
    });

    return res.status(500).json({
      success: false,
      message: 'An error occurred during token verification.'
    });
  }
});

module.exports = router;
