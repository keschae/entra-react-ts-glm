/**
 * Dashboard Component
 * 
 * Main authenticated view displaying user profile and API data.
 * Demonstrates various API interactions with JWT authentication.
 */

import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  getCurrentUser,
  getUsers,
  getProjects,
  getTasks,
  createTask,
  getProducts,
  healthCheck
} from '../services/api';
import './Dashboard.css';

/**
 * Dashboard Component
 */
function Dashboard() {
  const { user, apiUser, logout } = useAuth();
  
  // State for API data
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [products, setProducts] = useState([]);
  const [health, setHealth] = useState(null);
  
  // UI state
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState({});
  const [errors, setErrors] = useState({});
  
  // Form state for new task
  const [newTask, setNewTask] = useState({ title: '', projectId: '', completed: false });

  /**
   * Load current user data
   */
  const loadCurrentUser = async () => {
    setLoading(prev => ({ ...prev, currentUser: true }));
    setErrors(prev => ({ ...prev, currentUser: null }));
    
    try {
      const response = await getCurrentUser();
      if (response.success) {
        setCurrentUser(response.data);
      }
    } catch (err) {
      setErrors(prev => ({ ...prev, currentUser: err.message }));
    } finally {
      setLoading(prev => ({ ...prev, currentUser: false }));
    }
  };

  /**
   * Load users list
   */
  const loadUsers = async () => {
    setLoading(prev => ({ ...prev, users: true }));
    setErrors(prev => ({ ...prev, users: null }));
    
    try {
      const response = await getUsers();
      if (response.success) {
        setUsers(response.data.users);
      }
    } catch (err) {
      setErrors(prev => ({ ...prev, users: err.message }));
    } finally {
      setLoading(prev => ({ ...prev, users: false }));
    }
  };

  /**
   * Load projects
   */
  const loadProjects = async () => {
    setLoading(prev => ({ ...prev, projects: true }));
    setErrors(prev => ({ ...prev, projects: null }));
    
    try {
      const response = await getProjects();
      if (response.success) {
        setProjects(response.data.projects);
      }
    } catch (err) {
      setErrors(prev => ({ ...prev, projects: err.message }));
    } finally {
      setLoading(prev => ({ ...prev, projects: false }));
    }
  };

  /**
   * Load tasks
   */
  const loadTasks = async () => {
    setLoading(prev => ({ ...prev, tasks: true }));
    setErrors(prev => ({ ...prev, tasks: null }));
    
    try {
      const response = await getTasks();
      if (response.success) {
        setTasks(response.data.tasks);
      }
    } catch (err) {
      setErrors(prev => ({ ...prev, tasks: err.message }));
    } finally {
      setLoading(prev => ({ ...prev, tasks: false }));
    }
  };

  /**
   * Load products (public endpoint with optional auth)
   */
  const loadProducts = async () => {
    setLoading(prev => ({ ...prev, products: true }));
    setErrors(prev => ({ ...prev, products: null }));
    
    try {
      const response = await getProducts();
      if (response.success) {
        setProducts(response.data.products);
      }
    } catch (err) {
      setErrors(prev => ({ ...prev, products: err.message }));
    } finally {
      setLoading(prev => ({ ...prev, products: false }));
    }
  };

  /**
   * Load health status
   */
  const loadHealth = async () => {
    try {
      const response = await healthCheck();
      if (response.success) {
        setHealth(response.data);
      }
    } catch (err) {
      console.error('Health check failed:', err);
    }
  };

  /**
   * Create a new task
   */
  const handleCreateTask = async (e) => {
    e.preventDefault();
    
    if (!newTask.title || !newTask.projectId) {
      return;
    }
    
    setLoading(prev => ({ ...prev, createTask: true }));
    
    try {
      const response = await createTask(newTask);
      if (response.success) {
        setTasks(prev => [...prev, response.data]);
        setNewTask({ title: '', projectId: '', completed: false });
      }
    } catch (err) {
      setErrors(prev => ({ ...prev, createTask: err.message }));
    } finally {
      setLoading(prev => ({ ...prev, createTask: false }));
    }
  };

  // Initial data load
  useEffect(() => {
    loadCurrentUser();
    loadHealth();
  }, []);

  // Load data based on active tab
  useEffect(() => {
    switch (activeTab) {
      case 'users':
        loadUsers();
        break;
      case 'projects':
        loadProjects();
        break;
      case 'tasks':
        loadTasks();
        break;
      case 'products':
        loadProducts();
        break;
      default:
        break;
    }
  }, [activeTab]);

  const handleLogout = () => {
    logout();
  };

  const renderOverview = () => (
    <div className="tab-content overview">
      <h2>Overview</h2>
      
      {health && (
        <div className="health-status">
          <h3>API Status</h3>
          <div className={`status-badge ${health.status === 'healthy' ? 'healthy' : 'unhealthy'}`}>
            {health.status}
          </div>
          <p>Environment: {health.environment}</p>
          <p>Version: {health.version}</p>
        </div>
      )}

      {currentUser && (
        <div className="user-info">
          <h3>Your Profile</h3>
          <div className="user-details">
            <p><strong>ID:</strong> {currentUser.id}</p>
            <p><strong>Email:</strong> {currentUser.email}</p>
            <p><strong>Name:</strong> {currentUser.name}</p>
            {currentUser.oid && <p><strong>Azure OID:</strong> {currentUser.oid}</p>}
            {currentUser.upn && <p><strong>UPN:</strong> {currentUser.upn}</p>}
          </div>
        </div>
      )}

      <div className="auth-info">
        <h3>Authentication Info</h3>
        <div className="auth-details">
          <p><strong>Entra ID User:</strong></p>
          <pre>{JSON.stringify(user, null, 2)}</pre>
          <p><strong>API User (JWT):</strong></p>
          <pre>{JSON.stringify(apiUser, null, 2)}</pre>
        </div>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="tab-content users">
      <div className="tab-header">
        <h2>Users</h2>
        <button className="refresh-button" onClick={loadUsers}>Refresh</button>
      </div>
      
      {errors.users && <div className="error-message">{errors.users}</div>}
      
      {loading.users ? (
        <div className="loading">Loading users...</div>
      ) : (
        <div className="users-list">
          {users.map(user => (
            <div key={user.id} className="user-card">
              <h4>{user.name}</h4>
              <p>{user.email}</p>
              <p className="department">{user.department}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderProjects = () => (
    <div className="tab-content projects">
      <div className="tab-header">
        <h2>Projects</h2>
        <button className="refresh-button" onClick={loadProjects}>Refresh</button>
      </div>
      
      {errors.projects && <div className="error-message">{errors.projects}</div>}
      
      {loading.projects ? (
        <div className="loading">Loading projects...</div>
      ) : (
        <div className="projects-list">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <h4>{project.name}</h4>
              <span className={`status-badge ${project.status.toLowerCase().replace(' ', '-')}`}>
                {project.status}
              </span>
              <p className="assignee">Assigned to: {project.assignee}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderTasks = () => (
    <div className="tab-content tasks">
      <div className="tab-header">
        <h2>Tasks</h2>
        <button className="refresh-button" onClick={loadTasks}>Refresh</button>
      </div>
      
      {errors.tasks && <div className="error-message">{errors.tasks}</div>}
      
      {/* New task form */}
      <form className="task-form" onSubmit={handleCreateTask}>
        <h3>Create New Task</h3>
        {errors.createTask && <div className="error-message">{errors.createTask}</div>}
        
        <div className="form-group">
          <label htmlFor="taskTitle">Title:</label>
          <input
            id="taskTitle"
            type="text"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="taskProject">Project ID:</label>
          <select
            id="taskProject"
            value={newTask.projectId}
            onChange={(e) => setNewTask({ ...newTask, projectId: e.target.value })}
            required
          >
            <option value="">Select a project</option>
            {projects.map(project => (
              <option key={project.id} value={project.id}>{project.name}</option>
            ))}
          </select>
        </div>
        
        <div className="form-group checkbox">
          <label>
            <input
              type="checkbox"
              checked={newTask.completed}
              onChange={(e) => setNewTask({ ...newTask, completed: e.target.checked })}
            />
            Completed
          </label>
        </div>
        
        <button type="submit" disabled={loading.createTask}>
          {loading.createTask ? 'Creating...' : 'Create Task'}
        </button>
      </form>
      
      {loading.tasks ? (
        <div className="loading">Loading tasks...</div>
      ) : (
        <div className="tasks-list">
          {tasks.map(task => (
            <div key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
              <h4>{task.title}</h4>
              <p>Project: {task.projectId}</p>
              <span className={`status-badge ${task.completed ? 'completed' : 'pending'}`}>
                {task.completed ? 'Completed' : 'Pending'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderProducts = () => (
    <div className="tab-content products">
      <div className="tab-header">
        <h2>Products</h2>
        <p className="info-text">This endpoint uses optional authentication - more data is shown when logged in.</p>
        <button className="refresh-button" onClick={loadProducts}>Refresh</button>
      </div>
      
      {errors.products && <div className="error-message">{errors.products}</div>}
      
      {loading.products ? (
        <div className="loading">Loading products...</div>
      ) : (
        <div className="products-list">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <h4>{product.name}</h4>
              <p className="price">${product.price}/month</p>
              <ul className="features">
                {product.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1>Dashboard</h1>
          <p className="welcome-text">Welcome, {user?.name || 'User'}!</p>
        </div>
        <div className="header-right">
          <span className="user-badge">{user?.username}</span>
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="dashboard-nav">
        <button
          className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={`nav-tab ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button
          className={`nav-tab ${activeTab === 'projects' ? 'active' : ''}`}
          onClick={() => setActiveTab('projects')}
        >
          Projects
        </button>
        <button
          className={`nav-tab ${activeTab === 'tasks' ? 'active' : ''}`}
          onClick={() => setActiveTab('tasks')}
        >
          Tasks
        </button>
        <button
          className={`nav-tab ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Products
        </button>
      </nav>

      {/* Tab Content */}
      <main className="dashboard-content">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'users' && renderUsers()}
        {activeTab === 'projects' && renderProjects()}
        {activeTab === 'tasks' && renderTasks()}
        {activeTab === 'products' && renderProducts()}
      </main>
    </div>
  );
}

export default Dashboard;
