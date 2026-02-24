/**
 * Settings Page Component
 * 
 * This is a protected page for user settings and preferences.
 * Only authenticated users can access this page.
 * 
 * In a real application, these settings would be stored in a backend
 * database and persisted across sessions.
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

/**
 * Settings Component
 * 
 * Demonstrates various types of settings a user might configure.
 * Changes are simulated for this demo (not persisted).
 */
export const Settings: React.FC = () => {
    /**
     * Access authentication state from AuthContext
     */
    const { user } = useAuth();

    /**
     * Settings state
     * In a real app, this would be loaded from a backend API
     */
    const [settings, setSettings] = useState({
        // Notifications
        emailNotifications: true,
        pushNotifications: false,
        marketingEmails: false,
        digestFrequency: 'daily' as 'daily' | 'weekly' | 'monthly',
        
        // Appearance
        theme: 'light' as 'light' | 'dark' | 'system',
        language: 'en',
        
        // Privacy
        profileVisibility: 'private' as 'public' | 'private',
        showOnlineStatus: true,
        
        // Security (read-only for demo)
        twoFactorEnabled: false,
    });

    /**
     * Save confirmation state
     */
    const [showSaved, setShowSaved] = useState(false);

    /**
     * Handle checkbox toggle
     */
    const handleToggle = (key: keyof typeof settings) => {
        setSettings(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    /**
     * Handle select change
     */
    const handleSelect = (key: keyof typeof settings, value: string) => {
        setSettings(prev => ({
            ...prev,
            [key]: value
        }));
    };

    /**
     * Save settings (simulated)
     */
    const handleSave = () => {
        // In a real app, this would make an API call
        console.log('Saving settings:', settings);
        setShowSaved(true);
        setTimeout(() => setShowSaved(false), 3000);
    };

    return (
        <div style={{ 
            maxWidth: '800px', 
            margin: '0 auto', 
            padding: '2rem' 
        }}>
            {/* Navigation */}
            <nav style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link 
                    to="/dashboard"
                    style={{ 
                        color: '#0066cc', 
                        textDecoration: 'none',
                        fontWeight: '500' 
                    }}
                >
                    ← Back to Dashboard
                </Link>
                <Link 
                    to="/profile"
                    style={{ 
                        color: '#0066cc', 
                        textDecoration: 'none',
                        fontWeight: '500' 
                    }}
                >
                    My Profile →
                </Link>
            </nav>

            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                Settings
            </h1>
            <p style={{ color: '#666', marginBottom: '2rem' }}>
                Manage your account settings and preferences
            </p>

            {/* Save Confirmation */}
            {showSaved && (
                <div style={{
                    background: '#d4edda',
                    color: '#155724',
                    padding: '1rem',
                    borderRadius: '6px',
                    marginBottom: '1.5rem',
                    border: '1px solid #c3e6cb'
                }}>
                    ✅ Settings saved successfully!
                </div>
            )}

            {/* Notifications Section */}
            <section style={{ 
                marginBottom: '2rem',
                background: '#fff',
                border: '1px solid #ddd',
                borderRadius: '8px',
                overflow: 'hidden'
            }}>
                <div style={{ 
                    padding: '1.25rem',
                    background: '#f8f9fa',
                    borderBottom: '1px solid #ddd'
                }}>
                    <h2 style={{ margin: 0 }}>🔔 Notifications</h2>
                </div>
                <div style={{ padding: '1.5rem' }}>
                    {/* Email Notifications */}
                    <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        padding: '0.75rem 0',
                        borderBottom: '1px solid #eee'
                    }}>
                        <div>
                            <div style={{ fontWeight: '500' }}>Email Notifications</div>
                            <div style={{ fontSize: '0.9rem', color: '#666' }}>
                                Receive important updates via email
                            </div>
                        </div>
                        <label style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            cursor: 'pointer' 
                        }}>
                            <input
                                type="checkbox"
                                checked={settings.emailNotifications}
                                onChange={() => handleToggle('emailNotifications')}
                                style={{ width: '18px', height: '18px' }}
                            />
                        </label>
                    </div>

                    {/* Push Notifications */}
                    <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        padding: '0.75rem 0',
                        borderBottom: '1px solid #eee'
                    }}>
                        <div>
                            <div style={{ fontWeight: '500' }}>Push Notifications</div>
                            <div style={{ fontSize: '0.9rem', color: '#666' }}>
                                Receive browser push notifications
                            </div>
                        </div>
                        <label style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            cursor: 'pointer' 
                        }}>
                            <input
                                type="checkbox"
                                checked={settings.pushNotifications}
                                onChange={() => handleToggle('pushNotifications')}
                                style={{ width: '18px', height: '18px' }}
                            />
                        </label>
                    </div>

                    {/* Marketing Emails */}
                    <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        padding: '0.75rem 0'
                    }}>
                        <div>
                            <div style={{ fontWeight: '500' }}>Marketing Emails</div>
                            <div style={{ fontSize: '0.9rem', color: '#666' }}>
                                Receive promotional content and offers
                            </div>
                        </div>
                        <label style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            cursor: 'pointer' 
                        }}>
                            <input
                                type="checkbox"
                                checked={settings.marketingEmails}
                                onChange={() => handleToggle('marketingEmails')}
                                style={{ width: '18px', height: '18px' }}
                            />
                        </label>
                    </div>

                    {/* Digest Frequency */}
                    <div style={{ marginTop: '1.25rem' }}>
                        <label style={{ 
                            display: 'block', 
                            marginBottom: '0.5rem',
                            fontWeight: '500'
                        }}>
                            Email Digest Frequency
                        </label>
                        <select
                            value={settings.digestFrequency}
                            onChange={(e) => handleSelect('digestFrequency', e.target.value)}
                            style={{
                                width: '100%',
                                maxWidth: '300px',
                                padding: '0.625rem',
                                border: '1px solid #ddd',
                                borderRadius: '6px',
                                fontSize: '1rem',
                                backgroundColor: '#fff'
                            }}
                        >
                            <option value="daily">Daily</option>
                            <option value="weekly">Weekly</option>
                            <option value="monthly">Monthly</option>
                        </select>
                    </div>
                </div>
            </section>

            {/* Appearance Section */}
            <section style={{ 
                marginBottom: '2rem',
                background: '#fff',
                border: '1px solid #ddd',
                borderRadius: '8px',
                overflow: 'hidden'
            }}>
                <div style={{ 
                    padding: '1.25rem',
                    background: '#f8f9fa',
                    borderBottom: '1px solid #ddd'
                }}>
                    <h2 style={{ margin: 0 }}>🎨 Appearance</h2>
                </div>
                <div style={{ padding: '1.5rem' }}>
                    {/* Theme */}
                    <div style={{ marginBottom: '1.25rem' }}>
                        <label style={{ 
                            display: 'block', 
                            marginBottom: '0.5rem',
                            fontWeight: '500'
                        }}>
                            Theme
                        </label>
                        <select
                            value={settings.theme}
                            onChange={(e) => handleSelect('theme', e.target.value)}
                            style={{
                                width: '100%',
                                maxWidth: '300px',
                                padding: '0.625rem',
                                border: '1px solid #ddd',
                                borderRadius: '6px',
                                fontSize: '1rem',
                                backgroundColor: '#fff'
                            }}
                        >
                            <option value="light">Light</option>
                            <option value="dark">Dark</option>
                            <option value="system">System Default</option>
                        </select>
                    </div>

                    {/* Language */}
                    <div>
                        <label style={{ 
                            display: 'block', 
                            marginBottom: '0.5rem',
                            fontWeight: '500'
                        }}>
                            Language
                        </label>
                        <select
                            value={settings.language}
                            onChange={(e) => handleSelect('language', e.target.value)}
                            style={{
                                width: '100%',
                                maxWidth: '300px',
                                padding: '0.625rem',
                                border: '1px solid #ddd',
                                borderRadius: '6px',
                                fontSize: '1rem',
                                backgroundColor: '#fff'
                            }}
                        >
                            <option value="en">English</option>
                            <option value="es">Español</option>
                            <option value="fr">Français</option>
                            <option value="de">Deutsch</option>
                            <option value="zh">中文</option>
                        </select>
                    </div>
                </div>
            </section>

            {/* Privacy Section */}
            <section style={{ 
                marginBottom: '2rem',
                background: '#fff',
                border: '1px solid #ddd',
                borderRadius: '8px',
                overflow: 'hidden'
            }}>
                <div style={{ 
                    padding: '1.25rem',
                    background: '#f8f9fa',
                    borderBottom: '1px solid #ddd'
                }}>
                    <h2 style={{ margin: 0 }}>🔒 Privacy</h2>
                </div>
                <div style={{ padding: '1.5rem' }}>
                    {/* Profile Visibility */}
                    <div style={{ marginBottom: '1.25rem' }}>
                        <label style={{ 
                            display: 'block', 
                            marginBottom: '0.5rem',
                            fontWeight: '500'
                        }}>
                            Profile Visibility
                        </label>
                        <select
                            value={settings.profileVisibility}
                            onChange={(e) => handleSelect('profileVisibility', e.target.value)}
                            style={{
                                width: '100%',
                                maxWidth: '300px',
                                padding: '0.625rem',
                                border: '1px solid #ddd',
                                borderRadius: '6px',
                                fontSize: '1rem',
                                backgroundColor: '#fff'
                            }}
                        >
                            <option value="public">Public</option>
                            <option value="private">Private</option>
                        </select>
                        <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '0.5rem', margin: 0 }}>
                            {settings.profileVisibility === 'public' 
                                ? 'Anyone can view your profile'
                                : 'Only you can view your profile'}
                        </p>
                    </div>

                    {/* Show Online Status */}
                    <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center'
                    }}>
                        <div>
                            <div style={{ fontWeight: '500' }}>Show Online Status</div>
                            <div style={{ fontSize: '0.9rem', color: '#666' }}>
                                Let others see when you're online
                            </div>
                        </div>
                        <label style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            cursor: 'pointer' 
                        }}>
                            <input
                                type="checkbox"
                                checked={settings.showOnlineStatus}
                                onChange={() => handleToggle('showOnlineStatus')}
                                style={{ width: '18px', height: '18px' }}
                            />
                        </label>
                    </div>
                </div>
            </section>

            {/* Security Section (Read-only for demo) */}
            <section style={{ 
                marginBottom: '2rem',
                background: '#fff',
                border: '1px solid #ddd',
                borderRadius: '8px',
                overflow: 'hidden'
            }}>
                <div style={{ 
                    padding: '1.25rem',
                    background: '#f8f9fa',
                    borderBottom: '1px solid #ddd'
                }}>
                    <h2 style={{ margin: 0 }}>🛡️ Security</h2>
                </div>
                <div style={{ padding: '1.5rem' }}>
                    <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        marginBottom: '1rem'
                    }}>
                        <div>
                            <div style={{ fontWeight: '500' }}>Two-Factor Authentication</div>
                            <div style={{ fontSize: '0.9rem', color: '#666' }}>
                                Add an extra layer of security
                            </div>
                        </div>
                        <span style={{
                            padding: '0.25rem 0.75rem',
                            borderRadius: '12px',
                            fontSize: '0.85rem',
                            fontWeight: '500',
                            background: settings.twoFactorEnabled 
                                ? '#d4edda' 
                                : '#f8d7da',
                            color: settings.twoFactorEnabled 
                                ? '#155724' 
                                : '#721c24'
                        }}>
                            {settings.twoFactorEnabled ? 'Enabled' : 'Disabled'}
                        </span>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: '#666', margin: 0 }}>
                        ℹ️ Two-factor authentication is managed through Microsoft Entra ID settings.
                        Visit the Azure Portal to configure this feature.
                    </p>
                </div>
            </section>

            {/* Save Button */}
            <div style={{ 
                position: 'sticky', 
                bottom: '0', 
                background: '#fff',
                padding: '1.5rem 0',
                borderTop: '1px solid #ddd',
                marginTop: '2rem'
            }}>
                <button
                    onClick={handleSave}
                    style={{
                        width: '100%',
                        padding: '0.875rem',
                        background: '#0066cc',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '1rem',
                        fontWeight: '500',
                        cursor: 'pointer'
                    }}
                >
                    Save Settings
                </button>
            </div>

            {/* Info Note */}
            <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                background: '#fff3cd',
                borderRadius: '6px',
                fontSize: '0.9rem',
                color: '#856404'
            }}>
                💡 <strong>Note:</strong> Settings in this demo are not persisted.
                In a real application, they would be saved to a backend database.
            </div>
        </div>
    );
};
