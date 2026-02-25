# Entra ID Authentication Demo

A full-stack demonstration of Microsoft Entra ID (Azure AD) authentication with a React.js frontend and Express.js backend API. This project showcases best practices for implementing JWT-based authentication between frontend and backend.

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Azure AD Configuration](#azure-ad-configuration)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Security Best Practices](#security-best-practices)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

This project demonstrates:
- **Frontend Authentication**: Using MSAL (Microsoft Authentication Library) with React
- **Backend Authentication**: JWT token validation and exchange
- **Token Flow**: Azure AD access token → JWT token exchange
- **Protected Routes**: Role-based access control (RBAC)
- **API Integration**: Secure communication between React and Express

## 🏗️ Architecture

```
┌─────────────────┐     Azure AD      ┌─────────────────┐
│                 │ ◄────────────────► │                 │
│   React App     │                    │  Express API    │
│  (Frontend)     │                     │   (Backend)     │
│                 │   JWT Token        │                 │
│   + MSAL        │ ◄────────────────► │   + JWT Auth    │
└─────────────────┘                     └─────────────────┘
```

### Authentication Flow

1. User clicks "Sign in with Microsoft"
2. MSAL redirects to Azure AD login page
3. User authenticates and receives Azure AD access token
4. Frontend sends Azure AD token to backend `/api/auth/exchange-token`
5. Backend validates token with Microsoft Graph API
6. Backend generates JWT token and returns to frontend
7. Frontend stores JWT token for subsequent API requests
8. Frontend includes JWT token in Authorization header for protected routes

## ✨ Features

### Frontend (React + Vite)
- **MSAL Integration**: Seamless Azure AD authentication
- **Authentication Context**: Global auth state management
- **Protected Components**: HOCs for route protection
- **API Service**: Centralized API client with token management
- **Dashboard**: Interactive UI demonstrating various API endpoints

### Backend (Express.js)
- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access Control**: Admin-only endpoints
- **Token Exchange**: Azure AD to JWT token conversion
- **Rate Limiting**: DDoS protection
- **Security Headers**: Helmet middleware
- **Error Handling**: Comprehensive error responses
- **Logging**: Structured logging with different levels

### API Endpoints

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| GET | `/health` | No | Health check |
| GET | `/api/health` | No | API health check |
| GET | `/api/public/info` | No | Public API information |
| POST | `/api/auth/exchange-token` | No | Exchange Azure AD token for JWT |
| POST | `/api/auth/verify` | Yes | Verify JWT token validity |
| GET | `/api/users/me` | Yes | Get current user profile |
| GET | `/api/users` | Yes | Get list of users |
| GET | `/api/projects` | Yes | Get projects |
| GET | `/api/tasks` | Yes | Get tasks |
| POST | `/api/tasks` | Yes | Create new task |
| GET | `/api/admin/users` | Yes + Admin | Get all users (admin) |
| GET | `/api/products` | Optional | Get products (more data when authenticated) |

## 🔧 Prerequisites

Before running this project, ensure you have:

- **Node.js** (v18 or higher): [Download](https://nodejs.org/)
- **npm** or **yarn**: Comes with Node.js
- **Azure Account**: Free account available at [azure.com](https://azure.microsoft.com/)
- **Git**: For cloning the repository

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd entre-react-ts-glm
```

### 2. Install Dependencies

Install both frontend and backend dependencies:

```bash
# Backend dependencies
cd backend
npm install

# Frontend dependencies
cd ../frontend
npm install
```

### 3. Configure Environment Variables

Copy the example environment files and fill in your values:

```bash
# Root directory (for frontend)
cp .env.example .env

# Backend directory
cd backend
cp .env.example .env
cd ..
```

### 4. Configure Azure AD (see section below)

### 5. Start the Development Servers

**Terminal 1 - Start the Backend:**
```bash
cd backend
npm run dev
```

The API will run on `http://localhost:3001`

**Terminal 2 - Start the Frontend:**
```bash
cd frontend
npm run dev
```

The React app will run on `http://localhost:5173`

### 6. Access the Application

Open your browser and navigate to: `http://localhost:5173`

Click "Sign in with Microsoft" to authenticate with your Azure AD account.

## 🔐 Azure AD Configuration

### Step 1: Create an App Registration

1. Go to [Azure Portal](https://portal.azure.com/)
2. Navigate to **Microsoft Entra ID** > **App registrations**
3. Click **New registration**
4. Enter a name (e.g., "Entra ID Demo App")
5. Supported account types: Choose based on your needs:
   - **Accounts in this organizational directory only** (single-tenant)
   - **Accounts in any organizational directory** (multi-tenant)
   - **Accounts in any organizational directory and personal Microsoft accounts**
6. Redirect URI: Select **Single-page application (SPA)** and enter:
   - Development: `http://localhost:5173`
   - Production: `https://your-domain.com`
7. Click **Register**

### Step 2: Get Configuration Values

From your app registration's **Overview** blade, note:
- **Application (client) ID**
- **Directory (tenant) ID**

### Step 3: Configure Frontend Authentication

1. In your app registration, go to **Authentication**
2. Verify your redirect URI is listed
3. Ensure **ID tokens** is checked under "ID tokens (used for implicit and hybrid flows)"

### Step 4: Configure Backend Authentication

1. Go to **Certificates & secrets**
2. Click **New client secret**
3. Enter a description and choose an expiration period
4. Click **Add**
5. **Copy the secret value immediately** (you won't see it again!)

### Step 5: Configure Microsoft Graph Permissions

1. Go to **API permissions**
2. Click **Add a permission**
3. Select **Microsoft Graph**
4. Choose **Delegated permissions**
5. Add these permissions:
   - `User.Read`
   - `User.ReadBasic.All`
6. Click **Add permissions**

### Step 6: Update Environment Variables

Update your `.env` files with the values from Azure AD:

**Root `.env` (Frontend):**
```env
VITE_ENTRA_CLIENT_ID=your-actual-client-id
VITE_ENTRA_AUTHORITY=https://login.microsoftonline.com/your-tenant-id
```

**Backend `.env`:**
```env
AZURE_CLIENT_ID=your-actual-client-id
AZURE_CLIENT_SECRET=your-actual-client-secret
AZURE_TENANT_ID=your-actual-tenant-id
JWT_SECRET=generate-a-random-64-char-string
```

**Generate a secure JWT secret:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## 📚 API Documentation

### Authentication Endpoints

#### Exchange Token
```http
POST /api/auth/exchange-token
Content-Type: application/json

{
  "accessToken": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}

Response:
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john.doe@example.com"
    },
    "expiresIn": 3600
  }
}
```

#### Verify Token
```http
POST /api/auth/verify
Authorization: Bearer <jwt-token>

Response:
{
  "success": true,
  "data": {
    "valid": true,
    "user": { ... }
  }
}
```

### Protected Endpoints Example

```http
GET /api/users/me
Authorization: Bearer <jwt-token>

Response:
{
  "success": true,
  "data": {
    "id": "...",
    "email": "user@example.com",
    "name": "John Doe",
    "oid": "...",
    "upn": "user@tenant.onmicrosoft.com"
  }
}
```

## 📁 Project Structure

```
entre-react-ts-glm/
├── backend/
│   ├── middleware/
│   │   └── auth.js          # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   └── api.js           # API routes (public, protected, admin)
│   ├── utils/
│   │   ├── jwt.js           # JWT utilities
│   │   └── logger.js        # Logging utilities
│   ├── .env.example         # Backend environment template
│   ├── package.json         # Backend dependencies
│   └── server.js            # Express server
├── frontend/
│   ├── components/
│   │   ├── App.jsx          # Main App component
│   │   ├── App.css          # Global styles
│   │   ├── LoginPage.jsx    # Login page
│   │   ├── LoginPage.css    # Login styles
│   │   ├── Dashboard.jsx    # Dashboard (authenticated view)
│   │   └── Dashboard.css    # Dashboard styles
│   ├── config/
│   │   └── msalConfig.js    # MSAL configuration
│   ├── contexts/
│   │   └── AuthContext.jsx  # Authentication context
│   ├── services/
│   │   └── api.js           # API service with axios
│   ├── index.html           # HTML entry point
│   ├── main.jsx             # React entry point
│   ├── package.json         # Frontend dependencies
│   └── vite.config.js       # Vite configuration
├── .env.example             # Frontend environment template
├── .gitignore
└── README.md
```

## 🔒 Security Best Practices

### 1. JWT Token Storage
- Use `localStorage` for development ease
- Consider `httpOnly` cookies for production
- Always validate tokens on the server

### 2. Token Expiration
- Set reasonable expiration times (e.g., 1 hour)
- Implement token refresh logic
- Handle token expiration gracefully

### 3. Environment Variables
- Never commit `.env` files to version control
- Use different values for development and production
- Rotate secrets regularly

### 4. CORS Configuration
- Only allow trusted origins
- Configure properly for production domains

### 5. Rate Limiting
- Apply rate limiting to prevent abuse
- Configure appropriate limits per endpoint

### 6. HTTPS
- Always use HTTPS in production
- Never send tokens over unencrypted connections

## 🐛 Troubleshooting

### Common Issues

#### "AADSTS50011: The reply address specified does not match the reply addresses configured"
**Solution**: Ensure the redirect URI in `.env` matches exactly what's configured in Azure Portal (including http/https and trailing slashes).

#### "Invalid JWT token"
**Solution**: Check that:
- JWT_SECRET matches between token generation and verification
- Token hasn't expired
- Token format is correct (Bearer prefix for API calls)

#### "CORS policy: No 'Access-Control-Allow-Origin' header"
**Solution**: Verify `FRONTEND_URL` in backend `.env` matches your frontend URL.

#### MSAL popup blocked by browser
**Solution**: Try using `loginRedirect()` instead of `loginPopup()`, or ensure popups are allowed for your development domain.

#### Microsoft Graph API returns 401
**Solution**: Ensure the correct permissions are granted in Azure Portal and admin consent is obtained for tenant-wide permissions.

### Debugging Tips

1. **Check Browser Console**: Look for MSAL and API errors
2. **Check Network Tab**: Verify requests and responses
3. **Enable MSAL Logging**: MSAL provides detailed logging for debugging
4. **Check Backend Logs**: The API logs all requests and errors

### Getting Help

- [MSAL.js Documentation](https://github.com/AzureAD/microsoft-authentication-library-for-js)
- [Azure AD Documentation](https://docs.microsoft.com/azure/active-directory/)
- [Microsoft Graph API](https://docs.microsoft.com/graph/api/overview)

## 📝 License

This project is provided as a demonstration of Azure Entra ID authentication best practices.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## 📧 Contact

For questions or support, please open an issue in the repository.
