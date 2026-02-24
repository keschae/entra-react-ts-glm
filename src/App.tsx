/**
 * App Component - Main Application Routes
 * 
 * This component defines the routing structure for the application.
 * It sets up both public and protected routes using React Router.
 * 
 * Route Structure:
 * 
 * Public Routes (Accessible to all):
 * - /        -> Home page
 * - /about   -> About page
 * - /contact -> Contact page
 * - /login   -> Login page
 * 
 * Protected Routes (Require authentication):
 * - /dashboard -> Dashboard page
 * - /profile   -> Profile page
 * - /settings  -> Settings page
 * 
 * Error Routes:
 * - * (catch-all) -> 404 Not Found page
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { NotFound } from './pages/NotFound';

/**
 * App Component
 * 
 * The root component that contains all routes for the application.
 * Wrapped in BrowserRouter to enable client-side routing.
 */
function App() {
    return (
        <BrowserRouter>
            {/*
                Routes Component
                Container for all route definitions.
                Only the first matching route will be rendered.
            */}
            <Routes>
                {/* 
                    PUBLIC ROUTES
                    These pages are accessible to everyone, regardless of authentication status.
                */}

                {/* Home Page - Default route */}
                <Route path="/" element={<Home />} />

                {/* About Page - Information about the app */}
                <Route path="/about" element={<About />} />

                {/* Contact Page - Contact form */}
                <Route path="/contact" element={<Contact />} />

                {/* Login Page - Authentication */}
                <Route path="/login" element={<Login />} />

                {/* 
                    PROTECTED ROUTES
                    These pages require authentication. If a user is not authenticated,
                    the ProtectedRoute component will redirect them to the login page.
                    
                    The ProtectedRoute component wraps the page content and handles
                    the authentication check automatically.
                */}

                {/* Dashboard - Main protected page for authenticated users */}
                <Route 
                    path="/dashboard" 
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    } 
                />

                {/* Profile - User profile management */}
                <Route 
                    path="/profile" 
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    } 
                />

                {/* Settings - User settings and preferences */}
                <Route 
                    path="/settings" 
                    element={
                        <ProtectedRoute>
                            <Settings />
                        </ProtectedRoute>
                    } 
                />

                {/* 
                    404 CATCH-ALL ROUTE
                    This route matches any path that doesn't match the routes above.
                    It should be placed last in the Routes list.
                    
                    The "*" (wildcard) path matches everything.
                */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
