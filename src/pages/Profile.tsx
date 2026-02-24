/**
 * Profile Page Component
 * 
 * This is a protected page that displays and allows editing of user profile information.
 * Only authenticated users can access this page.
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

/**
 * Profile Component
 * 
 * Displays detailed user profile information and allows
 * basic profile updates (simulated for this demo).
 */
export const Profile: React.FC = () => {
    /**
     * Access authentication state and methods from AuthContext
     */
    const { user, logout } = useAuth();

    /**
     * State for profile form
     * In a real app, this would be loaded from a backend API
     */
    const [isEditing, setIsEditing] = useState(false);
    const [profileData, setProfileData] = useState({
        displayName: user?.displayName || '',
        bio: '',
        department: '',
        location: '',
    });

    /**
     * Handle form input changes
     */
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setProfileData(prev => ({ ...prev, [name]: value }));
    };

    /**
     * Handle save profile (simulated)
     */
    const handleSave = () => {
        // In a real app, this would make an API call to update the profile
        console.log('Saving profile:', profileData);
        setIsEditing(false);
        alert('Profile updated successfully! (Demo only)');
    };

    /**
     * Handle cancel edit
     */
    const handleCancel = () => {
        setProfileData({
            displayName: user?.displayName || '',
            bio: '',
            department: '',
            location: '',
        });
        setIsEditing(false);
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
            </nav>

            <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>
                Your Profile
            </h1>

            {/* Profile Card */}
            <div style={{ 
                background: '#fff', 
                border: '1px solid #ddd', 
                borderRadius: '8px',
                padding: '2rem',
                marginBottom: '2rem' 
            }}>
                {/* Profile Header */}
                <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    marginBottom: '2rem',
                    paddingBottom: '1.5rem',
                    borderBottom: '1px solid #eee'
                }}>
                    {/* Avatar */}
                    <div style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        background: '#e7f3ff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2rem',
                        marginRight: '1.5rem'
                    }}>
                        {profileData.displayName.charAt(0).toUpperCase() || '?'}
                    </div>

                    {/* Name and Email */}
                    <div style={{ flex: 1 }}>
                        <h2 style={{ margin: '0 0 0.5rem 0' }}>
                            {profileData.displayName}
                        </h2>
                        <p style={{ margin: 0, color: '#666' }}>
                            {user?.email}
                        </p>
                    </div>

                    {/* Edit Button */}
                    {!isEditing && (
                        <button
                            onClick={() => setIsEditing(true)}
                            style={{
                                padding: '0.5rem 1rem',
                                background: '#0066cc',
                                color: '#fff',
                                border: 'none',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontWeight: '500'
                            }}
                        >
                            Edit Profile
                        </button>
                    )}
                </div>

                {/* Profile Form (Editable) */}
                {isEditing ? (
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div>
                            <label 
                                style={{ 
                                    display: 'block', 
                                    marginBottom: '0.5rem',
                                    fontWeight: '500'
                                }}
                            >
                                Display Name
                            </label>
                            <input
                                type="text"
                                name="displayName"
                                value={profileData.displayName}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    border: '1px solid #ddd',
                                    borderRadius: '6px',
                                    fontSize: '1rem',
                                    boxSizing: 'border-box' as const
                                }}
                            />
                        </div>

                        <div>
                            <label 
                                style={{ 
                                    display: 'block', 
                                    marginBottom: '0.5rem',
                                    fontWeight: '500'
                                }}
                            >
                                Bio
                            </label>
                            <textarea
                                name="bio"
                                value={profileData.bio}
                                onChange={handleChange}
                                rows={3}
                                placeholder="Tell us about yourself..."
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    border: '1px solid #ddd',
                                    borderRadius: '6px',
                                    fontSize: '1rem',
                                    resize: 'vertical' as const,
                                    boxSizing: 'border-box' as const
                                }}
                            />
                        </div>

                        <div>
                            <label 
                                style={{ 
                                    display: 'block', 
                                    marginBottom: '0.5rem',
                                    fontWeight: '500'
                                }}
                            >
                                Department
                            </label>
                            <input
                                type="text"
                                name="department"
                                value={profileData.department}
                                onChange={handleChange}
                                placeholder="e.g., Engineering, Marketing, HR"
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    border: '1px solid #ddd',
                                    borderRadius: '6px',
                                    fontSize: '1rem',
                                    boxSizing: 'border-box' as const
                                }}
                            />
                        </div>

                        <div>
                            <label 
                                style={{ 
                                    display: 'block', 
                                    marginBottom: '0.5rem',
                                    fontWeight: '500'
                                }}
                            >
                                Location
                            </label>
                            <input
                                type="text"
                                name="location"
                                value={profileData.location}
                                onChange={handleChange}
                                placeholder="e.g., San Francisco, CA"
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    border: '1px solid #ddd',
                                    borderRadius: '6px',
                                    fontSize: '1rem',
                                    boxSizing: 'border-box' as const
                                }}
                            />
                        </div>

                        {/* Action Buttons */}
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                            <button
                                type="button"
                                onClick={handleSave}
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    background: '#28a745',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: '6px',
                                    cursor: 'pointer',
                                    fontWeight: '500'
                                }}
                            >
                                Save Changes
                            </button>
                            <button
                                type="button"
                                onClick={handleCancel}
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    background: '#6c757d',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: '6px',
                                    cursor: 'pointer',
                                    fontWeight: '500'
                                }}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                ) : (
                    /* Read-only View */
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <strong style={{ color: '#666' }}>Bio:</strong>
                            <p style={{ marginTop: '0.25rem', margin: 0 }}>
                                {profileData.bio || 'No bio set yet. Click "Edit Profile" to add one.'}
                            </p>
                        </div>
                        <div>
                            <strong style={{ color: '#666' }}>Department:</strong>
                            <p style={{ marginTop: '0.25rem', margin: 0 }}>
                                {profileData.department || 'Not specified'}
                            </p>
                        </div>
                        <div>
                            <strong style={{ color: '#666' }}>Location:</strong>
                            <p style={{ marginTop: '0.25rem', margin: 0 }}>
                                {profileData.location || 'Not specified'}
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* Account Information */}
            <div style={{ 
                background: '#f8f9fa', 
                padding: '1.5rem', 
                borderRadius: '8px',
                marginBottom: '2rem' 
            }}>
                <h3 style={{ marginBottom: '1rem' }}>🔐 Account Information</h3>
                <div style={{ display: 'grid', gap: '0.75rem' }}>
                    <div>
                        <strong>Username:</strong> {user?.username}
                    </div>
                    <div>
                        <strong>User ID:</strong>{' '}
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
            </div>

            {/* Logout Button */}
            <div style={{
                padding: '1.5rem',
                background: '#fff',
                border: '1px solid #ddd',
                borderRadius: '8px'
            }}>
                <h3 style={{ marginBottom: '0.5rem', color: '#dc3545' }}>
                    Danger Zone
                </h3>
                <p style={{ marginBottom: '1rem', color: '#666' }}>
                    Logging out will end your session and clear your access token.
                </p>
                <button
                    onClick={logout}
                    style={{
                        padding: '0.75rem 1.5rem',
                        background: '#dc3545',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: '500'
                    }}
                >
                    Log Out
                </button>
            </div>

            {/* Protected Routes Navigation */}
            <section style={{ marginTop: '2rem', marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Other Protected Pages</h3>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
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
        </div>
    );
};
