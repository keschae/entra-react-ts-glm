/**
 * 404 Not Found Page Component
 * 
 * This page is displayed when a user navigates to a route that doesn't exist.
 * It's registered as a "catch-all" route in the application's routing configuration.
 * 
 * In React Router, this is typically configured using a path with a wildcard (*).
 */

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

/**
 * NotFound Component
 * 
 * Renders a friendly 404 error page with navigation options.
 * Helps users who have mistyped URLs or followed broken links.
 */
export const NotFound: React.FC = () => {
    /**
     * useNavigate provides programmatic navigation
     */
    const navigate = useNavigate();

    /**
     * Handle going back to previous page
     */
    const handleGoBack = () => {
        navigate(-1);
    };

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            padding: '1rem',
            background: '#f8f9fa'
        }}>
            <div style={{
                textAlign: 'center',
                maxWidth: '600px',
                width: '100%'
            }}>
                {/* 404 Icon/Graphic */}
                <div style={{
                    fontSize: '8rem',
                    fontWeight: 'bold',
                    color: '#0066cc',
                    marginBottom: '1rem',
                    lineHeight: 1
                }}>
                    404
                </div>

                {/* Error Message */}
                <h1 style={{ 
                    fontSize: '2rem', 
                    marginBottom: '1rem',
                    color: '#333'
                }}>
                    Page Not Found
                </h1>

                <p style={{ 
                    fontSize: '1.1rem', 
                    color: '#666',
                    marginBottom: '2rem',
                    lineHeight: '1.6'
                }}>
                    Sorry, the page you're looking for doesn't exist or has been moved.
                    Please check the URL or navigate to another page.
                </p>

                {/* Navigation Options */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    alignItems: 'center'
                }}>
                    {/* Go Back Button */}
                    <button
                        onClick={handleGoBack}
                        style={{
                            padding: '0.875rem 2rem',
                            background: '#6c757d',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '1rem',
                            fontWeight: '500',
                            cursor: 'pointer',
                            transition: 'background-color 0.2s',
                            minWidth: '200px'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.background = '#5a6268';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.background = '#6c757d';
                        }}
                    >
                        ← Go Back
                    </button>

                    {/* Home Link */}
                    <Link 
                        to="/"
                        style={{
                            padding: '0.875rem 2rem',
                            background: '#0066cc',
                            color: '#fff',
                            textDecoration: 'none',
                            borderRadius: '6px',
                            fontSize: '1rem',
                            fontWeight: '500',
                            display: 'inline-block',
                            minWidth: '200px',
                            transition: 'background-color 0.2s'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.background = '#0052a3';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.background = '#0066cc';
                        }}
                    >
                        Go to Home
                    </Link>
                </div>

                {/* Helpful Suggestions */}
                <div style={{
                    marginTop: '3rem',
                    padding: '1.5rem',
                    background: '#fff',
                    borderRadius: '8px',
                    border: '1px solid #ddd'
                }}>
                    <h3 style={{ 
                        marginBottom: '1rem',
                        color: '#333' 
                    }}>
                        Looking for something specific?
                    </h3>
                    <ul style={{ 
                        listStyle: 'none',
                        padding: 0,
                        margin: 0,
                        textAlign: 'left'
                    }}>
                        <li style={{ marginBottom: '0.75rem' }}>
                            <Link 
                                to="/"
                                style={{ 
                                    color: '#0066cc',
                                    textDecoration: 'none',
                                    fontWeight: '500'
                                }}
                            >
                                🏠 Home Page
                            </Link>
                        </li>
                        <li style={{ marginBottom: '0.75rem' }}>
                            <Link 
                                to="/about"
                                style={{ 
                                    color: '#0066cc',
                                    textDecoration: 'none',
                                    fontWeight: '500'
                                }}
                            >
                                📋 About This Demo
                            </Link>
                        </li>
                        <li style={{ marginBottom: '0.75rem' }}>
                            <Link 
                                to="/contact"
                                style={{ 
                                    color: '#0066cc',
                                    textDecoration: 'none',
                                    fontWeight: '500'
                                }}
                            >
                                📧 Contact Us
                            </Link>
                        </li>
                        <li style={{ marginBottom: '0.75rem' }}>
                            <Link 
                                to="/dashboard"
                                style={{ 
                                    color: '#0066cc',
                                    textDecoration: 'none',
                                    fontWeight: '500'
                                }}
                            >
                                📊 Dashboard (requires login)
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Technical Info (optional) */}
                <div style={{
                    marginTop: '2rem',
                    padding: '1rem',
                    background: '#fff3cd',
                    borderRadius: '6px',
                    fontSize: '0.9rem',
                    color: '#856404',
                    lineHeight: '1.5'
                }}>
                    <strong>💡 Tip:</strong> If you followed a link to get here, 
                    the link might be outdated or incorrect. Please notify the site administrator.
                </div>

                {/* Contact Support */}
                <div style={{ marginTop: '1.5rem', color: '#666', fontSize: '0.9rem' }}>
                    Need help? <Link to="/contact" style={{ color: '#0066cc' }}>
                        Contact Support
                    </Link>
                </div>
            </div>
        </div>
    );
};

/**
 * Alternative: Custom Error Boundary Component
 * 
 * For handling JavaScript errors anywhere in the app,
 * you can also use React Error Boundaries. Here's an example:
 * 
 * ```tsx
 * class ErrorBoundary extends React.Component<
 *   { children: ReactNode },
 *   { hasError: boolean; error: Error | null }
 * > {
 *   constructor(props: { children: ReactNode }) {
 *     super(props);
 *     this.state = { hasError: false, error: null };
 *   }
 * 
 *   static getDerivedStateFromError(error: Error) {
 *     return { hasError: true, error };
 *   }
 * 
 *   componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
 *     console.error('Error caught by boundary:', error, errorInfo);
 *   }
 * 
 *   render() {
 *     if (this.state.hasError) {
 *       return (
 *         <div>
 *           <h1>Something went wrong!</h1>
 *           <p>{this.state.error?.message}</p>
 *           <Link to="/">Go Home</Link>
 *         </div>
 *       );
 *     }
 *     return this.props.children;
 *   }
 * }
 * 
 * // Usage:
 * // <ErrorBoundary>
 * //   <App />
 * // </ErrorBoundary>
 * ```
 */
