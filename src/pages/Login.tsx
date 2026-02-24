/**
 * Login Page Component
 * 
 * This is the page where users authenticate using Microsoft Entra ID.
 * It provides a login button that opens a popup for authentication.
 * 
 * After successful login, the user is redirected to the page they
 * originally tried to access, or to the dashboard if no redirect is set.
 */

import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

/**
 * Login Component
 * 
 * Renders a login page with a Microsoft Entra ID sign-in button.
 * Handles the redirect logic after successful authentication.
 */
export const Login: React.FC = () => {
    /**
     * useAuth provides access to authentication state and methods
     */
    const { isAuthenticated, login, isLoading } = useAuth();

    /**
     * useNavigate allows programmatic navigation
     */
    const navigate = useNavigate();

    /**
     * useLocation provides access to the current location object
     * This includes any state passed from the ProtectedRoute component
     */
    const location = useLocation();

    /**
     * Get the redirect path from location state
     * If user tried to access a protected route, 'from' contains that path
     * Default to dashboard if no redirect specified
     */
    const from = (location.state as { from?: string })?.from || '/dashboard';

    /**
     * Local state for handling login errors
     */
    const [error, setError] = useState<string | null>(null);
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    /**
     * Effect: Redirect authenticated users
     * 
     * If a user navigates to the login page while already authenticated,
     * automatically redirect them to the intended destination.
     */
    useEffect(() => {
        if (isAuthenticated && !isLoading) {
            navigate(from, { replace: true });
        }
    }, [isAuthenticated, isLoading, navigate, from]);

    /**
     * Handle login button click
     * 
     * Initiates the Microsoft Entra ID login process.
     * On success, the user will be redirected by the useEffect above.
     */
    const handleLogin = async () => {
        setError(null);
        setIsLoggingIn(true);

        try {
            /**
             * Call the login method from AuthContext
             * This opens a popup window for Microsoft Entra ID authentication
             */
            await login();

            /**
             * Navigation will be handled by the useEffect above
             * once isAuthenticated becomes true
             */
        } catch (err) {
            /**
             * Handle login errors
             * Common errors include:
             * - user_cancelled: User closed the popup without signing in
             * - interaction_required: Additional interaction needed
             * - network errors: Connection issues
             */
            console.error('Login error:', err);
            
            // Set user-friendly error message
            if (err instanceof Error) {
                if (err.message.includes('user_cancelled')) {
                    setError('Login was cancelled. Please try again.');
                } else if (err.message.includes('popup_window')) {
                    setError('Popup was blocked. Please allow popups for this site and try again.');
                } else {
                    setError('An error occurred during login. Please try again.');
                }
            } else {
                setError('An unexpected error occurred. Please try again.');
            }
        } finally {
            setIsLoggingIn(false);
        }
    };

    /**
     * If user is already authenticated, don't render the login page
     * The useEffect will redirect them shortly
     */
    if (isAuthenticated || isLoading) {
        return (
            <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                height: '100vh' 
            }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '24px', marginBottom: '16px' }}>🔄</div>
                    <p>Redirecting...</p>
                </div>
            </div>
        );
    }

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '1rem'
        }}>
            {/* Login Card */}
            <div style={{
                background: '#fff',
                borderRadius: '12px',
                padding: '2.5rem',
                maxWidth: '450px',
                width: '100%',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)'
            }}>
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ 
                        fontSize: '3rem', 
                        marginBottom: '1rem' 
                    }}>
                        🔐
                    </div>
                    <h1 style={{ 
                        fontSize: '1.75rem', 
                        margin: '0 0 0.5rem 0' 
                    }}>
                        Sign In
                    </h1>
                    <p style={{ 
                        color: '#666', 
                        margin: 0 
                    }}>
                        Sign in with your Microsoft account to continue
                    </p>
                </div>

                {/* Error Message */}
                {error && (
                    <div style={{
                        background: '#f8d7da',
                        color: '#721c24',
                        padding: '1rem',
                        borderRadius: '6px',
                        marginBottom: '1.5rem',
                        border: '1px solid #f5c6cb',
                        fontSize: '0.95rem'
                    }}>
                        ⚠️ {error}
                    </div>
                )}

                {/* Login Button */}
                <button
                    onClick={handleLogin}
                    disabled={isLoggingIn}
                    style={{
                        width: '100%',
                        padding: '1rem',
                        background: isLoggingIn ? '#6c757d' : '#2f2f2f',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '1rem',
                        fontWeight: '600',
                        cursor: isLoggingIn ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.75rem',
                        marginBottom: '1.5rem',
                        transition: 'background-color 0.2s'
                    }}
                >
                    <svg 
                        width="24" 
                        height="24" 
                        viewBox="0 0 21 21" 
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ display: 'block' }}
                    >
                        <rect 
                            x="1" 
                            y="1" 
                            width="9" 
                            height="9" 
                            fill="#f25022"
                        />
                        <rect 
                            x="11" 
                            y="1" 
                            width="9" 
                            height="9" 
                            fill="#7fba00"
                        />
                        <rect 
                            x="1" 
                            y="11" 
                            width="9" 
                            height="9" 
                            fill="#00a4ef"
                        />
                        <rect 
                            x="11" 
                            y="11" 
                            width="9" 
                            height="9" 
                            fill="#ffb900"
                        />
                    </svg>
                    {isLoggingIn ? 'Signing in...' : 'Sign in with Microsoft'}
                </button>

                {/* Info Section */}
                <div style={{
                    padding: '1rem',
                    background: '#f8f9fa',
                    borderRadius: '6px',
                    fontSize: '0.9rem',
                    color: '#666',
                    lineHeight: '1.5'
                }}>
                    <div style={{ marginBottom: '0.75rem' }}>
                        <strong>🔒 Secure Login</strong>
                    </div>
                    <div>
                        You will be redirected to Microsoft's secure sign-in page.
                        Your credentials are never shared with this application.
                    </div>
                </div>

                {/* Additional Info */}
                <div style={{
                    marginTop: '1.5rem',
                    paddingTop: '1.5rem',
                    borderTop: '1px solid #eee',
                    fontSize: '0.9rem',
                    color: '#666',
                    textAlign: 'center'
                }}>
                    <div style={{ marginBottom: '0.5rem' }}>
                        By signing in, you agree to our Terms of Service and Privacy Policy.
                    </div>
                    <a 
                        href="/about"
                        style={{ color: '#0066cc', textDecoration: 'none' }}
                    >
                        Learn more about this demo
                    </a>
                </div>

                {/* Demo Mode Hint */}
                <div style={{
                    marginTop: '1rem',
                    padding: '0.75rem',
                    background: '#fff3cd',
                    borderRadius: '6px',
                    fontSize: '0.85rem',
                    color: '#856404',
                    textAlign: 'center'
                }}>
                    💡 <strong>Setup Required:</strong> Configure your Entra ID credentials 
                    in the <code>.env</code> file to enable sign-in.
                </div>

                {/* Back to Home */}
                <div style={{
                    marginTop: '1rem',
                    textAlign: 'center',
                    fontSize: '0.9rem'
                }}>
                    <a 
                        href="/"
                        style={{ color: '#0066cc', textDecoration: 'none' }}
                    >
                        ← Back to Home
                    </a>
                </div>
            </div>
        </div>
    );
};
