/**
 * Main App Component
 * 
 * The root component that routes between different views based on authentication state.
 */

import React from 'react';
import { MsalAuthProvider, useAuth } from '../contexts/AuthContext';
import LoginPage from './LoginPage';
import Dashboard from './Dashboard';
import './App.css';

/**
 * AppContent - Inner component that uses auth context
 */
function AppContent() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return isAuthenticated ? <Dashboard /> : <LoginPage />;
}

/**
 * App - Root component wrapped with MSAL auth provider
 */
function App() {
  return (
    <MsalAuthProvider>
      <div className="app">
        <AppContent />
      </div>
    </MsalAuthProvider>
  );
}

export default App;
