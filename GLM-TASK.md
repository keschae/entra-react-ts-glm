I've created a complete Microsoft Entra authentication starter template for React + TypeScript. Here's what was built:

## Project Structure Created

```
src/
├── auth/
│   ├── config.ts           # MSAL configuration with detailed comments
│   └── AuthContext.tsx     # Custom authentication context & useAuth hook
├── components/
│   └── ProtectedRoute.tsx  # Route protection wrapper component
├── pages/
│   ├── Home.tsx            # Public home page
│   ├── About.tsx           # Public about page
│   ├── Contact.tsx         # Public contact form page
│   ├── Login.tsx           # Login page with Microsoft sign-in
│   ├── Dashboard.tsx       # Protected dashboard (shows user info & tokens)
│   ├── Profile.tsx         # Protected profile management
│   ├── Settings.tsx        # Protected settings page
│   └── NotFound.tsx        # 404 Not Found page
├── App.tsx                 # Route configuration
└── main.tsx                # App entry with MSAL & Auth providers
```

## Routes

**Public Routes (no login required):**
- `/` - Home page with navigation and auth status
- `/about` - About page with project info
- `/contact` - Contact form
- `/login` - Login page

**Protected Routes (authentication required):**
- `/dashboard` - Dashboard with user info and access token display
- `/profile` - Profile management page
- `/settings` - Settings page

**Error Routes:**
- `/*` - 404 Not Found catch-all

## Key Features

- **Secure Authentication** using Microsoft Entra ID with popup-based login
- **Protected Routes** that auto-redirect unauthenticated users to login
- **Token Management** - automatic token acquisition for API calls
- **404 Error Page** for non-existent routes
- **Extensive Comments** throughout for learning purposes

## Setup Instructions

1. **Create an Entra ID app registration** in Azure Portal
2. **Copy the .env.example** to `.env` and fill in your credentials:
   ```env
   VITE_ENTRA_CLIENT_ID=your-client-id-here
   VITE_ENTRA_AUTHORITY=https://login.microsoftonline.com/common
   ```
3. **Run the dev server:**
   ```bash
   npm run dev
   ```

See [`README.md`](README.md) for detailed setup instructions including:
- Step-by-step Azure Portal configuration
- Common issues and troubleshooting
- Code explanations and authentication flow
- Production deployment notes

## Dependencies Installed
- `@azure/msal-browser` - MSAL browser library
- `@azure/msal-react` - MSAL React bindings
- `react-router-dom` - Client-side routing

All files include helpful comments explaining how Microsoft Entra ID authentication works and how to use the various components.