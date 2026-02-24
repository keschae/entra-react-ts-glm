/**
 * Main Application Entry Point
 * 
 * This file is the entry point for the React application.
 * It sets up the root component and wraps it with necessary providers.
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MsalProvider } from '@azure/msal-react';
import { msalInstance } from './auth/config';
import { AuthProvider } from './auth/AuthContext';
import App from './App.tsx';
import './index.css';

/**
 * Create the root element
 * This attaches React to the DOM element with id 'root' in index.html
 */
createRoot(document.getElementById('root')!).render(
    <StrictMode>
        {/* 
            MsalProvider - MSAL React Provider
            Provides Microsoft Authentication Library context to the entire app.
            This enables the use of MSAL hooks throughout the component tree.
            
            Props:
            - instance: The initialized MSAL PublicClientApplication instance
        */}
        <MsalProvider instance={msalInstance}>
            {/*
                AuthProvider - Custom Authentication Context Provider
                Provides custom authentication state and methods to the app.
                Wraps MSAL functionality in a more convenient React-friendly API.
                
                This provider gives components access to:
                - Authentication status (isLoading, isAuthenticated)
                - User information
                - Login/logout methods
                - Access token acquisition
            */}
            <AuthProvider>
                {/* 
                    App Component
                    The main application component containing routes and UI
                */}
                <App />
            </AuthProvider>
        </MsalProvider>
    </StrictMode>
);
