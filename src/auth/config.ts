/**
 * Microsoft Entra ID (Azure AD) Authentication Configuration
 * 
 * This file contains the configuration for the Microsoft Authentication Library (MSAL)
 * to work with Microsoft Entra ID. You will need to replace the placeholder values
 * with your actual Entra ID application details.
 */

import { PublicClientApplication } from '@azure/msal-browser';

/**
 * MSAL Configuration
 * 
 * This object contains the core configuration for the MSAL instance.
 * Key properties:
 * - auth: Authentication settings including client ID and authority
 * - cache: Cache configuration for storing tokens
 */
export const msalConfig = {
    auth: {
        /**
         * Your Application (client) ID from the Azure Portal
         * 
         * To get this:
         * 1. Go to https://portal.azure.com
         * 2. Navigate to Microsoft Entra ID > App registrations
         * 3. Select your app or create a new one
         * 4. Copy the Application (client) ID from the Overview blade
         * 
         * REPLACE THIS WITH YOUR ACTUAL CLIENT ID
         */
        clientId: import.meta.env.VITE_ENTRA_CLIENT_ID || 'YOUR_CLIENT_ID_HERE',

        /**
         * The authority URL for authentication
         * 
         * For single-tenant apps: https://login.microsoftonline.com/{tenant-id}
         * For multi-tenant apps: https://login.microsoftonline.com/common
         * For organizations only: https://login.microsoftonline.com/organizations
         * 
         * REPLACE THIS WITH YOUR ACTUAL AUTHORITY
         */
        authority: import.meta.env.VITE_ENTRA_AUTHORITY || 'https://login.microsoftonline.com/common',

        /**
         * The redirect URI - where Azure sends the user after successful authentication
         * 
         * This must match one of the redirect URIs configured in your Entra ID app registration.
         * In development, this is typically http://localhost:5173 (or your Vite dev server port)
         */
        redirectUri: window.location.origin,

        /**
         * The URI to redirect to after logout
         */
        postLogoutRedirectUri: window.location.origin,
    },
    cache: {
        /**
         * Cache location: "localStorage" or "sessionStorage"
         * 
         * localStorage: Persists across browser sessions
         * sessionStorage: Cleared when browser session ends
         */
        cacheLocation: 'sessionStorage' as const,

        /**
         * Store auth state in cache to prevent issues with popup redirects
         */
        storeAuthStateInCookie: false, // Set to true if you're using IE or Edge
    },
};

/**
 * Scopes define the permissions your app needs
 * 
 * These are the permissions you request from the user when they sign in.
 * Default scopes are always included and provide basic access to user info.
 */
export const loginRequest = {
    scopes: [
        /**
         * User.Read: Allows the app to read the user's basic profile
         * This is a common permission for most applications
         */
        'User.Read',
        
        /**
         * You can add additional scopes here as needed
         * Examples:
         * - 'User.Read.All' - Read all users' profiles
         * - 'Mail.Read' - Read user's email
         * - 'Calendars.ReadWrite' - Access user's calendar
         */
    ],
};

/**
 * Initialize the PublicClientApplication instance
 * 
 * This is the main MSAL object that handles all authentication operations.
 * It's created with the configuration above and will be used throughout the app.
 */
export const msalInstance = new PublicClientApplication(msalConfig);

/**
 * Initialize the MSAL instance
 * 
 * This prepares the MSAL library to handle incoming authentication responses.
 * It should be called when the app starts up.
 */
const initializeMsal = async () => {
    try {
        await msalInstance.initialize();
    } catch (error) {
        console.error('Error initializing MSAL:', error);
    }
};

// Auto-initialize when this module loads
initializeMsal();
