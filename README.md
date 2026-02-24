# Microsoft Entra ID Authentication Demo

A React + TypeScript starter template demonstrating Microsoft Entra ID (formerly Azure Active Directory) authentication integration. This example is designed for learning purposes and includes comprehensive comments throughout the codebase.

## Features

- 🔐 **Secure Authentication** - Uses Microsoft Entra ID for enterprise-grade authentication
- 🛡️ **Protected Routes** - Routes that require authentication automatically redirect unauthenticated users
- 🌐 **Public Routes** - Pages accessible to everyone without login
- 🔑 **Token Management** - Automatic token acquisition and refresh for API calls
- 🚨 **Error Handling** - 404 Not Found page for non-existent routes
- 📱 **Responsive Design** - Works on desktop and mobile devices

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and development server
- **React Router DOM** - Client-side routing
- **Microsoft Authentication Library (MSAL)** - Entra ID integration

## Project Structure

```
src/
├── auth/
│   ├── config.ts           # MSAL configuration
│   └── AuthContext.tsx     # Custom authentication context
├── components/
│   └── ProtectedRoute.tsx  # Route protection wrapper
├── pages/
│   ├── Home.tsx            # Public home page
│   ├── About.tsx           # Public about page
│   ├── Contact.tsx         # Public contact page
│   ├── Login.tsx           # Login page
│   ├── Dashboard.tsx       # Protected dashboard
│   ├── Profile.tsx         # Protected profile page
│   ├── Settings.tsx        # Protected settings page
│   └── NotFound.tsx        # 404 Not Found page
├── App.tsx                 # Main routing configuration
└── main.tsx                # App entry point with providers
```

## Routes

### Public Routes (No authentication required)
- `/` - Home page with navigation and authentication status
- `/about` - About page with project information
- `/contact` - Contact form page
- `/login` - Login page

### Protected Routes (Authentication required)
- `/dashboard` - Dashboard with user info and access token display
- `/profile` - User profile management page
- `/settings` - User settings and preferences

### Error Routes
- `/*` - Catch-all route for 404 Not Found

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager
- A Microsoft Entra ID tenant (can be personal or organizational)

### Step 1: Clone and Install

```bash
# Navigate to the project directory
cd entre-react-ts-glm

# Install dependencies (already done, but for reference)
npm install
```

### Step 2: Configure Microsoft Entra ID

#### Create an App Registration

1. Go to the [Azure Portal](https://portal.azure.com)
2. Navigate to **Microsoft Entra ID** > **App registrations**
3. Click **New registration**
4. Fill in the required fields:
   - **Name**: Enter a name for your app (e.g., "React Entra ID Demo")
   - **Supported account types**: Choose one of:
     - "Accounts in this organizational directory only" (Single tenant)
     - "Accounts in any organizational directory" (Multi-tenant)
     - "Accounts in any organizational directory and personal Microsoft accounts"
5. Click **Register**

#### Configure Authentication

1. In your app registration, click **Authentication** in the left menu
2. Click **Add a platform**
3. Select **Single-page application**
4. Add your redirect URI:
   - For local development: `http://localhost:5173`
   - (Adjust the port if your Vite dev server uses a different port)
5. Click **Configure**

#### Copy Your Credentials

1. In your app registration, go to the **Overview** blade
2. Copy the **Application (client) ID** - save this as `VITE_ENTRA_CLIENT_ID`
3. Copy the **Directory (tenant) ID** - you'll use this in the authority URL

### Step 3: Create Environment Variables

Create a `.env` file in the root directory:

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` with your credentials:

```env
VITE_ENTRA_CLIENT_ID=your-actual-client-id-here
VITE_ENTRA_AUTHORITY=https://login.microsoftonline.com/common
```

**Note:** For single-tenant apps, replace `common` with your tenant ID in the authority URL:
```env
VITE_ENTRA_AUTHORITY=https://login.microsoftonline.com/your-tenant-id
```

### Step 4: Run the Development Server

```bash
npm run dev
```

The application will start at `http://localhost:5173`

## Using the Demo

### Public Routes

1. Visit the home page (`/`) to see your authentication status
2. Explore the About (`/about`) and Contact (`/contact`) pages - no login required

### Protected Routes

1. Try to access `/dashboard`, `/profile`, or `/settings` - you'll be redirected to login
2. Click "Sign in with Microsoft" to authenticate
3. After successful login, you'll be redirected to your intended destination
4. Access any protected route - you're now authenticated!

### Features to Explore

- **Dashboard**: View your user information and retrieve your access token
- **Profile**: Edit your profile information (simulated)
- **Settings**: Configure notifications, appearance, and privacy settings
- **Logout**: Log out from any protected page

## Code Explanation

### Authentication Flow

1. **Login Initiated**: User clicks "Sign in with Microsoft"
2. **Popup Opens**: MSAL opens a popup window to Microsoft Entra ID
3. **User Authenticates**: User enters credentials on Microsoft's secure page
4. **Token Issued**: Entra ID returns tokens to the application
5. **State Updated**: AuthContext updates authentication state
6. **User Redirected**: User is redirected to their intended destination

### Key Components

#### `src/auth/config.ts`
- MSAL configuration including client ID, authority, and redirect URI
- Defines scopes (permissions) requested from users
- Initializes the MSAL instance

#### `src/auth/AuthContext.tsx`
- Custom React context for authentication state management
- Provides `useAuth` hook for easy access to auth functionality
- Methods: `login()`, `logout()`, `getAccessToken()`

#### `src/components/ProtectedRoute.tsx`
- Wrapper component for protected routes
- Redirects unauthenticated users to login
- Shows loading state during authentication check

#### `src/pages/Login.tsx`
- Login page with Microsoft sign-in button
- Handles authentication errors
- Manages redirect after successful login

#### `src/pages/Dashboard.tsx`
- Demonstrates accessing user information
- Shows how to retrieve access tokens for API calls

### Token Management

Access tokens are used to authenticate API calls to backend services:

```typescript
const { getAccessToken } = useAuth();

// Get access token
const token = await getAccessToken();

// Use in API call
const response = await fetch('https://api.example.com/data', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

## Common Issues

### Popup Blocked

If the login popup is blocked, make sure popups are enabled for localhost in your browser.

### Token Expired

The `getAccessToken()` function automatically handles token refresh. If silent acquisition fails, it will prompt the user again.

### CORS Errors

When making API calls to Microsoft Graph or your backend, ensure CORS is configured properly on the server side.

### Wrong Redirect URI

Make sure the redirect URI in your Azure app registration matches:
- Development: `http://localhost:5173`
- Production: Your actual domain

## Building for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

Remember to:
1. Update the redirect URI in Azure Portal to your production domain
2. Update `VITE_ENTRA_AUTHORITY` if using a different tenant
3. Add your production domain as a Single-page application platform in Azure

## Additional Resources

- [Microsoft Entra ID Documentation](https://learn.microsoft.com/entra/identity-platform/)
- [MSAL.js GitHub Repository](https://github.com/AzureAD/microsoft-authentication-library-for-js)
- [React Router Documentation](https://reactrouter.com/)
- [Vite Documentation](https://vitejs.dev/)

## License

This project is provided as a learning example. Feel free to use it as a starting point for your own projects.
