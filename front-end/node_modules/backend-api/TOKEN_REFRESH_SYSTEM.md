# 🔄 Token Refresh System - Complete Guide

## 📋 Overview
This system automatically manages and refreshes OAuth access tokens for Facebook and Instagram integration, ensuring continuous access to social media APIs.

## 🏗️ System Architecture

### Components
1. **Token Refresh Service** - Core logic for token exchange and refresh
2. **Cron Service** - Automated scheduling of token refresh operations
3. **Middleware** - Automatic token validation and refresh checks
4. **API Endpoints** - Manual token refresh and management

## 🔐 Token Types & Lifecycle

### Facebook Tokens
- **Short-lived Token**: Initial token from OAuth (1-2 hours)
- **Long-lived Token**: Exchanged token (60 days)
- **Page Access Token**: For managing Facebook pages

### Instagram Tokens
- **Long-lived Token**: Initial token from OAuth (60 days)
- **Refresh Token**: Used to extend token validity

## 🚀 API Endpoints

### Token Refresh Operations

#### 1. Refresh Specific User Token
```bash
POST /auth/refresh-token/:platform/:userId
Authorization: Bearer <JWT_TOKEN>
```

**Response:**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "platform": "facebook",
    "userId": "123456789",
    "expiresAt": "2024-02-19T02:00:00.000Z"
  }
}
```

#### 2. Check Token Refresh Status
```bash
GET /auth/check-refresh/:platform/:userId
Authorization: Bearer <JWT_TOKEN>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "platform": "facebook",
    "userId": "123456789",
    "needsRefresh": false,
    "daysUntilExpiry": 45,
    "expiresAt": "2024-02-19T02:00:00.000Z"
  }
}
```

### Admin Operations (Admin Role Required)

#### 3. Get Token Statistics
```bash
GET /auth/token-stats
Authorization: Bearer <JWT_TOKEN>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalUsers": 150,
    "activeTokens": 120,
    "expiredTokens": 30,
    "tokensNeedingRefresh": 15,
    "platformBreakdown": {
      "facebook": {
        "total": 80,
        "active": 65,
        "expired": 15
      },
      "instagram": {
        "total": 70,
        "active": 55,
        "expired": 15
      }
    }
  }
}
```

#### 4. Trigger Bulk Token Refresh
```bash
POST /auth/bulk-refresh
Authorization: Bearer <JWT_TOKEN>
```

**Response:**
```json
{
  "success": true,
  "message": "Bulk token refresh completed",
  "data": {
    "total": 30,
    "successful": 25,
    "failed": 5,
    "results": [
      {
        "platform": "facebook",
        "userId": "123456789",
        "success": true
      }
    ]
  }
}
```

#### 5. Schedule Automatic Refresh
```bash
POST /auth/schedule-refresh
Authorization: Bearer <JWT_TOKEN>
```

**Response:**
```json
{
  "success": true,
  "message": "Automatic token refresh scheduled successfully"
}
```

## 🔧 Token Refresh Logic

### Facebook Token Exchange
```typescript
// Convert short-lived to long-lived token
const result = await exchangeFacebookToken(shortLivedToken);

// API Call
GET https://graph.facebook.com/oauth/access_token
  ?grant_type=fb_exchange_token
  &client_id=APP_ID
  &client_secret=APP_SECRET
  &fb_exchange_token=SHORT_LIVED_TOKEN
```

### Instagram Token Refresh
```typescript
// Refresh long-lived token
const result = await refreshInstagramToken(longLivedToken);

// API Call
GET https://graph.instagram.com/refresh_access_token
  ?grant_type=ig_refresh_token
  &access_token=LONG_LIVED_TOKEN
```

## ⏰ Automated Scheduling

### Cron Jobs

#### Daily Token Refresh
- **Schedule**: `0 2 * * *` (Every day at 2:00 AM)
- **Purpose**: Check and refresh expired tokens
- **Action**: Runs `scheduleTokenRefresh()`

#### Weekly Token Refresh
- **Schedule**: `0 3 * * 0` (Every Sunday at 3:00 AM)
- **Purpose**: Comprehensive token refresh check
- **Action**: Runs `scheduleTokenRefresh()`

#### Hourly Health Check
- **Schedule**: `0 * * * *` (Every hour)
- **Purpose**: Monitor system health and token status
- **Action**: Runs health check functions

### Cron Service Management
```typescript
import { cronService } from '../services/cronService';

// Start all jobs
cronService.startAllJobs();

// Stop all jobs
cronService.stopAllJobs();

// Get service status
const status = cronService.getStatus();

// Add custom job
cronService.addJob({
  id: 'custom-refresh',
  name: 'Custom Token Refresh',
  schedule: '0 4 * * *', // Every day at 4:00 AM
  isActive: true,
  description: 'Custom token refresh job'
});
```

## 🛡️ Middleware Integration

### Automatic Token Check
```typescript
import { checkAndRefreshToken, autoRefreshToken } from '../middlewares/tokenRefresh';

// Apply to social media routes
app.use('/auth/facebook', checkAndRefreshToken);
app.use('/auth/instagram', checkAndRefreshToken);

// Apply to all protected routes
app.use('/auth', autoRefreshToken);
```

### Response Headers
The middleware adds informative headers to responses:

```http
X-Token-Refresh-Needed: true
X-Token-Expires-In: 5 days
X-Facebook-Token-Expires-Soon: true
X-Facebook-Token-Expires-In: 2 days
X-Instagram-Token-Expires-Soon: true
X-Instagram-Token-Expires-In: 1 day
```

## 📊 Monitoring & Logging

### Token Status Monitoring
```typescript
// Check individual token status
const status = await checkTokenRefreshNeeded('facebook', '123456789');

// Get comprehensive statistics
const stats = await getTokenRefreshStats();

// Monitor cron job status
const cronStatus = cronService.getStatus();
```

### Logging Examples
```typescript
// Token refresh logs
logger.info('Facebook token exchange successful', {
  expiresIn: result.expires_in,
  expiresAt: expiresAt.toISOString(),
});

// Bulk refresh logs
logger.info('Bulk token refresh completed', {
  total: result.total,
  successful: result.successful,
  failed: result.failed,
});

// Cron job logs
logger.info('Executing daily token refresh');
logger.info('Daily token refresh completed');
```

## 🔄 Error Handling

### Token Refresh Failures
```typescript
// Handle Facebook token exchange failure
if (!result.success) {
  logger.error('Facebook token exchange failed:', result.error);
  
  // Options:
  // 1. Retry with exponential backoff
  // 2. Notify user to re-authenticate
  // 3. Mark token as invalid
  // 4. Queue for manual review
}
```

### Automatic Retry Logic
```typescript
// Retry failed token refreshes
export const retryFailedTokenRefresh = async (
  platform: string,
  userId: string,
  maxRetries: number = 3
): Promise<TokenRefreshResult> => {
  let attempts = 0;
  
  while (attempts < maxRetries) {
    try {
      const result = await refreshUserToken(platform, userId);
      if (result.success) return result;
      
      attempts++;
      if (attempts < maxRetries) {
        // Wait before retry (exponential backoff)
        await new Promise(resolve => 
          setTimeout(resolve, Math.pow(2, attempts) * 1000)
        );
      }
    } catch (error) {
      attempts++;
      logger.error(`Retry attempt ${attempts} failed:`, error);
    }
  }
  
  return {
    success: false,
    error: `Token refresh failed after ${maxRetries} attempts`,
  };
};
```

## 🚀 Production Deployment

### Environment Variables
```env
# Token Refresh Configuration
TOKEN_REFRESH_ENABLED=true
TOKEN_REFRESH_CRON_ENABLED=true
TOKEN_REFRESH_RETRY_ATTEMPTS=3
TOKEN_REFRESH_RETRY_DELAY=5000
TOKEN_REFRESH_WARNING_DAYS=7
```

### Health Checks
```typescript
// Health check endpoint
app.get('/health/tokens', async (req, res) => {
  try {
    const stats = await getTokenRefreshStats();
    const cronStatus = cronService.getStatus();
    
    res.json({
      status: 'healthy',
      tokens: stats,
      cron: cronStatus,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      status: 'unhealthy',
      error: error.message,
      timestamp: new Date().toISOString(),
    });
  }
});
```

### Monitoring & Alerts
```typescript
// Alert system for token issues
export const sendTokenAlert = async (
  platform: string,
  userId: string,
  issue: string
): Promise<void> => {
  // Send email/SMS notification
  // Log to monitoring service
  // Create support ticket
  
  logger.warn(`Token alert for ${platform} user ${userId}: ${issue}`);
};
```

## 📝 Usage Examples

### Frontend Integration
```typescript
// Check token status before API calls
const checkTokenStatus = async (platform: string, userId: string) => {
  try {
    const response = await fetch(`/auth/check-refresh/${platform}/${userId}`, {
      headers: { Authorization: `Bearer ${jwtToken}` }
    });
    
    const data = await response.json();
    
    if (data.data.needsRefresh) {
      // Show refresh notification to user
      showRefreshNotification(platform, data.data.daysUntilExpiry);
    }
    
    return data;
  } catch (error) {
    console.error('Failed to check token status:', error);
  }
};

// Refresh token when needed
const refreshToken = async (platform: string, userId: string) => {
  try {
    const response = await fetch(`/auth/refresh-token/${platform}/${userId}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${jwtToken}` }
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Token refreshed successfully
      showSuccessMessage('Token refreshed successfully');
    } else {
      // Handle refresh failure
      showErrorMessage(data.error);
    }
    
    return data;
  } catch (error) {
    console.error('Failed to refresh token:', error);
  }
};
```

### Backend Integration
```typescript
// Automatic token refresh in API calls
export const getFacebookUserData = async (req: Request, res: Response) => {
  try {
    // Check if token needs refresh
    const refreshStatus = await checkTokenRefreshNeeded('facebook', req.user.id);
    
    if (refreshStatus.needsRefresh) {
      // Automatically refresh token
      const refreshResult = await refreshUserToken('facebook', req.user.id);
      
      if (!refreshResult.success) {
        throw new Error('Failed to refresh token');
      }
    }
    
    // Continue with API call
    const accessToken = await getSocialUserAccessToken('facebook', req.user.id);
    const userData = await getComprehensiveFacebookData(accessToken);
    
    res.json({
      success: true,
      data: userData.user,
    });
  } catch (error: any) {
    logger.error('Failed to get Facebook user data:', error);
    throw new ValidationError(`Failed to get Facebook user data: ${error.message}`);
  }
};
```

## 🔒 Security Considerations

### Token Storage
- Access tokens are stored with `select: false` for security
- Tokens are encrypted in transit and at rest
- Automatic cleanup of expired tokens

### Access Control
- Token refresh endpoints require authentication
- Admin operations require admin role
- Rate limiting on refresh operations

### Audit Logging
- All token refresh operations are logged
- Failed refresh attempts are tracked
- Admin actions are audited

## 🚧 Troubleshooting

### Common Issues

#### 1. Token Refresh Fails
```bash
# Check logs for specific error
tail -f logs/app.log | grep "token refresh"

# Verify Facebook/Instagram app settings
# Check if app is approved and active
# Verify app permissions and scopes
```

#### 2. Cron Jobs Not Running
```bash
# Check cron service status
curl http://localhost:5000/health/tokens

# Verify cron service is started
# Check system time and timezone
# Review cron job configurations
```

#### 3. Middleware Not Working
```bash
# Check middleware order in app.ts
# Verify middleware is applied to correct routes
# Check authentication middleware
# Review error handling
```

## 📚 Additional Resources

### Documentation
- [Facebook Token Exchange](https://developers.facebook.com/docs/facebook-login/access-tokens/refreshing/)
- [Instagram Token Refresh](https://developers.facebook.com/docs/instagram-basic-display-api/guides/long-lived-access-tokens)
- [Cron Expressions](https://crontab.guru/)

### Code Examples
- [Token Refresh Service](../src/modules/auth/tokenRefreshService.ts)
- [Cron Service](../src/services/cronService.ts)
- [Token Refresh Middleware](../src/middlewares/tokenRefresh.ts)

---

**🎉 Your token refresh system is now fully implemented and ready for production use!**

The system automatically manages token lifecycle, provides comprehensive monitoring, and ensures continuous access to social media APIs.

