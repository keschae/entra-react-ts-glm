/**
 * Home Page Component
 * 
 * This is a publicly accessible page that all users can visit,
 * regardless of their authentication status.
 * 
 * It serves as the landing page of the application and provides
 * navigation to both public and protected routes.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

/**
 * Home Component
 * 
 * Displays a welcome message and navigation links.
 * The content varies based on whether the user is authenticated.
 */
export const Home: React.FC = () => {
    /**
     * Access authentication state to customize the UI
     */
    const { isAuthenticated, user } = useAuth();

    return (
        <div style={{ 
            maxWidth: '800px', 
            margin: '0 auto', 
            padding: '2rem',
            textAlign: 'center' 
        }}>
            <header style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                    Welcome to the Entra ID Demo
                </h1>
                <p style={{ fontSize: '1.2rem', color: '#666' }}>
                    A Microsoft Entra ID authentication example built with React and TypeScript
                </p>
            </header>

            {/* User Status Section */}
            <section style={{ 
                background: '#f5f5f5', 
                padding: '2rem', 
                borderRadius: '8px',
                marginBottom: '2rem' 
            }}>
                <h2 style={{ marginBottom: '1rem' }}>Your Status</h2>
                {isAuthenticated ? (
                    /**
                     * Authenticated User View
                     * Shows user information when logged in
                     */
                    <div>
                        <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
                            ✅ You are logged in as <strong>{user?.displayName}</strong>
                        </p>
                        <p style={{ color: '#666' }}>
                            Email: {user?.email}
                        </p>
                    </div>
                ) : (
                    /**
                     * Unauthenticated User View
                     * Shows a message when not logged in
                     */
                    <p style={{ fontSize: '1.1rem', color: '#666' }}>
                        👋 You are not currently logged in
                    </p>
                )}
            </section>

            {/* Public Routes Section */}
            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>🌐 Public Routes</h2>
                <p style={{ marginBottom: '1rem', color: '#666' }}>
                    These routes are accessible to everyone, regardless of authentication status.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link 
                        to="/about"
                        style={{
                            padding: '0.75rem 1.5rem',
                            background: '#e7f3ff',
                            color: '#0066cc',
                            textDecoration: 'none',
                            borderRadius: '6px',
                            fontWeight: '500'
                        }}
                    >
                        About Page
                    </Link>
                    <Link 
                        to="/contact"
                        style={{
                            padding: '0.75rem 1.5rem',
                            background: '#e7f3ff',
                            color: '#0066cc',
                            textDecoration: 'none',
                            borderRadius: '6px',
                            fontWeight: '500'
                        }}
                    >
                        Contact Page
                    </Link>
                </div>
            </section>

            {/* Protected Routes Section */}
            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>🔐 Protected Routes</h2>
                <p style={{ marginBottom: '1rem', color: '#666' }}>
                    These routes require authentication. You will be prompted to login if not authenticated.
                </p>
                {isAuthenticated ? (
                    /**
                     * Show protected route links when authenticated
                     */
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link 
                            to="/dashboard"
                            style={{
                                padding: '0.75rem 1.5rem',
                                background: '#d4edda',
                                color: '#155724',
                                textDecoration: 'none',
                                borderRadius: '6px',
                                fontWeight: '500'
                            }}
                        >
                            Dashboard
                        </Link>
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
                ) : (
                    /**
                     * Show a message when not authenticated
                     */
                    <div style={{ background: '#fff3cd', padding: '1rem', borderRadius: '6px' }}>
                        <p style={{ marginBottom: '0.5rem' }}>
                            ⚠️ Please log in to access protected routes
                        </p>
                        <Link 
                            to="/login"
                            style={{ color: '#856404', fontWeight: '500' }}
                        >
                            Go to Login →
                        </Link>
                    </div>
                )}
            </section>

            {/* Test Invalid Routes */}
            <section>
                <h2 style={{ marginBottom: '1rem' }}>🧪 Test Error Handling</h2>
                <p style={{ marginBottom: '1rem', color: '#666' }}>
                    Click below to see the 404 Not Found page for non-existent routes:
                </p>
                <Link 
                    to="/this-route-does-not-exist"
                    style={{
                        padding: '0.75rem 1.5rem',
                        background: '#f8d7da',
                        color: '#721c24',
                        textDecoration: 'none',
                        borderRadius: '6px',
                        fontWeight: '500'
                    }}
                >
                    Test 404 Page
                </Link>
            </section>
        </div>
    );
};
