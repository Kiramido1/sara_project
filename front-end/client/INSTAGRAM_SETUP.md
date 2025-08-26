# Instagram Basic Display Integration Setup Guide

## 1. Environment Variables Setup

Create a `.env.local` file in the client directory with:

```env
# Instagram Integration
REACT_APP_INSTAGRAM_CLIENT_ID=your_instagram_app_id_here
REACT_APP_REDIRECT_URI=https://yourdomain.com/auth/instagram/callback

# Backend API URL
REACT_APP_API_URL=http://localhost:3000
```

## 2. Instagram App Configuration

1. Go to [Meta for Developers](https://developers.facebook.com/)
2. Create a new app or use existing one
3. Add **Instagram Basic Display** product
4. Configure OAuth redirect URIs
5. Get Instagram App ID

## 3. OAuth Flow

1. User clicks Instagram Login button
2. Redirects to Instagram OAuth page
3. User authorizes the app
4. Instagram redirects back with authorization code
5. Backend exchanges code for access token

## 4. Usage

### Instagram Login Button:
```tsx
import { InstagramLoginButton } from './components/auth';

function App() {
  return (
    <div>
      <InstagramLoginButton />
    </div>
  );
}
```

### Instagram Callback Handler:
```tsx
import { InstagramCallback } from './components/auth';

// Add this route to your router
<Route path="/auth/instagram/callback" element={<InstagramCallback />} />
```

## 5. Backend Endpoints Required

- `POST /auth/instagram/callback` - Handle OAuth callback
- Exchange authorization code for access token
- Store user data and tokens

## 6. Permissions

The app requests these Instagram permissions:
- `user_profile` - Basic profile information
- `user_media` - User's media content

## 7. Features

- Beautiful gradient UI with Instagram colors
- Loading states and error handling
- Success/error feedback
- Automatic redirect after authentication
- TypeScript support

