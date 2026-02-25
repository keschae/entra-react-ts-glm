/**
 * Login Page Component
 * 
 * Displays a login button that triggers Microsoft Entra ID authentication.
 */

import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import './LoginPage.css';

/**
 * LoginPage Component
 */
function LoginPage() {
  const { loginPopup, error } = useAuth();

  const handleLogin = async () => {
    const result = await loginPopup();
    if (!result.success) {
      console.error('Login failed:', result.error);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>Welcome</h1>
          <p>Entra ID Authentication Demo</p>
        </div>

        <div className="login-content">
          <div className="login-illustration">
            <svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="60" cy="60" r="60" fill="#0078D4" fillOpacity="0.1" />
              <path
                d="M60 30C47.85 30 38 39.85 38 52C38 64.15 47.85 74 60 74C72.15 74 82 64.15 82 52C82 39.85 72.15 30 60 30ZM60 68C51.16 68 44 60.84 44 52C44 43.16 51.16 36 60 36C68.84 36 76 43.16 76 52C76 60.84 68.84 68 60 68Z"
                fill="#0078D4"
              />
              <path
                d="M30 86C30 76.06 38.06 68 48 68H72C81.94 68 90 76.06 90 86V90H30V86Z"
                fill="#0078D4"
              />
            </svg>
          </div>

          <p className="login-description">
            Sign in with your Microsoft account to access the demo application.
            This application uses Microsoft Entra ID for authentication and
            demonstrates JWT token-based API communication.
          </p>

          <button
            className="login-button"
            onClick={handleLogin}
            aria-label="Sign in with Microsoft"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 23 23"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="microsoft-logo"
            >
              <path d="M11 11H0V0H11V11Z" fill="#F25022" />
              <path d="M23 11H12V0H23V11Z" fill="#7FBA00" />
              <path d="M11 23H0V12H11V23Z" fill="#00A4EF" />
              <path d="M23 23H12V12H23V23Z" fill="#FFB900" />
            </svg>
            Sign in with Microsoft
          </button>

          {error && (
            <div className="error-message">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8 0C3.58 0 0 3.58 0 8C0 12.42 3.58 16 8 16C12.42 16 16 12.42 16 8C16 3.58 12.42 0 8 0ZM9 13H7V11H9V13ZM9 9H7V3H9V9Z"
                  fill="#E53935"
                />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <div className="login-info">
            <h3>How it works:</h3>
            <ol>
              <li>Click "Sign in with Microsoft"</li>
              <li>Complete Microsoft Entra ID authentication</li>
              <li>Receive an access token</li>
              <li>Exchange it for a JWT token for the API</li>
              <li>Access protected API endpoints</li>
            </ol>
          </div>
        </div>

        <div className="login-footer">
          <p>
            Powered by Microsoft Entra ID &bull; React &bull; Express.js
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
