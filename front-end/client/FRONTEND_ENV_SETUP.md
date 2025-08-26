# Frontend Environment Variables Setup

## 📋 Overview
This guide explains how to set up environment variables for the React frontend with social media integration.

## 🔧 Required Environment Variables

### 1. API Configuration
```env
VITE_API_BASE_URL=http://localhost:5000
VITE_API_TIMEOUT=10000
```

### 2. Facebook Integration
```env
VITE_FACEBOOK_APP_ID=ضع_App_ID_هنا
```

### 3. Instagram Integration
```env
VITE_INSTAGRAM_CLIENT_ID=ضع_App_ID_هنا
VITE_REDIRECT_URI=http://localhost:5000/auth/instagram/callback
```

### 4. App Configuration
```env
VITE_APP_NAME=Social Commerce Platform
VITE_APP_VERSION=1.0.0
```

### 5. Feature Flags
```env
VITE_ENABLE_FACEBOOK_LOGIN=true
VITE_ENABLE_INSTAGRAM_LOGIN=true
VITE_ENABLE_SOCIAL_FEATURES=true
```

### 6. Optional Variables
```env
# Analytics
VITE_GOOGLE_ANALYTICS_ID=
VITE_FACEBOOK_PIXEL_ID=

# Development
VITE_DEBUG_MODE=true
VITE_LOG_LEVEL=info
```

## 🚀 Setup Instructions

### Step 1: Create .env File
Create a `.env` file in the `client` directory:

```bash
cd client
touch .env
```

### Step 2: Copy Environment Variables
Copy the following content into your `.env` file:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:5000
VITE_API_TIMEOUT=10000

# Facebook Integration
VITE_FACEBOOK_APP_ID=ضع_App_ID_هنا

# Instagram Integration
VITE_INSTAGRAM_CLIENT_ID=ضع_App_ID_هنا
VITE_REDIRECT_URI=http://localhost:5000/auth/instagram/callback

# App Configuration
VITE_APP_NAME=Social Commerce Platform
VITE_APP_VERSION=1.0.0

# Feature Flags
VITE_ENABLE_FACEBOOK_LOGIN=true
VITE_ENABLE_INSTAGRAM_LOGIN=true
VITE_ENABLE_SOCIAL_FEATURES=true

# Analytics (Optional)
VITE_GOOGLE_ANALYTICS_ID=
VITE_FACEBOOK_PIXEL_ID=

# Development
VITE_DEBUG_MODE=true
VITE_LOG_LEVEL=info
```

### Step 3: Update Values
Replace the placeholder values with your actual credentials:

#### Facebook App ID
1. Get your Facebook App ID from [Facebook Developers](https://developers.facebook.com/)
2. Update the value:
   ```env
   VITE_FACEBOOK_APP_ID=123456789012345
   ```

#### Instagram Client ID
1. Get your Instagram Client ID from [Meta for Developers](https://developers.facebook.com/)
2. Update the value:
   ```env
   VITE_INSTAGRAM_CLIENT_ID=123456789012345
   ```

#### Redirect URI
- **Development**: `http://localhost:5000/auth/instagram/callback`
- **Production**: `https://yourdomain.com/auth/instagram/callback`

## 🔒 Security Considerations

### 1. Never Commit .env Files
```bash
# Add to .gitignore
echo ".env" >> .gitignore
echo ".env.local" >> .gitignore
echo ".env.*.local" >> .gitignore
```

### 2. Public vs Private Variables
- **Public**: Variables prefixed with `VITE_` are exposed to the browser
- **Private**: Keep sensitive data (secrets, keys) in backend only
- **Safe to expose**: App IDs, feature flags, public URLs

### 3. Environment-Specific Files
```bash
# Development
.env.development

# Production
.env.production

# Local overrides
.env.local
```

## 🧪 Testing Environment Variables

### 1. Verify Loading
Create a test component to verify environment variables:

```tsx
// TestEnv.tsx
import React from 'react';

const TestEnv: React.FC = () => {
  return (
    <div>
      <h3>Environment Variables:</h3>
      <ul>
        <li>API URL: {import.meta.env.VITE_API_BASE_URL}</li>
        <li>Facebook App ID: {import.meta.env.VITE_FACEBOOK_APP_ID}</li>
        <li>Instagram Client ID: {import.meta.env.VITE_INSTAGRAM_CLIENT_ID}</li>
        <li>App Name: {import.meta.env.VITE_APP_NAME}</li>
      </ul>
    </div>
  );
};

export default TestEnv;
```

### 2. Use in Components
```tsx
// FacebookLoginButton.tsx
const FacebookLoginButton: React.FC = () => {
  const appId = import.meta.env.VITE_FACEBOOK_APP_ID;
  
  useEffect(() => {
    window.fbAsyncInit = function () {
      window.FB.init({
        appId: appId,
        cookie: true,
        xfbml: true,
        version: "v21.0",
      });
    };
  }, [appId]);

  // ... rest of component
};
```

## 🚀 Production Deployment

### 1. Environment Variables in Production
- **Vercel**: Use Environment Variables in project settings
- **Netlify**: Use Environment Variables in site settings
- **AWS Amplify**: Use Environment Variables in app settings
- **Docker**: Use docker-compose or Docker secrets

### 2. Production Values
```env
VITE_API_BASE_URL=https://api.yourdomain.com
VITE_REDIRECT_URI=https://yourdomain.com/auth/instagram/callback
VITE_DEBUG_MODE=false
VITE_LOG_LEVEL=error
```

## 📝 Troubleshooting

### Common Issues

#### 1. Environment Variables Not Loading
```bash
# Check if .env file exists
ls -la .env

# Verify file permissions
chmod 600 .env

# Check file content
cat .env
```

#### 2. Vite Not Loading Variables
- Ensure variables start with `VITE_`
- Restart development server after changes
- Check Vite configuration

#### 3. Facebook/Instagram Integration Issues
- Verify App IDs are correct
- Check if apps are approved
- Verify redirect URIs match exactly

## 🔄 Environment Variable Updates

### When to Update
- **App credentials change**: Update Facebook/Instagram IDs
- **Domain changes**: Update redirect URIs and API URLs
- **Feature changes**: Update feature flags
- **Environment changes**: Switch between dev/prod

### Update Process
1. Update `.env` file
2. Restart development server
3. Test functionality
4. Deploy to production

## 📚 Additional Resources

- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)
- [React Environment Variables](https://create-react-app.dev/docs/adding-custom-environment-variables/)
- [Facebook App Setup](https://developers.facebook.com/docs/apps)
- [Instagram Basic Display Setup](https://developers.facebook.com/docs/instagram-basic-display-api/getting-started)

