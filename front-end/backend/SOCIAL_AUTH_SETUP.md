# Social Media Authentication Setup Guide

## Overview
This backend now supports Facebook and Instagram OAuth authentication through Meta API.

## 1. Environment Variables Setup

Add these variables to your `.env` file:

```env
# Facebook Integration
FACEBOOK_APP_ID=your_facebook_app_id_here
FACEBOOK_APP_SECRET=your_facebook_app_secret_here

# Instagram Integration
INSTAGRAM_CLIENT_ID=your_instagram_client_id_here
INSTAGRAM_CLIENT_SECRET=your_instagram_client_secret_here
REDIRECT_URI=https://yourdomain.com/auth/instagram/callback
```

## 2. API Endpoints

### Facebook Login
- **POST** `/auth/facebook`
- **Body**: `{ "accessToken": "string", "userID": "string" }`
- **Response**: User data, pages data, and access token

### Instagram Callback
- **GET** `/auth/instagram/callback?code=authorization_code`
- **Response**: Access token and user data

## 3. How It Works

### Facebook Flow:
1. Frontend gets access token from Facebook SDK
2. Sends token to `/auth/facebook`
3. Backend validates token and fetches user data
4. Returns user profile and pages information

### Instagram Flow:
1. User authorizes app on Instagram
2. Instagram redirects to `/auth/instagram/callback` with code
3. Backend exchanges code for access token
4. Fetches user data from Instagram Graph API
5. Returns user information and access token

## 4. Data Retrieved

### Facebook:
- User ID, name, email, profile picture
- List of user's Facebook pages
- Access token for future API calls

### Instagram:
- User ID, username, account type
- Access token for future API calls

## 5. Error Handling

- Validation errors for missing parameters
- Network errors for API failures
- Proper logging for debugging

## 6. Security Features

- Input validation
- Error logging
- Secure token handling
- Rate limiting (inherited from existing setup)

## 7. Next Steps

1. **Database Integration**: Save user data and tokens
2. **User Management**: Link social accounts to existing users
3. **Token Refresh**: Handle expired tokens
4. **Webhook Support**: Real-time updates from social platforms

## 8. Testing

Test the endpoints with:

```bash
# Facebook
curl -X POST http://localhost:5000/auth/facebook \
  -H "Content-Type: application/json" \
  -d '{"accessToken":"test_token","userID":"123"}'

# Instagram (simulate callback)
curl "http://localhost:5000/auth/instagram/callback?code=test_code"
```

