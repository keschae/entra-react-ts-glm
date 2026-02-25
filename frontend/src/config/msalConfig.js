/**
 * Microsoft Authentication Library (MSAL) Configuration
 * 
 * This configuration is used to initialize the MSAL instance for
 * authenticating with Microsoft Entra ID (Azure AD).
 * 
 * For more information, see:
 * https://github.com/AzureAD/microsoft-authentication-library-for-js/blob/dev/lib/msal-browser/docs/configuration.md
 */

export const msalConfig = {
  // The client ID of your application as registered in the Azure portal
  // This is available in the Overview blade of your app registration
  auth: {
    clientId: import.meta.env.VITE_ENTRA_CLIENT_ID || 'your-client-id-here',
    
    // The authority URL for your Entra ID tenant
    // Options:
    // - For single-tenant apps: https://login.microsoftonline.com/{your-tenant-id}
    // - For multi-tenant apps: https://login.microsoftonline.com/common
    // - For organizations only: https://login.microsoftonline.com/organizations
    authority: import.meta.env.VITE_ENTRA_AUTHORITY || 'https://login.microsoftonline.com/common',
    
    // The redirect URI is the URL where Azure AD will send the user after authentication
    // This must match one of the redirect URIs configured in your Azure app registration
    redirectUri: window.location.origin,
    
    // Optional: The URL to navigate to after logout
    postLogoutRedirectUri: window.location.origin,
    
    // Navigate to login page for silent token refresh failures instead of using popup
    navigateToLoginRequestUrl: true
  },
  
  // Configuration for cache storage
  // We use localStorage to persist authentication state across page reloads
  cache: {
    cacheLocation: 'localStorage', // Options: 'localStorage' or 'sessionStorage'
    storeAuthStateInCookie: false, // Set to true if you encounter issues with third-party cookies (IE/Edge)
  },
  
  // Configuration for authentication requests
  system: {
    loggerOptions: {
      loggerCallback: (level, message, containsPii) => {
        if (containsPii) {
          return; // Don't log personally identifiable information
        }
        switch (level) {
          case 0: // Error
            console.error(message);
            return;
          case 1: // Warning
            console.warn(message);
            return;
          case 2: // Info
            console.info(message);
            return;
          case 3: // Verbose
            console.debug(message);
            return;
          default:
            return;
        }
      },
      piiLoggingEnabled: false
    }
  }
};

/**
 * Scopes define the permissions your app needs.
 * 
 * These scopes must be configured in your Azure AD app registration:
 * 1. Navigate to your app registration in Azure Portal
 * 2. Go to "Expose an API" section
 * 3. Add the scope (e.g., "access_as_user")
 * 4. For Microsoft Graph API, you can use standard scopes like:
 *    - User.Read - Read user profile
 *    - User.ReadBasic.All - Read all users' basic profiles
 *    - Mail.Read - Read mail
 * 
 * Common Microsoft Graph scopes:
 * - User.Read - Sign in and read user profile
 * - User.ReadBasic.All - Read all users' basic profiles
 * - Mail.Read - Read mail
 * - Calendar.Read - Read calendar
 * - Files.Read - Read files
 */
export const loginRequest = {
  scopes: [
    'User.Read',
    'User.ReadBasic.All'
  ]
};

/**
 * Token request configuration for API access
 * 
 * This is used when requesting tokens for your backend API.
 * The scope should be in the format: api://{clientId}/{scopeName}
 * 
 * To configure:
 * 1. In your Azure AD app registration, go to "Expose an API"
 * 2. Add a scope (e.g., "access_as_user")
 * 3. Use the scope URI shown in the portal
 */
export const apiTokenRequest = {
  scopes: [
    import.meta.env.VITE_API_SCOPE || 'api://your-client-id-here/access_as_user'
  ]
};

/**
 * Microsoft Graph API endpoint
 */
export const graphConfig = {
  graphMeEndpoint: 'https://graph.microsoft.com/v1.0/me',
  graphUsersEndpoint: 'https://graph.microsoft.com/v1.0/users'
};

/**
 * Backend API configuration
 */
export const apiConfig = {
  // Use relative path in development (proxied by Vite)
  // In production, you might need to specify the full URL
  baseUrl: import.meta.env.VITE_API_URL || '/api',
  
  // Endpoints
  endpoints: {
    exchangeToken: '/auth/exchange-token',
    verifyToken: '/auth/verify',
    health: '/health',
    publicInfo: '/public/info',
    currentUser: '/users/me',
    users: '/users',
    projects: '/projects',
    tasks: '/tasks',
    adminUsers: '/admin/users',
    products: '/products'
  }
};

export default msalConfig;
