# Sara Backend API

A professional, production-ready backend API for the Sara social commerce platform built with Node.js, Express, TypeScript, and MongoDB.

## 🚀 Features

### 🔐 Authentication & Security
- **JWT-based authentication** with HTTP-only cookies
- **Password hashing** with bcrypt (12 salt rounds)
- **Account lockout protection** after 5 failed login attempts
- **Rate limiting** for authentication endpoints
- **Input sanitization** and validation
- **CORS protection** with configurable origins
- **Security headers** with Helmet.js
- **XSS and injection protection**

### 📊 Monitoring & Metrics
- **Comprehensive logging** with structured JSON logs
- **Performance monitoring** with response time tracking
- **Error tracking** with detailed error categorization
- **Database query monitoring** with slow query detection
- **Authentication metrics** (logins, registrations, lockouts)
- **Real-time metrics endpoint** (`/metrics`)

### 🔧 Development & Quality
- **TypeScript** for type safety and better development experience
- **Zod validation** for request/response schemas
- **Comprehensive error handling** with custom error classes
- **API documentation** with automatic OpenAPI/Swagger generation
- **ESLint and Prettier** for code quality
- **Environment validation** with Zod schemas

### 🏗️ Architecture
- **Modular structure** with clear separation of concerns
- **Middleware-based architecture** for extensibility
- **Service layer pattern** for business logic
- **Repository pattern** for data access
- **Dependency injection** ready

## 📋 Prerequisites

- Node.js 18+ 
- MongoDB 5.0+
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/social-commerce
   JWT_SECRET=your-super-secret-jwt-key-at-least-32-characters-long
   JWT_EXPIRES_IN=7d
   COOKIE_NAME=access_token
   FRONTEND_ORIGIN=http://localhost:5173
   LOG_LEVEL=info
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   
   # Meta Integration Configuration
   FB_VERIFY_TOKEN=change_me
   FB_PAGE_ACCESS_TOKEN=replace_with_real_page_token
   META_API_VERSION=v20.0
   ```

4. **Start MongoDB**
   ```bash
   # Local MongoDB
   mongod
   
   # Or use MongoDB Atlas
   # Update MONGODB_URI in .env
   ```

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

### Seed Database
```bash
npm run seed
```

## 📚 API Documentation

### Interactive Documentation
- **OpenAPI/Swagger**: `http://localhost:5000/api/docs`
- **Markdown**: `http://localhost:5000/api/docs?format=markdown`

### Authentication Endpoints

#### Register User
```http
POST /api/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phone": "+1234567890",
  "password": "SecurePass123!",
  "confirmPassword": "SecurePass123!",
  "acceptTerms": true
}
```

#### Login User
```http
POST /api/login
Content-Type: application/json

{
  "email": "john.doe@example.com",
  "password": "SecurePass123!"
}
```

#### Get Current User Profile
```http
GET /api/me
```

#### Logout User
```http
POST /api/logout
```

### Meta Webhook Endpoints

#### Webhook Verification
```http
GET /webhook?hub.mode=subscribe&hub.verify_token=<FB_VERIFY_TOKEN>&hub.challenge=<CHALLENGE>
```

#### Webhook Message Reception
```http
POST /webhook
Content-Type: application/json

{
  "object": "page",
  "entry": [
    {
      "messaging": [
        {
          "sender": {"id": "USER_ID"},
          "message": {"text": "Hello"}
        }
      ]
    }
  ]
}
```

#### Send Message to Facebook
```http
POST /api/meta/send
Content-Type: application/json

{
  "platform": "facebook",
  "recipientId": "USER_ID",
  "text": "Hello from Sara!"
}
```

### Health & Monitoring Endpoints

#### Health Check
```http
GET /
```

#### Database Health
```http
GET /health/db
```

#### Metrics
```http
GET /metrics
```

## 🔧 Configuration

### Meta Webhook Setup

#### 1. Environment Configuration
Set these variables in your `backend/.env` file:
```env
FB_VERIFY_TOKEN=your_secret_token
FB_PAGE_ACCESS_TOKEN=your_page_access_token
META_API_VERSION=v20.0
```

#### 2. Meta Developer Console Setup
1. Go to [Meta Developer Console](https://developers.facebook.com/)
2. Select your app → **Messenger → Settings**
3. Click **"Add Callback URL"**
4. Enter webhook URL: `https://<ngrok>.ngrok-free.app/webhook`
5. Enter verify token: Same as `FB_VERIFY_TOKEN` in `.env`
6. Click **"Verify and Save"**
7. Subscribe to events: `messages`, `messaging_postbacks`
8. Generate Page Access Token and add to `.env`

#### 3. Testing Webhook
```bash
# Test webhook verification
https://<ngrok>.ngrok-free.app/webhook?hub.mode=subscribe&hub.verify_token=<FB_VERIFY_TOKEN>&hub.challenge=1234

# Test fake incoming message
curl -X POST https://<ngrok>.ngrok-free.app/webhook \
  -H "Content-Type: application/json" \
  -d '{"object":"page","entry":[{"messaging":[{"sender":{"id":"USER1"},"message":{"text":"hello"}}]}]}'

# Test send reply
curl -X POST http://localhost:5000/api/meta/send \
  -H "Content-Type: application/json" \
  -d '{"platform":"facebook","recipientId":"USER1","text":"Hi from Sara!"}'
```

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `NODE_ENV` | Environment mode | `development` | No |
| `PORT` | Server port | `5000` | No |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/social-commerce` | No |
| `JWT_SECRET` | JWT signing secret | - | **Yes** |
| `JWT_EXPIRES_IN` | JWT expiration time | `7d` | No |
| `COOKIE_NAME` | Authentication cookie name | `access_token` | No |
| `FRONTEND_ORIGIN` | Frontend origin for CORS | `http://localhost:5173` | No |
| `LOG_LEVEL` | Logging level | `info` | No |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | `900000` (15min) | No |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | `100` | No |
| `FB_VERIFY_TOKEN` | Meta webhook verification token | - | **Yes** |
| `FB_PAGE_ACCESS_TOKEN` | Meta page access token for sending messages | - | **Yes** |
| `META_API_VERSION` | Meta API version | `v20.0` | No |

### Security Configuration

- **Password Requirements**: Minimum 8 characters, must include uppercase, lowercase, number, and special character
- **Rate Limiting**: 100 requests per 15 minutes (general), 5 requests per 15 minutes (auth)
- **Account Lockout**: 5 failed login attempts locks account for 2 hours
- **Session Duration**: 7 days with HTTP-only cookies

## 📊 Monitoring & Logging

### Log Levels
- `error`: Application errors
- `warn`: Warning messages
- `info`: General information
- `debug`: Debug information

### Metrics Available
- Request counts by method, status, and endpoint
- Response time statistics (avg, p95, p99)
- Error rates and types
- Authentication metrics
- Database performance metrics

### Example Metrics Response
```json
{
  "performance": {
    "avgResponseTime": 45,
    "p95ResponseTime": 120,
    "p99ResponseTime": 250,
    "slowQueriesCount": 2
  },
  "errors": {
    "totalErrors": 5,
    "errorRate": 0.5,
    "topErrorTypes": [
      { "type": "VALIDATION_ERROR", "count": 3 },
      { "type": "AUTHENTICATION_ERROR", "count": 2 }
    ]
  },
  "auth": {
    "logins": 25,
    "registrations": 10,
    "failedLogins": 3,
    "lockouts": 1
  },
  "database": {
    "queries": 150,
    "slowQueries": [],
    "errors": 0
  }
}
```

## 🧪 Testing

### Run Tests
```bash
npm test
```

### Run Tests with Coverage
```bash
npm run test:coverage
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

## 📦 Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build TypeScript to JavaScript |
| `npm start` | Start production server |
| `npm run seed` | Seed database with initial data |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint errors |
| `npm run format` | Format code with Prettier |
| `npm test` | Run tests |
| `npm run test:coverage` | Run tests with coverage |
| `npm run test:watch` | Run tests in watch mode |

## 🏗️ Project Structure

```
src/
├── config/           # Configuration files
│   ├── env.ts       # Environment validation
│   └── db.ts        # Database configuration
├── middlewares/      # Express middlewares
│   ├── auth.ts      # Authentication middleware
│   └── error.ts     # Error handling middleware
├── models/          # Database models
│   └── User.ts      # User model
├── modules/         # Feature modules
│   ├── auth/        # Authentication module
│   │   ├── controller.ts
│   │   ├── dto.ts
│   │   ├── routes.ts
│   │   └── service.ts
│   └── profile/     # Profile module
│       └── routes.ts
├── utils/           # Utility functions
│   ├── logger.ts    # Logging utility
│   ├── metrics.ts   # Metrics collection
│   ├── validation.ts # Validation utilities
│   └── apiDocs.ts   # API documentation
├── app.ts           # Express application setup
└── server.ts        # Server entry point
```

## 🔗 Meta Integration Testing Guide

### Prerequisites
1. **Meta Developer Account**: Create an app at [developers.facebook.com](https://developers.facebook.com)
2. **Facebook Page**: A Facebook page to test with
3. **ngrok**: For exposing local server to Meta webhooks
4. **Real Tokens**: Get from Meta Developer Console

### Setup Steps

#### 1. Configure Environment Variables
```bash
# In backend/.env
FB_VERIFY_TOKEN=your_secure_verify_token_here
FB_PAGE_ACCESS_TOKEN=your_real_page_access_token_here
META_API_VERSION=v20.0
```

#### 2. Start ngrok for Webhook Testing
```bash
# Install ngrok if not already installed
npm install -g ngrok

# Start ngrok to expose local server
ngrok http 5000

# Copy the HTTPS URL (e.g., https://abc123.ngrok-free.app)
```

#### 3. Configure Meta Webhook
1. Go to Meta Developer Console → Your App → Webhooks
2. **Callback URL**: `https://your-ngrok-url.ngrok-free.app/webhook`
3. **Verify Token**: Same as `FB_VERIFY_TOKEN` in your `.env`
4. **Subscribe to**: `messages`, `messaging_postbacks`
5. Click **"Verify and Save"**

### **4. Configure Facebook OAuth**
1. **In App » Facebook Login » Settings:**
   - Enable "Client OAuth Login" and "Web OAuth Login"
   - **Valid OAuth Redirect URIs:** EXACT:
     ```
     https://16a9742d197a.ngrok-free.app/auth/facebook/callback
     ```
   - Use Strict Mode for Redirect URIs: ON
2. **In Settings » Basic:**
   - **App Domains:** `16a9742d197a.ngrok-free.app`
   - **Privacy Policy URL:** `https://16a9742d197a.ngrok-free.app/privacy`
   - **Terms of Service URL:** `https://16a9742d197a.ngrok-free.app/terms`
   - **Category:** Business
3. **Switch app to Live** when ready (for non-developer testers)

### Testing Commands

#### Webhook Verification
```bash
# Test webhook verification (replace with your values)
curl "https://your-ngrok-url.ngrok-free.app/webhook?hub.mode=subscribe&hub.verify_token=your_verify_token&hub.challenge=123456"
# Should return: 123456
```

#### Simulate Incoming Messenger Message
```bash
# Simulate a Facebook page message
curl -X POST "https://your-ngrok-url.ngrok-free.app/webhook" \
  -H "Content-Type: application/json" \
  -d '{
    "object": "page",
    "entry": [{
      "id": "YOUR_PAGE_ID",
      "messaging": [{
        "sender": {"id": "TEST_USER_ID"},
        "recipient": {"id": "YOUR_PAGE_ID"},
        "message": {"text": "Hello from test!"}
      }]
    }]
  }'
# Should return: OK
```

#### List Messages for Store
```bash
# List messages with pagination and filtering
curl "http://localhost:5000/api/messages?storeId=YOUR_STORE_ID&limit=10&page=1"

# Filter by platform
curl "http://localhost:5000/api/messages?storeId=YOUR_STORE_ID&platform=facebook&limit=5"

# Search messages
curl "http://localhost:5000/api/messages?storeId=YOUR_STORE_ID&q=hello&limit=10"

# Filter by date range
curl "http://localhost:5000/api/messages?storeId=YOUR_STORE_ID&since=2024-01-01&until=2024-12-31"
```

#### Reply to Messages
```bash
# Reply to a specific message (replace MESSAGE_ID)
curl -X POST "http://localhost:5000/api/messages/MESSAGE_ID/reply" \
  -H "Content-Type: application/json" \
  -d '{"text": "Thank you for your message! How can we help you today?"}'
```

#### Send Direct Messages via Meta API
```bash
# Send message directly via Meta Send API
curl -X POST "http://localhost:5000/api/meta/send" \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "facebook",
    "recipientId": "USER_ID",
    "text": "Hello from Sara API!"
  }'
```

#### Ticket Management
```bash
# Create ticket from message
curl -X POST "http://localhost:5000/api/messages/MESSAGE_ID/assign" \
  -H "Content-Type: application/json" \
  -d '{}'

# List tickets for store
curl "http://localhost:5000/api/tickets?storeId=YOUR_STORE_ID&status=open&limit=10"

# Update ticket status
curl -X PATCH "http://localhost:5000/api/tickets/TICKET_ID" \
  -H "Content-Type: application/json" \
  -d '{"status": "pending", "priority": "high"}'

# Get ticket statistics
curl "http://localhost:5000/api/tickets/stats?storeId=YOUR_STORE_ID"
```

#### Admin Social Account Management
```bash
# Link social account to store
curl -X POST "http://localhost:5000/api/admin/social/link" \
  -H "Content-Type: application/json" \
  -d '{
    "provider": "facebook",
    "pageId": "YOUR_PAGE_ID",
    "pageName": "My Facebook Page",
    "storeId": "YOUR_STORE_ID"
  }'

# List social accounts for store
curl "http://localhost:5000/api/admin/social/accounts?storeId=YOUR_STORE_ID"

# Remove social account link
curl -X DELETE "http://localhost:5000/api/admin/social/accounts/SOCIAL_ACCOUNT_ID"
```

### Expected Responses

#### Message List Response
```json
{
  "items": [
    {
      "_id": "message_id",
      "storeId": {"_id": "store_id", "name": "Store Name"},
      "platform": "facebook",
      "pageId": "page_id",
      "senderId": "user_id",
      "senderName": "User Name",
      "content": "Message content",
      "isAiReply": false,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3,
    "hasNext": true,
    "hasPrev": false
  }
}
```

#### Ticket List Response
```json
{
  "items": [
    {
      "_id": "ticket_id",
      "storeId": {"_id": "store_id", "name": "Store Name"},
      "messageId": {
        "_id": "message_id",
        "content": "Original message",
        "senderId": "user_id",
        "platform": "facebook"
      },
      "status": "open",
      "priority": "medium",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5,
    "totalPages": 1,
    "hasNext": false,
    "hasPrev": false
  }
}
```

### Troubleshooting

#### Webhook Verification Fails
- Check `FB_VERIFY_TOKEN` matches exactly in Meta Developer Console
- Ensure backend is running on port 5000
- Verify ngrok is exposing the correct port
- Check backend logs for verification attempts

#### Messages Not Being Received
- Verify webhook subscription in Meta Developer Console
- Check page is subscribed to webhook
- Ensure webhook URL is accessible (ngrok is running)
- Check backend logs for webhook processing errors

#### Store Mapping Not Working
- Create `SocialAccount` record linking page to store
- Verify `pageId` matches exactly
- Check `storeId` is valid ObjectId
- Ensure webhook processes messages correctly

#### Meta API Errors
- Verify `FB_PAGE_ACCESS_TOKEN` is valid and has proper permissions
- Check token hasn't expired
- Ensure page is published and accessible
- Review Meta API error responses in logs

## 🔒 Security Features

### Input Validation
- **Zod schemas** for all request/response validation
- **Input sanitization** to prevent XSS attacks
- **Type checking** with TypeScript
- **SQL injection protection** with Mongoose

### Authentication Security
- **JWT tokens** with secure signing
- **HTTP-only cookies** for token storage
- **Account lockout** after failed attempts
- **Password strength validation**
- **Rate limiting** on auth endpoints

### General Security
- **CORS protection** with configurable origins
- **Security headers** with Helmet.js
- **Request size limiting**
- **Suspicious header detection**
- **Error message sanitization** in production

## 🚀 Deployment

### Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 5000
CMD ["node", "dist/server.js"]
```

### Environment Setup
1. Set `NODE_ENV=production`
2. Configure production MongoDB URI
3. Set strong JWT_SECRET
4. Configure CORS origins
5. Set up monitoring and logging

### Health Checks
- Application health: `GET /`
- Database health: `GET /health/db`
- Metrics: `GET /metrics`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Run linting and tests
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the API documentation at `/api/docs`

## 🔄 Changelog

### v1.0.0
- Initial release
- Complete authentication system
- Professional monitoring and metrics
- Comprehensive API documentation
- Security hardening
- Production-ready architecture
