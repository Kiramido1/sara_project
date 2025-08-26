# Meta (Facebook/Instagram) Integration Guide

This guide covers the complete Meta integration implementation for Facebook Messenger and Instagram messaging.

## 🏗️ Architecture Overview

The Meta integration consists of several components:

1. **Webhook Router** (`/webhook`) - Receives messages from Meta platforms
2. **Send Service** (`/api/meta/send`) - Sends messages to Meta platforms
3. **Message Model** - Stores all messages in MongoDB
4. **Meta Service** - Handles API communication with Meta

## 📋 Environment Variables

Add these to your `.env` file:

```env
FB_VERIFY_TOKEN=your_secret_token
FB_PAGE_ACCESS_TOKEN=your_page_access_token
META_API_VERSION=v20.0
```

### Getting Meta Tokens

1. **FB_VERIFY_TOKEN**: Any secret string you choose (used for webhook verification)
2. **FB_PAGE_ACCESS_TOKEN**: Get from Meta Developer Console → Your App → Messenger → Settings
3. **META_API_VERSION**: Currently v20.0 (check Meta docs for latest)

## 🔗 Webhook Setup

### 1. Expose Your Local Server

Use ngrok to expose your local server:

```bash
ngrok http 5000
```

### 2. Configure Webhook in Meta Developer Console

1. Go to [Meta Developer Console](https://developers.facebook.com/)
2. Select your app
3. Go to Messenger → Settings
4. Add webhook URL: `https://your-ngrok-url.ngrok-free.app/webhook`
5. Verify token: Use your `FB_VERIFY_TOKEN`
6. Subscribe to events: `messages`, `messaging_postbacks`

## 🚀 API Endpoints

### Webhook Endpoints

#### GET `/webhook`
Verifies webhook subscription with Meta.

**Query Parameters:**
- `hub.mode`: Must be "subscribe"
- `hub.verify_token`: Must match `FB_VERIFY_TOKEN`
- `hub.challenge`: Challenge string from Meta

**Response:** Returns the challenge string if verification succeeds.

#### POST `/webhook`
Receives messages and events from Meta platforms.

**Supported Events:**
- Facebook Page messages
- Facebook postbacks
- Instagram messages
- Instagram story mentions

**Response:** Always returns "OK" (200 status)

### Send Message Endpoints

#### POST `/api/meta/send`
Sends a message to Facebook Messenger or Instagram.

**Request Body:**
```json
{
  "platform": "facebook" | "instagram",
  "recipientId": "string",
  "text": "string",
  "storeId": "string" // optional
}
```

**Response:**
```json
{
  "ok": true,
  "messageId": "string"
}
```

#### GET `/api/meta/messages`
Retrieves messages for a specific platform and sender.

**Query Parameters:**
- `platform`: "facebook" | "instagram"
- `senderId`: string
- `limit`: number (default: 50)
- `offset`: number (default: 0)

**Response:**
```json
{
  "ok": true,
  "messages": [...],
  "count": number
}
```

#### GET `/api/meta/messages/stats`
Gets message statistics.

**Query Parameters:**
- `platform`: "facebook" | "instagram" (optional)
- `storeId`: string (optional)

**Response:**
```json
{
  "ok": true,
  "stats": [
    {
      "_id": "facebook",
      "totalMessages": 100,
      "aiReplies": 50,
      "userMessages": 50,
      "lastActivity": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

## 🗄️ Database Schema

### Message Model

```typescript
interface IMessage {
  storeId: string | null;
  platform: 'facebook' | 'instagram';
  senderId: string;
  content: string;
  isAiReply: boolean;
  timestamp: Date;
  messageType?: 'text' | 'image' | 'video' | 'audio' | 'file';
  metadata?: Record<string, any>;
}
```

**Indexes:**
- `platform` + `senderId` + `timestamp` (compound)
- `storeId` + `platform` + `timestamp` (compound)
- Individual indexes on `storeId`, `platform`, `senderId`, `isAiReply`, `timestamp`

## 🧪 Testing

### Quick Tests

1. **Webhook Verification:**
```bash
curl "http://localhost:5000/webhook?hub.mode=subscribe&hub.verify_token=your_secret_token&hub.challenge=123"
```

2. **Fake Webhook POST:**
```bash
curl -X POST http://localhost:5000/webhook \
  -H "Content-Type: application/json" \
  -d '{"object":"page","entry":[{"messaging":[{"sender":{"id":"USER1"},"message":{"text":"hello"}}]}]}'
```

3. **Send Message:**
```bash
curl -X POST http://localhost:5000/api/meta/send \
  -H "Content-Type: application/json" \
  -d '{"platform":"facebook","recipientId":"USER1","text":"Hi from Sara!"}'
```

### Run Test Script

```bash
node test-meta-integration.js
```

## 🔧 Development Setup

1. **Install Dependencies:**
```bash
npm install
```

2. **Set Environment Variables:**
```bash
cp env.example .env
# Edit .env with your Meta tokens
```

3. **Start Development Server:**
```bash
npm run dev
```

4. **Test Integration:**
```bash
node test-meta-integration.js
```

## 🚨 Error Handling

The integration includes comprehensive error handling:

- **Webhook Verification:** Returns 403 for invalid tokens
- **Message Sending:** Detailed error messages for API failures
- **Database Operations:** Graceful handling of save failures
- **Logging:** All operations are logged for debugging

## 🔒 Security Considerations

1. **Webhook Verification:** Always verify the webhook token
2. **Rate Limiting:** Consider implementing rate limiting for send endpoints
3. **Input Validation:** All inputs are validated before processing
4. **Error Messages:** Don't expose sensitive information in error responses

## 📈 Monitoring

Monitor these metrics:

- Webhook delivery success rate
- Message send success rate
- Database operation performance
- API response times

## 🔄 Future Enhancements

1. **Webhook Signature Verification:** Implement HMAC signature verification
2. **Message Templates:** Support for rich message templates
3. **Media Handling:** Better support for images, videos, and files
4. **Analytics:** Enhanced message analytics and reporting
5. **Multi-tenant:** Better store association and management

## 📞 Support

For issues or questions:

1. Check the logs for detailed error messages
2. Verify your Meta tokens are correct
3. Ensure your webhook URL is accessible
4. Test with the provided test script

## 📚 Additional Resources

- [Meta Messenger API Documentation](https://developers.facebook.com/docs/messenger-platform)
- [Meta Instagram API Documentation](https://developers.facebook.com/docs/instagram-api)
- [Meta Webhook Documentation](https://developers.facebook.com/docs/graph-api/webhooks)



