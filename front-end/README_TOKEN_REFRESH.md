# 🔄 Token Refresh System - Quick Start Guide

## 🎯 What's New

We've implemented a comprehensive **Token Refresh System** that automatically manages OAuth access tokens for Facebook and Instagram integration. This ensures your social media connections never expire!

## ✨ Key Features

- **🔄 Automatic Token Refresh** - Tokens are refreshed before they expire
- **⏰ Scheduled Operations** - Daily and weekly automated token checks
- **🛡️ Smart Middleware** - Automatic token validation on API calls
- **📊 Real-time Monitoring** - Track token status and refresh operations
- **🔒 Secure Management** - Admin-only bulk operations and statistics

## 🚀 Quick Start

### 1. Check Token Status
```bash
# Check if your Facebook token needs refresh
GET /auth/check-refresh/facebook/YOUR_USER_ID
Authorization: Bearer YOUR_JWT_TOKEN
```

### 2. Manual Token Refresh
```bash
# Refresh your Facebook token
POST /auth/refresh-token/facebook/YOUR_USER_ID
Authorization: Bearer YOUR_JWT_TOKEN
```

### 3. View Token Statistics (Admin)
```bash
# Get comprehensive token overview
GET /auth/token-stats
Authorization: Bearer ADMIN_JWT_TOKEN
```

## 🔧 How It Works

### Facebook Token Flow
1. **Short-lived Token** (1-2 hours) → OAuth login
2. **Exchange for Long-lived** (60 days) → Automatic
3. **Auto-refresh** → Before expiration

### Instagram Token Flow
1. **Long-lived Token** (60 days) → OAuth login
2. **Auto-refresh** → Before expiration
3. **Continuous Access** → No manual intervention needed

## 📱 Frontend Integration

### Check Token Status
```typescript
const checkTokenStatus = async (platform: string, userId: string) => {
  const response = await fetch(`/auth/check-refresh/${platform}/${userId}`, {
    headers: { Authorization: `Bearer ${jwtToken}` }
  });
  
  const data = await response.json();
  
  if (data.data.needsRefresh) {
    // Show refresh notification
    showRefreshWarning(platform, data.data.daysUntilExpiry);
  }
  
  return data;
};
```

### Refresh Token
```typescript
const refreshToken = async (platform: string, userId: string) => {
  const response = await fetch(`/auth/refresh-token/${platform}/${userId}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${jwtToken}` }
  });
  
  const data = await response.json();
  
  if (data.success) {
    showSuccessMessage('Token refreshed successfully!');
  } else {
    showErrorMessage(data.error);
  }
};
```

## ⏰ Automated Operations

### Daily Schedule (2:00 AM)
- Check all expired tokens
- Refresh Facebook tokens
- Refresh Instagram tokens
- Update database records

### Weekly Schedule (Sunday 3:00 AM)
- Comprehensive token health check
- Bulk refresh operations
- System health monitoring
- Performance optimization

### Hourly Health Check
- Monitor system status
- Check token validity
- Log performance metrics
- Alert on issues

## 🛡️ Middleware Features

### Automatic Token Validation
- **Before API Calls**: Checks if token needs refresh
- **Response Headers**: Shows token expiry warnings
- **Smart Routing**: Applies to social media endpoints

### Response Headers
```http
X-Token-Refresh-Needed: true
X-Token-Expires-In: 5 days
X-Facebook-Token-Expires-Soon: true
X-Instagram-Token-Expires-Soon: true
```

## 📊 Monitoring & Alerts

### Token Statistics
```typescript
// Get real-time token overview
const stats = await fetch('/auth/token-stats', {
  headers: { Authorization: `Bearer ${adminToken}` }
});

// Response includes:
// - Total users
// - Active tokens
// - Expired tokens
// - Tokens needing refresh
// - Platform breakdown
```

### Health Check Endpoint
```bash
# Check system health
GET /health/tokens

# Response:
{
  "status": "healthy",
  "tokens": { /* token statistics */ },
  "cron": { /* cron job status */ },
  "timestamp": "2024-01-19T10:00:00.000Z"
}
```

## 🔒 Security Features

### Access Control
- **User Operations**: Require valid JWT token
- **Admin Operations**: Require admin role
- **Rate Limiting**: Prevents abuse
- **Audit Logging**: Tracks all operations

### Token Security
- **Encrypted Storage**: Tokens are secure
- **Automatic Cleanup**: Expired tokens removed
- **Access Validation**: Secure token retrieval
- **Error Handling**: Graceful failure management

## 🚧 Troubleshooting

### Common Issues

#### Token Refresh Fails
```bash
# Check logs
tail -f logs/app.log | grep "token refresh"

# Verify app settings
# Check Facebook/Instagram app status
# Review app permissions
```

#### Cron Jobs Not Running
```bash
# Check service status
curl http://localhost:5000/health/tokens

# Verify cron service
# Check system time
# Review job configurations
```

#### Middleware Issues
```bash
# Check middleware order
# Verify route protection
# Review authentication
# Check error handling
```

## 📝 Configuration

### Environment Variables
```env
# Token Refresh Settings
TOKEN_REFRESH_ENABLED=true
TOKEN_REFRESH_CRON_ENABLED=true
TOKEN_REFRESH_RETRY_ATTEMPTS=3
TOKEN_REFRESH_WARNING_DAYS=7
```

### Cron Job Schedules
```typescript
// Daily token refresh
'0 2 * * *'  // 2:00 AM daily

// Weekly comprehensive check
'0 3 * * 0'  // 3:00 AM Sundays

// Hourly health check
'0 * * * *'  // Every hour
```

## 🔄 API Reference

### Token Management Endpoints

| Endpoint | Method | Description | Auth Required |
|----------|--------|-------------|---------------|
| `/auth/refresh-token/:platform/:userId` | POST | Refresh specific token | Yes |
| `/auth/check-refresh/:platform/:userId` | GET | Check token status | Yes |
| `/auth/token-stats` | GET | Get token statistics | Admin |
| `/auth/bulk-refresh` | POST | Trigger bulk refresh | Admin |
| `/auth/schedule-refresh` | POST | Schedule auto refresh | Admin |

### Response Formats

#### Success Response
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { /* operation specific data */ }
}
```

#### Error Response
```json
{
  "success": false,
  "error": "Error description",
  "code": "ERROR_CODE"
}
```

## 🎯 Best Practices

### Frontend
1. **Check token status** before making API calls
2. **Show refresh warnings** when tokens expire soon
3. **Handle refresh failures** gracefully
4. **Update UI** after successful token refresh

### Backend
1. **Use middleware** for automatic token validation
2. **Monitor cron jobs** for system health
3. **Log all operations** for debugging
4. **Handle errors** with proper status codes

### Production
1. **Monitor token statistics** regularly
2. **Set up alerts** for failed refreshes
3. **Review logs** for performance issues
4. **Test refresh flows** in staging environment

## 📚 Additional Resources

### Documentation
- [Complete Token Refresh Guide](backend/TOKEN_REFRESH_SYSTEM.md)
- [Database Integration](backend/DATABASE_INTEGRATION.md)
- [Social Media APIs](backend/SOCIAL_MEDIA_APIS.md)
- [Environment Setup](backend/ENVIRONMENT_SETUP.md)

### Code Examples
- [Token Refresh Service](../backend/src/modules/auth/tokenRefreshService.ts)
- [Cron Service](../backend/src/services/cronService.ts)
- [Token Refresh Middleware](../backend/src/middlewares/tokenRefresh.ts)

### External Resources
- [Facebook Token Exchange](https://developers.facebook.com/docs/facebook-login/access-tokens/refreshing/)
- [Instagram Token Refresh](https://developers.facebook.com/docs/instagram-basic-display-api/guides/long-lived-access-tokens)
- [Cron Expressions](https://crontab.guru/)

---

## 🎉 Ready to Use!

Your token refresh system is now fully operational. Tokens will be automatically managed, ensuring uninterrupted access to social media APIs.

### Next Steps
1. **Test the endpoints** with your existing tokens
2. **Monitor the logs** for automatic operations
3. **Set up alerts** for production monitoring
4. **Customize schedules** if needed

### Support
- Check the logs for detailed operation information
- Use the health check endpoint for system status
- Review the comprehensive documentation for advanced features

**Happy coding! 🚀**

