/**
 * Dashboard Page Component
 * 
 * This is a protected page that only authenticated users can access.
 * It demonstrates accessing user data and authentication tokens.
 * 
 * If a non-authenticated user tries to access this route,
 * the ProtectedRoute component will redirect them to the login page.
 */

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

/**
 * Dashboard Component
 * 
 * Displays user information and demonstrates access token retrieval.
 * This is the main hub for authenticated users.
 */
export const Dashboard: React.FC = () => {
    /**
     * Access authentication state and methods from AuthContext
     */
    const { user, getAccessToken } = useAuth();

    /**
     * State for storing the access token
     * This demonstrates how to retrieve and display the token
     */
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [tokenError, setTokenError] = useState<string | null>(null);
    const [loadingToken, setLoadingToken] = useState(false);

    /**
     * Function to fetch and display the access token
     * 
     * This demonstrates how to get an access token for making
     * authenticated API calls to backend services.
     */
    const fetchAccessToken = async () => {
        setLoadingToken(true);
        setTokenError(null);
        
        try {
            /**
             * getAccessToken() retrieves the current access token from MSAL
             * It will use a cached token if available, or acquire a new one
             * if the cached token has expired.
             */
            const token = await getAccessToken();
            setAccessToken(token);
        } catch (error) {
            console.error('Failed to get access token:', error);
            setTokenError('Failed to retrieve access token. Please try again.');
        } finally {
            setLoadingToken(false);
        }
    };

    /**
     * Effect: Automatically fetch token on mount (optional)
     * 
     * Uncomment the line below to automatically fetch the token
     * when the dashboard loads. For this demo, we'll let the user
     * click a button to see the token.
     */
    // useEffect(() => { fetchAccessToken(); }, []);

    return (
        <div style={{ 
            maxWidth: '900px', 
            margin: '0 auto', 
            padding: '2rem' 
        }}>
            {/* Navigation */}
            <nav style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link 
                    to="/"
                    style={{ 
                        color: '#0066cc', 
                        textDecoration: 'none',
                        fontWeight: '500' 
                    }}
                >
                    ← Back to Home
                </Link>
                <Link 
                    to="/profile"
                    style={{ 
                        color: '#0066cc', 
                        textDecoration: 'none',
                        fontWeight: '500' 
                    }}
                >
                    View Profile →
                </Link>
            </nav>

            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                Welcome, {user?.displayName}! 👋
            </h1>
            <p style={{ color: '#666', marginBottom: '2rem' }}>
                You are viewing the dashboard, a protected route.
            </p>

            {/* User Information Card */}
            <section style={{ 
                background: '#f5f5f5', 
                padding: '1.5rem', 
                borderRadius: '8px',
                marginBottom: '2rem' 
            }}>
                <h2 style={{ marginBottom: '1rem' }}>👤 Your Information</h2>
                <div style={{ display: 'grid', gap: '0.75rem' }}>
                    <div>
                        <strong>Display Name:</strong> {user?.displayName}
                    </div>
                    <div>
                        <strong>Email:</strong> {user?.email}
                    </div>
                    <div>
                        <strong>Username:</strong> {user?.username}
                    </div>
                    <div>
                        <strong>User ID:</strong> 
                        <code style={{ 
                            background: '#e9ecef', 
                            padding: '0.25rem 0.5rem', 
                            borderRadius: '3px',
                            fontSize: '0.9rem' 
                        }}>
                            {user?.userId}
                        </code>
                    </div>
                </div>
            </section>

            {/* Access Token Section */}
            <section style={{ 
                background: '#e7f3ff', 
                padding: '1.5rem', 
                borderRadius: '8px',
                marginBottom: '2rem' 
            }}>
                <h2 style={{ marginBottom: '1rem' }}>🔑 Access Token</h2>
                <p style={{ marginBottom: '1rem', color: '#666' }}>
                    Access tokens are used to authenticate API calls to backend services.
                    Click the button below to retrieve your current access token.
                </p>

                <button
                    onClick={fetchAccessToken}
                    disabled={loadingToken}
                    style={{
                        padding: '0.75rem 1.5rem',
                        background: loadingToken ? '#6c757d' : '#0066cc',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '1rem',
                        fontWeight: '500',
                        cursor: loadingToken ? 'not-allowed' : 'pointer',
                        marginBottom: '1rem'
                    }}
                >
                    {loadingToken ? 'Fetching Token...' : 'Get Access Token'}
                </button>

                {/* Token Display */}
                {tokenError && (
                    <div style={{
                        background: '#f8d7da',
                        color: '#721c24',
                        padding: '1rem',
                        borderRadius: '6px',
                        marginBottom: '1rem'
                    }}>
                        ⚠️ {tokenError}
                    </div>
                )}

                {accessToken && (
                    <div>
                        <label style={{ 
                            display: 'block', 
                            marginBottom: '0.5rem',
                            fontWeight: '500'
                        }}>
                            Your Access Token:
                        </label>
                        <pre style={{
                            background: '#fff',
                            padding: '1rem',
                            borderRadius: '6px',
                            overflow: 'auto',
                            fontSize: '0.85rem',
                            maxHeight: '200px',
                            wordBreak: 'break-all'
                        }}>
                            {accessToken}
                        </pre>
                        <p style={{ 
                            marginTop: '0.5rem', 
                            fontSize: '0.9rem', 
                            color: '#666' 
                        }}>
                            💡 <strong>Tip:</strong> Use this token in the Authorization header
                            of API requests: <code>Authorization: Bearer {accessToken.substring(0, 20)}...</code>
                        </p>
                    </div>
                )}
            </section>

            {/* Protected Routes Navigation */}
            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>🛡️ Other Protected Routes</h2>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <Link 
                        to="/profile"
                        style={{
                            padding: '0.75rem 1.5rem',
                            background: '#d4edda',
                            color: '#155724',
                            textDecoration: 'none',
                            borderRadius: '6px',
                            fontWeight: '500'
                        }}
                    >
                        Profile
                    </Link>
                    <Link 
                        to="/settings"
                        style={{
                            padding: '0.75rem 1.5rem',
                            background: '#d4edda',
                            color: '#155724',
                            textDecoration: 'none',
                            borderRadius: '6px',
                            fontWeight: '500'
                        }}
                    >
                        Settings
                    </Link>
                </div>
            </section>

            {/* Info Card */}
            <div style={{
                padding: '1rem',
                background: '#fff3cd',
                borderRadius: '6px',
                border: '1px solid #ffc107'
            }}>
                <h3 style={{ marginBottom: '0.5rem', color: '#856404' }}>
                    ℹ️ About This Route
                </h3>
                <p style={{ margin: 0, color: '#856404', fontSize: '0.95rem' }}>
                    This page is protected by the <code>ProtectedRoute</code> component.
                    If you weren't logged in, you would have been automatically redirected
                    to the login page before seeing this content.
                </p>
            </div>
        </div>
    );
};
