# 🚀 Complete Project Setup Guide - Social Media Integration

## 📋 Overview
This guide provides complete setup instructions for the social media integration project, including Facebook and Instagram OAuth, database integration, and environment configuration.

## 🏗️ Project Structure

```
sara_project/
├── backend/                 # Node.js + Express + MongoDB
│   ├── src/
│   │   ├── models/         # MongoDB schemas
│   │   ├── modules/auth/   # Authentication & social media
│   │   └── middlewares/    # Security & validation
│   ├── .env                # Environment variables
│   └── package.json
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   └── pages/          # Application pages
│   ├── .env                # Frontend environment variables
│   └── package.json
└── shared/                  # Shared schemas & types
```

## 🔧 Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Environment Variables
Create `.env` file in `backend/` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/social-commerce

# JWT Configuration
JWT_SECRET=change_me_to_a_very_long_random_string_here_minimum_32_characters
JWT_EXPIRES_IN=7d
COOKIE_NAME=access_token

# Frontend Configuration
FRONTEND_ORIGIN=http://localhost:5173

# Facebook Integration
FACEBOOK_APP_ID=ضع_App_ID_هنا
FACEBOOK_APP_SECRET=ضع_App_Secret_هنا

# Instagram Integration
INSTAGRAM_CLIENT_ID=ضع_App_ID_هنا
INSTAGRAM_CLIENT_SECRET=ضع_App_Secret_هنا
REDIRECT_URI=http://localhost:5000/auth/instagram/callback
```

### 3. MongoDB Setup
```bash
# Install MongoDB (Ubuntu/Debian)
sudo apt update
sudo apt install mongodb

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Check status
sudo systemctl status mongod

# Connect to MongoDB
mongosh
```

### 4. Start Backend Server
```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

## 🎨 Frontend Setup

### 1. Install Dependencies
```bash
cd client
npm install
```

### 2. Environment Variables
Create `.env` file in `client/` directory:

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
```

### 3. Start Frontend Development Server
```bash
npm run dev
```

## 🔐 Social Media App Setup

### Facebook App Configuration

#### 1. Create Facebook App
1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Click "Create App"
3. Choose "Consumer" or "Business" type
4. Fill in app details

#### 2. Configure Facebook Login
1. Add "Facebook Login" product
2. Configure OAuth settings:
   - **Valid OAuth Redirect URIs**: `http://localhost:5000/auth/facebook`
   - **Client OAuth Login**: Enabled
   - **Web OAuth Login**: Enabled

#### 3. Get App Credentials
- **App ID**: Found in app dashboard
- **App Secret**: Found in app settings → Basic

#### 4. Update Environment Variables
```env
FACEBOOK_APP_ID=your_actual_app_id
FACEBOOK_APP_SECRET=your_actual_app_secret
```

### Instagram App Configuration

#### 1. Create Instagram Basic Display App
1. Go to [Meta for Developers](https://developers.facebook.com/)
2. Create new app or use existing Facebook app
3. Add "Instagram Basic Display" product

#### 2. Configure Instagram Settings
1. **Basic Display** → **Instagram App ID**
2. **Valid OAuth Redirect URIs**: `http://localhost:5000/auth/instagram/callback`
3. **Deauthorize Callback URL**: `http://localhost:5000/auth/instagram/deauthorize`
4. **Data Deletion Request URL**: `http://localhost:5000/auth/instagram/data-deletion`

#### 3. Get Instagram Credentials
- **Client ID**: Same as Facebook App ID
- **Client Secret**: Same as Facebook App Secret

#### 4. Update Environment Variables
```env
INSTAGRAM_CLIENT_ID=your_facebook_app_id
INSTAGRAM_CLIENT_SECRET=your_facebook_app_secret
REDIRECT_URI=http://localhost:5000/auth/instagram/callback
```

## 🎨 Frontend Components

### Authentication Components
- **FacebookLoginButton**: React component for Facebook OAuth login with SDK integration
- **InstagramLoginButton**: React component for Instagram OAuth initiation
- **InstagramCallback**: Handles Instagram OAuth callback and token exchange
- **LogoutButton**: Enhanced logout functionality with confirmation dialog

### Profile Components
- **ComprehensiveProfile**: User profile with social media connection status and account management

### Social Media Data Components
- **CustomerInsights**: Displays aggregated analytics from Facebook and Instagram with filtering
- **SocialMediaData**: Comprehensive view of social media data with tabbed navigation

### Admin Components
- **TokenManagement**: Administrative interface for token management, bulk refresh, and scheduling

### Component Usage
```tsx
import {
  FacebookLoginButton,
  InstagramLoginButton,
  ComprehensiveProfile,
  CustomerInsights,
  SocialMediaData,
  LogoutButton,
  TokenManagement
} from '../components';

// Example Dashboard
const Dashboard = () => (
  <div>
    <LogoutButton variant="danger" />
    <ComprehensiveProfile />
    <CustomerInsights />
    <SocialMediaData />
  </div>
);
```

## 🗄️ Database Integration

### 1. MongoDB Collections
The system automatically creates these collections:
- `users` - Main user accounts
- `social_users` - Social media linked accounts

### 2. Database Schema
```typescript
// SocialUser Schema
interface ISocialUser {
  platform: 'facebook' | 'instagram';
  userId: string;           // Social platform user ID
  name: string;             // User's display name
  email?: string;           // User's email
  picture?: string;         // Profile picture URL
  accessToken: string;      // OAuth access token (encrypted)
  refreshToken?: string;    // OAuth refresh token
  expiresAt?: Date;         // Token expiration
  pages?: FacebookPage[];   // Facebook pages data
  media?: InstagramMedia[]; // Instagram media data
  isActive: boolean;        // Account status
  lastSyncAt: Date;         // Last sync time
}
```

### 3. Database Operations
```typescript
// Create/Update social user
await upsertSocialUser({
  platform: 'facebook',
  userId: '123456789',
  name: 'John Doe',
  accessToken: 'token_here',
  pages: facebookPagesData,
});

// Get access token
const token = await getSocialUserAccessToken('facebook', '123456789');

// Find user
const user = await findSocialUser('facebook', '123456789');
```

## 🚀 API Endpoints

### Authentication Endpoints
```bash
# User Registration
POST /auth/register

# User Login
POST /auth/login

# User Logout
POST /auth/logout

# Get Profile
GET /auth/me
```

### Social Media OAuth
```bash
# Facebook Login
POST /auth/facebook
Body: { "accessToken": "token", "userID": "123" }

# Instagram Callback
GET /auth/instagram/callback?code=authorization_code
```

### Social Media Data (Protected)
```bash
# Facebook Data
GET /auth/facebook/user
GET /auth/facebook/pages

# Instagram Data
GET /auth/instagram/user
GET /auth/instagram/media?limit=25
```

## 🧪 Testing the Integration

### 1. Test Facebook Login
1. Start both backend and frontend servers
2. Navigate to frontend
3. Click "Login with Facebook"
4. Complete Facebook OAuth flow
5. Verify data is saved in database

### 2. Test Instagram Login
1. Click "Login with Instagram"
2. Complete Instagram OAuth flow
3. Verify redirect to callback URL
4. Check database for saved data

### 3. Test Data Retrieval
1. Use protected endpoints with JWT token
2. Verify data is returned from social platforms
3. Check database for updated sync times

## 🔒 Security Features

### 1. JWT Authentication
- Secure token generation
- HTTP-only cookies
- Token expiration handling

### 2. Database Security
- Access tokens encrypted
- Input validation
- SQL injection protection

### 3. OAuth Security
- Secure redirect URIs
- Token validation
- Scope management

## 📊 Monitoring & Logging

### 1. Application Logs
```bash
# Backend logs
npm run dev  # Shows real-time logs

# Database logs
sudo tail -f /var/log/mongodb/mongod.log
```

### 2. Database Monitoring
```typescript
// Get social user statistics
const stats = await getSocialUserStats();
console.log(stats);
// { total: 10, facebook: 6, instagram: 4, active: 8, expired: 2 }
```

### 3. Health Checks
- Database connection status
- Social media API connectivity
- Token expiration monitoring

## 🚧 Troubleshooting

### Common Issues

#### 1. MongoDB Connection Failed
```bash
# Check MongoDB status
sudo systemctl status mongod

# Check connection string
mongosh "mongodb://localhost:27017/social-commerce"
```

#### 2. Facebook/Instagram OAuth Errors
- Verify App ID and Secret
- Check redirect URI matches exactly
- Ensure app is approved and active
- Check app permissions and scopes

#### 3. Environment Variables Not Loading
```bash
# Check .env file exists
ls -la .env

# Verify file permissions
chmod 600 .env

# Restart server after changes
npm run dev
```

#### 4. CORS Errors
- Verify `FRONTEND_ORIGIN` in backend `.env`
- Check frontend is running on correct port
- Ensure backend CORS configuration is correct

## 🔄 Production Deployment

### 1. Environment Variables
```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/social-commerce
FRONTEND_ORIGIN=https://yourdomain.com
REDIRECT_URI=https://yourdomain.com/auth/instagram/callback
```

### 2. Security Considerations
- Use strong JWT secrets
- Enable HTTPS
- Set secure cookie options
- Use environment-specific configurations

### 3. Database Security
- Use MongoDB Atlas or secure MongoDB instance
- Enable authentication
- Use strong passwords
- Enable network security

## 📚 Additional Resources

### Documentation
- [Backend Database Integration](backend/DATABASE_INTEGRATION.md)
- [Social Media APIs](backend/SOCIAL_MEDIA_APIS.md)
- [Environment Setup](backend/ENVIRONMENT_SETUP.md)
- [Frontend Environment Setup](client/FRONTEND_ENV_SETUP.md)
- [Frontend Components Guide](client/FRONTEND_COMPONENTS.md)
- [Token Refresh System](backend/TOKEN_REFRESH_SYSTEM.md)
- [Token Refresh Quick Start](README_TOKEN_REFRESH.md)

### External Resources
- [Facebook Developers](https://developers.facebook.com/)
- [Instagram Basic Display API](https://developers.facebook.com/docs/instagram-basic-display-api)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://reactjs.org/)

## 🎯 Next Steps

### Completed Features ✅
1. **Token Refresh System**: Automatic OAuth token renewal with scheduling
2. **Enhanced Logout**: Secure logout with account disconnection
3. **Customer Insights**: Comprehensive analytics and metrics
4. **Social Media Data**: Detailed Facebook and Instagram data retrieval
5. **Profile Management**: Comprehensive user profile with social connections
6. **Admin Panel**: Token management and monitoring interface

### Planned Features 🚧
1. **Webhook Support**: Real-time social media updates
2. **Advanced Analytics**: Custom reporting and data visualization
3. **Multi-platform Support**: Twitter, LinkedIn, TikTok integration
4. **Content Management**: Social media post scheduling and management
5. **Team Collaboration**: Multi-user access and role management
3. **Analytics Dashboard**: User engagement metrics
4. **Multi-platform Support**: Twitter, LinkedIn, TikTok
5. **Advanced Permissions**: Granular access control

### Development Roadmap
1. **Phase 1**: Basic OAuth integration ✅
2. **Phase 2**: Database storage ✅
3. **Phase 3**: Data retrieval APIs ✅
4. **Phase 4**: Token refresh & webhooks
5. **Phase 5**: Analytics & monitoring
6. **Phase 6**: Advanced features

---

**🎉 Congratulations! Your social media integration project is now fully set up and ready to use.**

For support or questions, refer to the documentation files or create an issue in the project repository.
