/**
 * Authentication Context
 * 
 * This context provides authentication state and methods throughout the application.
 * It wraps the MSAL functionality in a React-friendly way and provides:
 * - Current user information
 * - Login/logout functionality
 * - Authentication status (loading, authenticated, unauthenticated)
 * - Token acquisition for API calls
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { useMsal } from '@azure/msal-react';
import { InteractionRequiredAuthError } from '@azure/msal-browser';
import { loginRequest } from './config';

/**
 * User information interface
 */
interface UserInfo {
    displayName: string;
    email: string;
    username: string;
    userId: string;
}

/**
 * Authentication Context Type
 * 
 * Defines what the AuthContext provides to consumers
 */
interface AuthContextType {
    /**
     * Whether authentication is currently loading
     */
    isLoading: boolean;
    
    /**
     * Whether the user is currently authenticated
     */
    isAuthenticated: boolean;
    
    /**
     * User information if authenticated, null otherwise
     */
    user: UserInfo | null;
    
    /**
     * Function to initiate login
     */
    login: () => Promise<void>;
    
    /**
     * Function to initiate logout
     */
    logout: () => Promise<void>;
    
    /**
     * Function to get an access token for API calls
     * @returns The access token string
     */
    getAccessToken: () => Promise<string>;
}

/**
 * Create the authentication context
 * This will be null by default and populated by the AuthProvider
 */
const AuthContext = createContext<AuthContextType | null>(null);

/**
 * Authentication Provider Component
 * 
 * Wraps the application and provides authentication state to all children.
 * Uses MSAL hooks internally to interact with Microsoft Entra ID.
 */
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    /**
     * MSAL React hooks provide access to authentication functionality
     * - instance: The MSAL PublicClientApplication instance
     * - accounts: Array of signed-in accounts
     * - inProgress: Current authentication operation status
     */
    const { instance, accounts, inProgress } = useMsal();
    
    // State for loading status
    const [isLoading, setIsLoading] = useState(true);
    
    // State for user information
    const [user, setUser] = useState<UserInfo | null>(null);

    /**
     * Effect: Process authentication state changes
     * 
     * This effect runs whenever the MSAL accounts or inProgress status changes.
     * It updates the user state based on the current authentication status.
     */
    useEffect(() => {
        /**
         * Check if there's an active account (user is logged in)
         * and no authentication operation is in progress
         */
        if (accounts.length > 0 && inProgress === 'none') {
            /**
             * Get the first account (typically the only one for single-sign-on scenarios)
             */
            const account = accounts[0];
            
            /**
             * Extract user information from the account
             * MSAL stores claims about the user in the idTokenClaims property
             */
            const userInfo: UserInfo = {
                displayName: account.name || (account.idTokenClaims?.name as string) || 'Unknown User',
                email: account.username || (account.idTokenClaims?.email as string) || '',
                username: account.username,
                userId: account.localAccountId || account.homeAccountId,
            };
            
            setUser(userInfo);
            setIsLoading(false);
        } else if (inProgress === 'none') {
            /**
             * No accounts and no operation in progress means user is not authenticated
             */
            setUser(null);
            setIsLoading(false);
        }
    }, [accounts, inProgress]);

    /**
     * Login function
     * 
     * Initiates the login process using a popup window.
     * This is the recommended approach for single-page applications.
     */
    const login = async (): Promise<void> => {
        try {
            /**
             * instance.loginPopup() opens a popup window for authentication
             * loginRequest contains the scopes (permissions) we're requesting
             */
            await instance.loginPopup(loginRequest);
        } catch (error) {
            /**
             * Handle authentication errors
             * Common errors:
             * - user_cancelled: User closed the popup
             * - interaction_required: Additional interaction needed
             */
            console.error('Login failed:', error);
            throw error;
        }
    };

    /**
     * Logout function
     * 
     * Logs out the current user and clears the session.
     */
    const logout = async (): Promise<void> => {
        try {
            /**
             * instance.logoutPopup() logs out the user using a popup
             * This ensures proper cleanup of the authentication session
             */
            await instance.logoutPopup();
            
            /**
             * Clear user state after successful logout
             */
            setUser(null);
        } catch (error) {
            console.error('Logout failed:', error);
            throw error;
        }
    };

    /**
     * Get Access Token function
     * 
     * Retrieves an access token that can be used to make authenticated API calls.
     * This token proves the user's identity and permissions to backend services.
     */
    const getAccessToken = async (): Promise<string> => {
        try {
            /**
             * Try to silently acquire a token from the cache
             * This works if a valid token exists and hasn't expired
             */
            const response = await instance.acquireTokenSilent({
                ...loginRequest,
                account: accounts[0],
            });
            
            return response.accessToken;
        } catch (error) {
            /**
             * If silent acquisition fails (e.g., token expired), try interactive
             * InteractionRequiredAuthError means we need to prompt the user again
             */
            if (error instanceof InteractionRequiredAuthError) {
                const response = await instance.acquireTokenPopup(loginRequest);
                return response.accessToken;
            }
            
            console.error('Failed to acquire access token:', error);
            throw error;
        }
    };

    /**
     * Computed: Determine if user is authenticated
     */
    const isAuthenticated = !!user;

    /**
     * Context value object
     * This is what will be available to consumers of AuthContext
     */
    const contextValue: AuthContextType = {
        isLoading,
        isAuthenticated,
        user,
        login,
        logout,
        getAccessToken,
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};

/**
 * useAuth Hook
 * 
 * Custom hook to easily access the AuthContext.
 * Throws an error if used outside of AuthProvider.
 * 
 * Usage:
 * ```tsx
 * const { isAuthenticated, user, login, logout } = useAuth();
 * ```
 */
export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    
    return context;
};
