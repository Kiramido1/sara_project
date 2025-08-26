# 🚀 Meta Webhook Quick Setup Guide

## ⚡ 5-Minute Setup

### 1. Environment Setup
```bash
# In backend/.env
FB_VERIFY_TOKEN=your_secret_token_here
FB_PAGE_ACCESS_TOKEN=your_page_access_token_here
META_API_VERSION=v20.0
```

### 2. Start Services
```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Ngrok
ngrok http 5000
```

### 3. Meta Developer Console
1. Go to: https://developers.facebook.com/
2. Select your app → **Messenger → Settings**
3. **Add Callback URL**:
   - URL: `https://<ngrok>.ngrok-free.app/webhook`
   - Verify Token: `your_secret_token_here`
4. Click **"Verify and Save"**
5. Subscribe to: `messages`, `messaging_postbacks`

### 4. Get Page Access Token
1. **Messenger → Settings → Access Tokens**
2. Select your Facebook Page
3. Click **"Generate Token"**
4. Copy token to `.env`: `FB_PAGE_ACCESS_TOKEN=...`

### 5. Test Everything
```bash
# Test webhook verification
https://<ngrok>.ngrok-free.app/webhook?hub.mode=subscribe&hub.verify_token=your_secret_token_here&hub.challenge=1234

# Test fake message
curl -X POST https://<ngrok>.ngrok-free.app/webhook \
  -H "Content-Type: application/json" \
  -d '{"object":"page","entry":[{"messaging":[{"sender":{"id":"USER1"},"message":{"text":"hello"}}]}]}'

# Test send reply
curl -X POST http://localhost:5000/api/meta/send \
  -H "Content-Type: application/json" \
  -d '{"platform":"facebook","recipientId":"USER1","text":"Hi from Sara!"}'
```

## 🔍 Troubleshooting

### Webhook Verification Fails
- ✅ Check `FB_VERIFY_TOKEN` in `.env` matches Meta
- ✅ Ensure backend is running on port 5000
- ✅ Verify ngrok is active and accessible

### Cannot Send Messages
- ✅ Check `FB_PAGE_ACCESS_TOKEN` in `.env`
- ✅ Ensure token is valid and not expired
- ✅ Verify page is subscribed to webhook

### Messages Not Received
- ✅ Check webhook URL is correct in Meta
- ✅ Ensure events are subscribed (`messages`, `messaging_postbacks`)
- ✅ Check backend logs for errors

## 📱 What Happens Next

1. **Real Facebook messages** flow to your webhook
2. **Messages are saved** to MongoDB
3. **Your API can send replies** to Facebook users
4. **Build chat interfaces** and AI responses

## 🎯 Success Indicators

- ✅ Webhook verification returns challenge string
- ✅ POST requests to webhook return "OK"
- ✅ Messages appear in your database
- ✅ Send API successfully sends to Facebook

---
**Need help?** Check the logs, verify tokens, and ensure all services are running!

