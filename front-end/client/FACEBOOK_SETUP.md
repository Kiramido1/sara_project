# Facebook Integration Setup Guide

## 1. Environment Variables Setup

Create a `.env.local` file in the client directory with:

```env
# Facebook Integration
REACT_APP_FACEBOOK_APP_ID=your_facebook_app_id_here
REACT_APP_FACEBOOK_APP_SECRET=your_facebook_app_secret_here

# Backend API URL
REACT_APP_API_URL=http://localhost:3000
```

## 2. Facebook App Configuration

1. Go to [Meta for Developers](https://developers.facebook.com/)
2. Create a new app or use existing one
3. Add Facebook Login product
4. Configure OAuth redirect URIs
5. Get App ID and App Secret

## 3. Usage

Import and use the FacebookLoginButton component:

```tsx
import FacebookLoginButton from './components/auth/FacebookLoginButton';

function App() {
  return (
    <div>
      <FacebookLoginButton />
    </div>
  );
}
```

## 4. Backend Endpoint

Make sure your backend has the `/auth/facebook` endpoint to handle the OAuth callback.

## 5. Permissions

The component requests these permissions:
- `public_profile` - Basic profile information
- `email` - User's email address
- `pages_show_list` - List of user's pages
- `pages_manage_metadata` - Manage page metadata
- `pages_read_engagement` - Read page engagement data

