/**
 * API Routes
 * 
 * Contains various endpoints demonstrating protected and public routes.
 * These routes showcase how to use JWT authentication in an Express API.
 */

const express = require('express');
const router = express.Router();
const { verifyToken, hasRole, optionalAuth } = require('../middleware/auth');
const logger = require('../utils/logger');

/**
 * Mock data for demonstration purposes
 */
const mockUsers = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', department: 'Engineering' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', department: 'Marketing' },
  { id: '3', name: 'Carol Davis', email: 'carol@example.com', department: 'Finance' }
];

const mockProjects = [
  { id: 'p1', name: 'Website Redesign', status: 'In Progress', assignee: '1' },
  { id: 'p2', name: 'Mobile App', status: 'Planning', assignee: '2' },
  { id: 'p3', name: 'Data Migration', status: 'Completed', assignee: '3' }
];

const mockTasks = [
  { id: 't1', title: 'Design homepage', projectId: 'p1', completed: true },
  { id: 't2', title: 'Implement login flow', projectId: 'p1', completed: false },
  { id: 't3', title: 'Create mockups', projectId: 'p2', completed: false },
  { id: 't4', title: 'Backup database', projectId: 'p3', completed: true }
];

/**
 * ============================================================================
 * PUBLIC ROUTES (No authentication required)
 * ============================================================================
 */

/**
 * GET /api/health
 * 
 * Health check endpoint - always accessible without authentication.
 * Useful for load balancers, monitoring, and status checks.
 * 
 * Response:
 * {
 *   "success": true,
 *   "data": {
 *     "status": "healthy",
 *     "timestamp": "2024-01-15T10:30:00Z",
 *     "version": "1.0.0"
 *   }
 * }
 */
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
      environment: process.env.NODE_ENV || 'development'
    }
  });
});

/**
 * GET /api/public/info
 * 
 * Public information endpoint - no authentication needed.
 * Returns general information about the API.
 * 
 * Response:
 * {
 *   "success": true,
 *   "data": {
 *     "name": "Entra ID Demo API",
 *     "description": "Demo API showcasing Azure Entra ID authentication",
 *     "endpoints": [...]
 *   }
 * }
 */
router.get('/public/info', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      name: 'Entra ID Demo API',
      description: 'Demo API showcasing Azure Entra ID authentication with JWT tokens',
      version: '1.0.0',
      endpoints: [
        { method: 'GET', path: '/api/health', auth: false },
        { method: 'GET', path: '/api/public/info', auth: false },
        { method: 'POST', path: '/api/auth/exchange-token', auth: false },
        { method: 'GET', path: '/api/users/me', auth: true },
        { method: 'GET', path: '/api/projects', auth: true },
        { method: 'GET', path: '/api/tasks', auth: true },
        { method: 'GET', path: '/api/admin/users', auth: true, roles: ['Admin'] }
      ]
    }
  });
});

/**
 * ============================================================================
 * PROTECTED ROUTES (Authentication required)
 * ============================================================================
 */

/**
 * GET /api/users/me
 * 
 * Get current user profile.
 * Requires valid JWT token in Authorization header.
 * 
 * Request headers:
 * Authorization: Bearer <token>
 * 
 * Response:
 * {
 *   "success": true,
 *   "data": {
 *     "id": "...",
 *     "email": "user@example.com",
 *     "name": "John Doe",
 *     "oid": "...",
 *     "upn": "user@tenant.onmicrosoft.com"
 *   }
 * }
 */
router.get('/users/me', verifyToken, (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      id: req.user.id,
      email: req.user.email,
      name: req.user.name,
      oid: req.user.oid,
      upn: req.user.upn,
      roles: req.user.roles
    }
  });
});

/**
 * GET /api/users
 * 
 * Get list of users.
 * Requires valid JWT token.
 * 
 * Request headers:
 * Authorization: Bearer <token>
 * 
 * Query parameters:
 * - page: Page number (default: 1)
 * - limit: Items per page (default: 10)
 * 
 * Response:
 * {
 *   "success": true,
 *   "data": {
 *     "users": [...],
 *     "pagination": {
 *       "page": 1,
 *       "limit": 10,
 *       "total": 3
 *     }
 *   }
 * }
 */
router.get('/users', verifyToken, (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedUsers = mockUsers.slice(startIndex, endIndex);

  res.status(200).json({
    success: true,
    data: {
      users: paginatedUsers,
      pagination: {
        page,
        limit,
        total: mockUsers.length
      }
    }
  });
});

/**
 * GET /api/users/:id
 * 
 * Get user by ID.
 * Requires valid JWT token.
 * 
 * Request headers:
 * Authorization: Bearer <token>
 * 
 * Response:
 * {
 *   "success": true,
 *   "data": {
 *     "id": "1",
 *     "name": "Alice Johnson",
 *     ...
 *   }
 * }
 */
router.get('/users/:id', verifyToken, (req, res) => {
  const user = mockUsers.find(u => u.id === req.params.id);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found.'
    });
  }

  res.status(200).json({
    success: true,
    data: user
  });
});

/**
 * GET /api/projects
 * 
 * Get list of projects.
 * Requires valid JWT token.
 * 
 * Request headers:
 * Authorization: Bearer <token>
 * 
 * Query parameters:
 * - status: Filter by status (e.g., "In Progress", "Completed")
 * 
 * Response:
 * {
 *   "success": true,
 *   "data": {
 *     "projects": [...],
 *     "count": 3
 *   }
 * }
 */
router.get('/projects', verifyToken, (req, res) => {
  let filteredProjects = [...mockProjects];
  
  if (req.query.status) {
    filteredProjects = filteredProjects.filter(p => 
      p.status.toLowerCase() === req.query.status.toLowerCase()
    );
  }

  logger.info('Projects fetched', {
    userId: req.user.id,
    filter: req.query.status
  });

  res.status(200).json({
    success: true,
    data: {
      projects: filteredProjects,
      count: filteredProjects.length
    }
  });
});

/**
 * GET /api/projects/:id
 * 
 * Get project by ID.
 * Requires valid JWT token.
 */
router.get('/projects/:id', verifyToken, (req, res) => {
  const project = mockProjects.find(p => p.id === req.params.id);
  
  if (!project) {
    return res.status(404).json({
      success: false,
      message: 'Project not found.'
    });
  }

  // Include assignee information
  const assignee = mockUsers.find(u => u.id === project.assignee);
  
  res.status(200).json({
    success: true,
    data: {
      ...project,
      assignee: assignee ? { id: assignee.id, name: assignee.name } : null
    }
  });
});

/**
 * GET /api/tasks
 * 
 * Get list of tasks.
 * Requires valid JWT token.
 * 
 * Request headers:
 * Authorization: Bearer <token>
 * 
 * Query parameters:
 * - projectId: Filter by project ID
 * - completed: Filter by completion status (true/false)
 */
router.get('/tasks', verifyToken, (req, res) => {
  let filteredTasks = [...mockTasks];
  
  if (req.query.projectId) {
    filteredTasks = filteredTasks.filter(t => t.projectId === req.query.projectId);
  }
  
  if (req.query.completed !== undefined) {
    const completed = req.query.completed === 'true';
    filteredTasks = filteredTasks.filter(t => t.completed === completed);
  }

  res.status(200).json({
    success: true,
    data: {
      tasks: filteredTasks,
      count: filteredTasks.length
    }
  });
});

/**
 * POST /api/tasks
 * 
 * Create a new task.
 * Requires valid JWT token.
 * 
 * Request headers:
 * Authorization: Bearer <token>
 * 
 * Request body:
 * {
 *   "title": "New task",
 *   "projectId": "p1",
 *   "completed": false
 * }
 */
router.post('/tasks', verifyToken, (req, res) => {
  const { title, projectId, completed = false } = req.body;
  
  if (!title || !projectId) {
    return res.status(400).json({
      success: false,
      message: 'Title and projectId are required.'
    });
  }

  const newTask = {
    id: `t${Date.now()}`,
    title,
    projectId,
    completed
  };

  mockTasks.push(newTask);

  logger.info('Task created', {
    taskId: newTask.id,
    userId: req.user.id,
    title: newTask.title
  });

  res.status(201).json({
    success: true,
    data: newTask
  });
});

/**
 * ============================================================================
 * ROLE-BASED ROUTES (Specific roles required)
 * ============================================================================
 */

/**
 * GET /api/admin/users
 * 
 * Get all users with detailed information.
 * Requires valid JWT token and Admin role.
 * 
 * Request headers:
 * Authorization: Bearer <token>
 * 
 * Response:
 * {
 *   "success": true,
 *   "data": {
 *     "users": [...],
 *     "totalCount": 3
 *   }
 * }
 */
router.get('/admin/users', verifyToken, hasRole('Admin'), (req, res) => {
  logger.info('Admin access - fetching all users', {
    userId: req.user.id,
    userEmail: req.user.email
  });

  res.status(200).json({
    success: true,
    data: {
      users: mockUsers,
      totalCount: mockUsers.length
    }
  });
});

/**
 * DELETE /api/admin/users/:id
 * 
 * Delete a user.
 * Requires valid JWT token and Admin role.
 */
router.delete('/admin/users/:id', verifyToken, hasRole('Admin'), (req, res) => {
  const index = mockUsers.findIndex(u => u.id === req.params.id);
  
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'User not found.'
    });
  }

  const deletedUser = mockUsers.splice(index, 1)[0];

  logger.warn('User deleted by admin', {
    deletedUserId: deletedUser.id,
    adminUserId: req.user.id
  });

  res.status(200).json({
    success: true,
    data: {
      message: 'User deleted successfully.',
      deletedUser: deletedUser.id
    }
  });
});

/**
 * ============================================================================
 * OPTIONAL AUTH ROUTES (Authentication optional)
 * ============================================================================
 */

/**
 * GET /api/products
 * 
 * Get list of products.
 * Authentication is optional - returns more data if authenticated.
 */
router.get('/products', optionalAuth, (req, res) => {
  const mockProducts = [
    { id: 'prod1', name: 'Basic Plan', price: 9.99, features: ['Feature A', 'Feature B'] },
    { id: 'prod2', name: 'Pro Plan', price: 19.99, features: ['Feature A', 'Feature B', 'Feature C'] },
    { id: 'prod3', name: 'Enterprise Plan', price: 49.99, features: ['All Features', 'Priority Support'] }
  ];

  const responseData = {
    success: true,
    data: {
      products: mockProducts
    }
  };

  // If user is authenticated, include personalized pricing
  if (req.user) {
    responseData.data.discount = 10;
    responseData.data.userId = req.user.id;
  }

  res.status(200).json(responseData);
});

module.exports = router;
