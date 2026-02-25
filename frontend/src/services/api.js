/**
 * API Service
 * 
 * Handles all HTTP requests to the backend API.
 * Manages JWT token storage and includes it in the Authorization header
 * for authenticated requests.
 */

import axios from 'axios';
import { apiConfig } from '../config/msalConfig';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: apiConfig.baseUrl,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Token storage functions
 * Using localStorage to persist JWT tokens
 */
const TokenStorage = {
  setToken: (token) => {
    localStorage.setItem('api_jwt_token', token);
  },
  
  getToken: () => {
    return localStorage.getItem('api_jwt_token');
  },
  
  removeToken: () => {
    localStorage.removeItem('api_jwt_token');
  },
  
  hasToken: () => {
    return !!localStorage.getItem('api_jwt_token');
  }
};

/**
 * Request interceptor
 * Automatically adds JWT token to Authorization header if available
 */
api.interceptors.request.use(
  (config) => {
    const token = TokenStorage.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor
 * Handles common error scenarios
 */
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle 401 Unauthorized - token might be expired
    if (error.response && error.response.status === 401) {
      // Token expired or invalid - clear it
      const errorCode = error.response.data?.code;
      
      if (errorCode === 'TOKEN_EXPIRED' || errorCode === 'INVALID_TOKEN') {
        TokenStorage.removeToken();
        console.warn('Token expired or invalid. Please login again.');
        
        // You could trigger a logout action here using your auth context
        // For example: window.dispatchEvent(new CustomEvent('auth-expired'));
      }
    }
    
    // Handle 403 Forbidden - insufficient permissions
    if (error.response && error.response.status === 403) {
      console.warn('Access denied. Insufficient permissions.');
    }
    
    return Promise.reject(error);
  }
);

/**
 * ============================================================================
 * AUTHENTICATION ENDPOINTS
 * ============================================================================
 */

/**
 * Exchange Azure AD access token for JWT token
 * @param {string} accessToken - Azure AD access token
 * @returns {Promise} Response with JWT token and user info
 */
export const exchangeToken = async (accessToken) => {
  const response = await api.post(apiConfig.endpoints.exchangeToken, {
    accessToken
  });
  
  // Store the JWT token
  if (response.data.success && response.data.data.token) {
    TokenStorage.setToken(response.data.data.token);
  }
  
  return response.data;
};

/**
 * Verify if current JWT token is valid
 * @returns {Promise} Response with token validity status
 */
export const verifyToken = async () => {
  const response = await api.post(apiConfig.endpoints.verifyToken);
  return response.data;
};

/**
 * Logout - clear stored token
 */
export const logout = () => {
  TokenStorage.removeToken();
};

/**
 * ============================================================================
 * PUBLIC ENDPOINTS
 * ============================================================================
 */

/**
 * Health check
 */
export const healthCheck = async () => {
  const response = await api.get(apiConfig.endpoints.health);
  return response.data;
};

/**
 * Get public API information
 */
export const getPublicInfo = async () => {
  const response = await api.get(apiConfig.endpoints.publicInfo);
  return response.data;
};

/**
 * Get products (optional auth)
 */
export const getProducts = async () => {
  const response = await api.get(apiConfig.endpoints.products);
  return response.data;
};

/**
 * ============================================================================
 * PROTECTED ENDPOINTS (Require JWT token)
 * ============================================================================
 */

/**
 * Get current user profile
 * Requires authentication
 */
export const getCurrentUser = async () => {
  const response = await api.get(apiConfig.endpoints.currentUser);
  return response.data;
};

/**
 * Get list of users
 * @param {Object} params - Query parameters (page, limit)
 */
export const getUsers = async (params = {}) => {
  const response = await api.get(apiConfig.endpoints.users, { params });
  return response.data;
};

/**
 * Get user by ID
 * @param {string} userId - User ID
 */
export const getUserById = async (userId) => {
  const response = await api.get(`${apiConfig.endpoints.users}/${userId}`);
  return response.data;
};

/**
 * Get list of projects
 * @param {Object} params - Query parameters (status)
 */
export const getProjects = async (params = {}) => {
  const response = await api.get(apiConfig.endpoints.projects, { params });
  return response.data;
};

/**
 * Get project by ID
 * @param {string} projectId - Project ID
 */
export const getProjectById = async (projectId) => {
  const response = await api.get(`${apiConfig.endpoints.projects}/${projectId}`);
  return response.data;
};

/**
 * Get list of tasks
 * @param {Object} params - Query parameters (projectId, completed)
 */
export const getTasks = async (params = {}) => {
  const response = await api.get(apiConfig.endpoints.tasks, { params });
  return response.data;
};

/**
 * Create a new task
 * @param {Object} taskData - Task data (title, projectId, completed)
 */
export const createTask = async (taskData) => {
  const response = await api.post(apiConfig.endpoints.tasks, taskData);
  return response.data;
};

/**
 * ============================================================================
 * ADMIN ENDPOINTS (Require Admin role)
 * ============================================================================
 */

/**
 * Get all users (admin only)
 */
export const getAdminUsers = async () => {
  const response = await api.get(apiConfig.endpoints.adminUsers);
  return response.data;
};

/**
 * Delete user (admin only)
 * @param {string} userId - User ID to delete
 */
export const deleteUser = async (userId) => {
  const response = await api.delete(`${apiConfig.endpoints.adminUsers}/${userId}`);
  return response.data;
};

/**
 * ============================================================================
 * UTILITY FUNCTIONS
 * ============================================================================
 */

/**
 * Check if user is authenticated
 * @returns {boolean}
 */
export const isAuthenticated = () => {
  return TokenStorage.hasToken();
};

/**
 * Get the current JWT token
 * @returns {string|null}
 */
export const getApiToken = () => {
  return TokenStorage.getToken();
};

export default api;
export { TokenStorage };
