/**
 * Protected Route Component
 * 
 * This component wraps routes that require authentication.
 * It checks if the user is authenticated before rendering the protected content.
 * If the user is not authenticated, it redirects to a login page.
 * 
 * Usage:
 * ```tsx
 * <Route path="/dashboard" element={
 *   <ProtectedRoute>
 *     <Dashboard />
 *   </ProtectedRoute>
 * } />
 * ```
 */

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import type { ReactNode } from 'react';

/**
 * Props for ProtectedRoute component
 * 
 * @param children - The protected content to render if authenticated
 */
interface ProtectedRouteProps {
    children: ReactNode;
}

/**
 * ProtectedRoute Component
 * 
 * This component serves as a wrapper around any routes that require
 * the user to be authenticated. It performs the following checks:
 * 
 * 1. If authentication is still loading, show a loading indicator
 * 2. If user is authenticated, render the children (protected content)
 * 3. If user is not authenticated, redirect to the login page
 * 
 * The redirect preserves the intended destination by including the
 * current location in the state, allowing a redirect back after login.
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
    /**
     * Access authentication state and methods from the AuthContext
     * 
     * - isAuthenticated: Whether user is currently logged in
     * - isLoading: Whether authentication check is in progress
     */
    const { isAuthenticated, isLoading } = useAuth();

    /**
     * Show loading state while checking authentication
     * 
     * This prevents flickering and ensures we don't redirect
     * while authentication is being determined.
     */
    if (isLoading) {
        return (
            <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                height: '100vh' 
            }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '24px', marginBottom: '16px' }}>🔐</div>
                    <p>Verifying authentication...</p>
                </div>
            </div>
        );
    }

    /**
     * If not authenticated, redirect to login page
     * 
     * The Navigate component from react-router-dom handles the redirect.
     * We pass the current location in state so the login page can
     * redirect back to the intended page after successful login.
     */
    if (!isAuthenticated) {
        return (
            <Navigate 
                to="/login" 
                replace 
                state={{ from: window.location.pathname }} 
            />
        );
    }

    /**
     * User is authenticated, render the protected content
     * 
     * This is the actual component/page that was wrapped by ProtectedRoute.
     * For example, this could be a Dashboard, Profile, Settings, etc.
     */
    return <>{children}</>;
};

/**
 * Optional: Alternative implementation using React Router's loader pattern
 * 
 * For more advanced use cases, you can use React Router's loader feature
 * to perform authentication checks on the server side or before route rendering.
 * This is useful for preventing unauthorized users from even seeing the protected component.
 * 
 * Example:
 * ```tsx
 * import { redirect } from 'react-router-dom';
 * import { msalInstance } from '../auth/config';
 * 
 * export async function protectedLoader({ request }: LoaderFunctionArgs) {
 *   const accounts = msalInstance.getAllAccounts();
 *   if (accounts.length === 0) {
 *     return redirect('/login');
 *   }
 *   return null;
 * }
 * 
 * // Then in your route:
 * // <Route path="/dashboard" element={<Dashboard />} loader={protectedLoader} />
 * ```
 */
