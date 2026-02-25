/**
 * Authentication Context
 * 
 * Provides authentication state and methods to the entire application.
 * Wraps MSAL (Microsoft Authentication Library) functionality and
 * manages JWT tokens for API authentication.
 * 
 * Usage:
 * import { useAuth } from '../contexts/AuthContext';
 * 
 * function MyComponent() {
 *   const { user, isAuthenticated, login, logout } = useAuth();
 *   ...
 * }
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  PublicClientApplication,
  InteractionRequiredAuthError,
  BrowserCacheLocation
} from '@azure/msal-browser';
import { MsalProvider } from '@azure/msal-react';
import { msalConfig, loginRequest } from '../config/msalConfig';
import { exchangeToken, logout as apiLogout } from '../services/api';

// Create MSAL instance
const msalInstance = new PublicClientApplication(msalConfig);

// Create the authentication context
const AuthContext = createContext(null);

/**
 * AuthProvider Component
 * Wraps the application and provides authentication state
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [apiUser, setApiUser] = useState(null);

  /**
   * Initialize MSAL and check for existing session
   */
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Initialize MSAL instance
        await msalInstance.initialize();
        
        // Handle redirect promise (for redirect-based login)
        await msalInstance.handleRedirectPromise();
        
        // Check if there's an active account
        const accounts = msalInstance.getAllAccounts();
        
        if (accounts.length > 0) {
          // User is logged in with Entra ID
          const account = accounts[0];
          setUser({
            username: account.username,
            name: account.name,
            id: account.localAccountId,
            tenantId: account.tenantId
          });
          setIsAuthenticated(true);
          
          // Try to get API token (JWT) if it exists
          const apiToken = localStorage.getItem('api_jwt_token');
          if (apiToken) {
            // In a real app, you might want to verify the token here
            // or fetch fresh user data from your API
            setApiUser({ token: apiToken });
          }
        }
      } catch (err) {
        console.error('Auth initialization error:', err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  /**
   * Login using popup
   */
  const loginPopup = useCallback(async () => {
    try {
      setError(null);
      
      const response = await msalInstance.loginPopup({
        ...loginRequest,
        prompt: 'select_account' // Allows users to select from multiple accounts
      });
      
      // Set user state from MSAL response
      setUser({
        username: response.account.username,
        name: response.account.name,
        id: response.account.localAccountId,
        tenantId: response.account.tenantId,
        idToken: response.idToken
      });
      setIsAuthenticated(true);
      
      // Exchange the access token for JWT token from our API
      if (response.accessToken) {
        try {
          const apiResponse = await exchangeToken(response.accessToken);
          if (apiResponse.success) {
            setApiUser({
              token: apiResponse.data.token,
              ...apiResponse.data.user
            });
          }
        } catch (apiError) {
          console.warn('Failed to exchange token:', apiError);
          // User is authenticated with Entra ID but API token exchange failed
          // You might want to handle this differently based on your requirements
        }
      }
      
      return { success: true };
    } catch (err) {
      console.error('Login error:', err);
      setError(err.message);
      return { success: false, error: err.message };
    }
  }, []);

  /**
   * Login using redirect
   */
  const loginRedirect = useCallback(async () => {
    try {
      setError(null);
      await msalInstance.loginRedirect(loginRequest);
    } catch (err) {
      console.error('Login redirect error:', err);
      setError(err.message);
    }
  }, []);

  /**
   * Logout - clears both MSAL and API sessions
   */
  const logout = useCallback(async () => {
    try {
      // Clear API token
      apiLogout();
      setApiUser(null);
      
      // Logout from MSAL
      await msalInstance.logoutPopup({
        mainWindowRedirectUri: window.location.origin
      });
      
      setUser(null);
      setIsAuthenticated(false);
      setError(null);
    } catch (err) {
      console.error('Logout error:', err);
      // Even if logout fails, clear local state
      setUser(null);
      setIsAuthenticated(false);
      setApiUser(null);
    }
  }, []);

  /**
   * Get access token for API calls
   * Handles token acquisition and silent refresh
   */
  const getAccessToken = useCallback(async () => {
    try {
      const accounts = msalInstance.getAllAccounts();
      
      if (accounts.length === 0) {
        throw new Error('No account found. Please login first.');
      }
      
      const response = await msalInstance.acquireTokenSilent({
        ...loginRequest,
        account: accounts[0]
      });
      
      return response.accessToken;
    } catch (err) {
      if (err instanceof InteractionRequiredAuthError) {
        // Silent token acquisition failed, need user interaction
        // You could trigger a popup login here or redirect the user
        console.warn('Interaction required for token acquisition');
        throw err;
      }
      throw err;
    }
  }, []);

  /**
   * Refresh API token
   * Exchanges fresh Azure AD token for new JWT
   */
  const refreshApiToken = useCallback(async () => {
    try {
      const accessToken = await getAccessToken();
      const response = await exchangeToken(accessToken);
      
      if (response.success) {
        setApiUser({
          token: response.data.token,
          ...response.data.user
        });
        return response.data.token;
      }
      throw new Error('Failed to refresh API token');
    } catch (err) {
      console.error('Token refresh error:', err);
      throw err;
    }
  }, [getAccessToken]);

  /**
   * Context value
   */
  const value = {
    // User state
    user,
    apiUser,
    isAuthenticated,
    isLoading,
    error,
    
    // Methods
    loginPopup,
    loginRedirect,
    logout,
    getAccessToken,
    refreshApiToken,
    
    // MSAL instance (if needed for advanced scenarios)
    msalInstance
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Custom hook to use the Auth Context
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};

/**
 * Higher-Order Component to protect routes
 * Redirects to login if user is not authenticated
 */
export const withAuth = (Component) => {
  return function ProtectedComponent(props) {
    const { isAuthenticated, isLoading } = useAuth();
    
    if (isLoading) {
      return <div>Loading...</div>;
    }
    
    if (!isAuthenticated) {
      // You could redirect to a login page or render a login component
      return <div>Please login to access this page.</div>;
    }
    
    return <Component {...props} />;
  };
};

/**
 * Wrapper that provides MSAL context to the app
 */
export const MsalAuthProvider = ({ children }) => {
  return (
    <MsalProvider instance={msalInstance}>
      <AuthProvider>
        {children}
      </AuthProvider>
    </MsalProvider>
  );
};

export default AuthContext;
