/**
 * About Page Component
 * 
 * This is a publicly accessible page that provides information about
 * the application and the Microsoft Entra ID integration.
 * 
 * No authentication is required to view this page.
 */

import React from 'react';
import { Link } from 'react-router-dom';

/**
 * About Component
 * 
 * Displays information about the demo application,
 * Microsoft Entra ID, and how to use the authentication features.
 */
export const About: React.FC = () => {
    return (
        <div style={{ 
            maxWidth: '800px', 
            margin: '0 auto', 
            padding: '2rem' 
        }}>
            {/* Navigation */}
            <nav style={{ marginBottom: '2rem' }}>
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
            </nav>

            <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>
                About This Demo
            </h1>

            {/* Project Overview */}
            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem', color: '#333' }}>
                    📋 Project Overview
                </h2>
                <p style={{ lineHeight: '1.6', marginBottom: '1rem' }}>
                    This is a starter template demonstrating Microsoft Entra ID (formerly Azure Active Directory)
                    authentication integration in a React + TypeScript application.
                </p>
                <p style={{ lineHeight: '1.6' }}>
                    The project showcases best practices for implementing authentication, including protected routes,
                    public routes, and proper token management for secure API calls.
                </p>
            </section>

            {/* Technologies Used */}
            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem', color: '#333' }}>
                    🛠️ Technologies Used
                </h2>
                <ul style={{ lineHeight: '1.8', paddingLeft: '1.5rem' }}>
                    <li><strong>React 19</strong> - UI library for building the user interface</li>
                    <li><strong>TypeScript</strong> - Type-safe JavaScript for better code quality</li>
                    <li><strong>Vite</strong> - Fast build tool and development server</li>
                    <li><strong>React Router DOM</strong> - Client-side routing for navigation</li>
                    <li><strong>Microsoft Authentication Library (MSAL)</strong> - Library for Entra ID authentication</li>
                    <li><strong>Microsoft Entra ID</strong> - Identity and access management service</li>
                </ul>
            </section>

            {/* Features */}
            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem', color: '#333' }}>
                    ✨ Key Features
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ 
                        padding: '1rem', 
                        background: '#f5f5f5', 
                        borderRadius: '6px' 
                    }}>
                        <h3 style={{ marginBottom: '0.5rem' }}>🔐 Secure Authentication</h3>
                        <p style={{ margin: 0, color: '#666' }}>
                            Uses Microsoft Entra ID for secure, enterprise-grade authentication
                        </p>
                    </div>
                    <div style={{ 
                        padding: '1rem', 
                        background: '#f5f5f5', 
                        borderRadius: '6px' 
                    }}>
                        <h3 style={{ marginBottom: '0.5rem' }}>🛡️ Protected Routes</h3>
                        <p style={{ margin: 0, color: '#666' }}>
                            Routes that require authentication automatically redirect unauthenticated users
                        </p>
                    </div>
                    <div style={{ 
                        padding: '1rem', 
                        background: '#f5f5f5', 
                        borderRadius: '6px' 
                    }}>
                        <h3 style={{ marginBottom: '0.5rem' }}>🌐 Public Routes</h3>
                        <p style={{ margin: 0, color: '#666' }}>
                            Accessible pages that don't require authentication
                        </p>
                    </div>
                    <div style={{ 
                        padding: '1rem', 
                        background: '#f5f5f5', 
                        borderRadius: '6px' 
                    }}>
                        <h3 style={{ marginBottom: '0.5rem' }}>🔑 Token Management</h3>
                        <p style={{ margin: 0, color: '#666' }}>
                            Automatic token acquisition and refresh for authenticated API calls
                        </p>
                    </div>
                    <div style={{ 
                        padding: '1rem', 
                        background: '#f5f5f5', 
                        borderRadius: '6px' 
                    }}>
                        <h3 style={{ marginBottom: '0.5rem' }}>🚨 Error Handling</h3>
                        <p style={{ margin: 0, color: '#666' }}>
                            Proper 404 pages for non-existent routes
                        </p>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem', color: '#333' }}>
                    🔄 How Authentication Works
                </h2>
                <ol style={{ lineHeight: '1.8', paddingLeft: '1.5rem' }}>
                    <li>
                        User clicks "Login" - App opens a popup window to Microsoft Entra ID
                    </li>
                    <li>
                        User enters credentials - Microsoft authenticates the user
                    </li>
                    <li>
                        Token issued - Entra ID returns an access token to the app
                    </li>
                    <li>
                        User authenticated - App stores the token and updates auth state
                    </li>
                    <li>
                        Access protected resources - Token used to authenticate API requests
                    </li>
                    <li>
                        User logs out - Token is cleared and session ends
                    </li>
                </ol>
            </section>

            {/* Getting Started */}
            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem', color: '#333' }}>
                    🚀 Getting Started
                </h2>
                <ol style={{ lineHeight: '1.8', paddingLeft: '1.5rem' }}>
                    <li>
                        Create an Entra ID app registration in Azure Portal
                    </li>
                    <li>
                        Configure redirect URIs for your development environment
                    </li>
                    <li>
                        Copy the Client ID and Tenant ID from Azure Portal
                    </li>
                    <li>
                        Create a <code>.env</code> file with your credentials
                    </li>
                    <li>
                        Run <code>npm run dev</code> to start the development server
                    </li>
                </ol>
            </section>

            {/* Environment Variables */}
            <section style={{ 
                background: '#fff3cd', 
                padding: '1.5rem', 
                borderRadius: '6px',
                marginBottom: '2rem' 
            }}>
                <h3 style={{ marginBottom: '1rem', color: '#856404' }}>
                    📝 Environment Variables Needed
                </h3>
                <pre style={{ 
                    background: '#fff', 
                    padding: '1rem', 
                    borderRadius: '4px',
                    overflow: 'auto',
                    fontSize: '0.9rem'
                }}>
{`VITE_ENTRA_CLIENT_ID=your-client-id-here
VITE_ENTRA_AUTHORITY=https://login.microsoftonline.com/your-tenant-id`}
                </pre>
            </section>

            {/* Learn More */}
            <section>
                <h2 style={{ marginBottom: '1rem', color: '#333' }}>
                    📚 Learn More
                </h2>
                <ul style={{ lineHeight: '1.8', paddingLeft: '1.5rem' }}>
                    <li>
                        <a 
                            href="https://learn.microsoft.com/entra/identity-platform/"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: '#0066cc' }}
                        >
                            Microsoft Entra ID Documentation →
                        </a>
                    </li>
                    <li>
                        <a 
                            href="https://github.com/AzureAD/microsoft-authentication-library-for-js"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: '#0066cc' }}
                        >
                            MSAL.js GitHub Repository →
                        </a>
                    </li>
                    <li>
                        <a 
                            href="https://reactrouter.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: '#0066cc' }}
                        >
                            React Router Documentation →
                        </a>
                    </li>
                </ul>
            </section>
        </div>
    );
};
