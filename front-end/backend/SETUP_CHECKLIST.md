# 🚀 Meta Webhook Setup Checklist

## ✅ Prerequisites
- [ ] Backend server running on http://localhost:5000
- [ ] MongoDB running and accessible
- [ ] Meta Developer Account and App created
- [ ] Facebook Page created

## 🔧 Step 1: Backend Setup
- [ ] Copy `env.example` to `.env`
- [ ] Set `FB_VERIFY_TOKEN` (any secret string you choose)
- [ ] Set `FB_PAGE_ACCESS_TOKEN` (will get this from Meta)
- [ ] Set `META_API_VERSION=v20.0`
- [ ] Start backend: `npm run dev`

## 🌐 Step 2: Ngrok Setup
- [ ] Install ngrok: `npm install -g ngrok` (or download from ngrok.com)
- [ ] Start ngrok: `ngrok http 5000`
- [ ] Copy the HTTPS URL (e.g., `https://abc123-def456-ghi789.ngrok-free.app`)
- [ ] Keep ngrok running in a separate terminal

## 🔗 Step 3: Meta Developer Console
- [ ] Go to [Meta Developer Console](https://developers.facebook.com/)
- [ ] Select your app
- [ ] Go to **Messenger → Settings**
- [ ] Click **Add Callback URL**
- [ ] Enter webhook URL: `https://your-ngrok-url.ngrok-free.app/webhook`
- [ ] Enter verify token: Same as `FB_VERIFY_TOKEN` in `.env`
- [ ] Click **Verify and Save**
- [ ] Subscribe to events: `messages`, `messaging_postbacks`
- [ ] Go to **Messenger → Settings → Access Tokens**
- [ ] Generate Page Access Token
- [ ] Copy token to `.env`: `FB_PAGE_ACCESS_TOKEN=your_token_here`

## 🧪 Step 4: Testing
- [ ] Test webhook verification in browser:
  ```
  https://your-ngrok-url.ngrok-free.app/webhook?hub.mode=subscribe&hub.verify_token=your_secret_token&hub.challenge=1234
  ```
- [ ] Test fake message POST:
  ```bash
  curl -X POST https://your-ngrok-url.ngrok-free.app/webhook \
    -H "Content-Type: application/json" \
    -d '{"object":"page","entry":[{"messaging":[{"sender":{"id":"USER1"},"message":{"text":"hello"}}]}]}'
  ```
- [ ] Test send message endpoint:
  ```bash
  curl -X POST http://localhost:5000/api/meta/send \
    -H "Content-Type: application/json" \
    -d '{"platform":"facebook","recipientId":"USER1","text":"Hi from Sara!"}'
  ```

## 🎯 Step 5: Auto-Test
- [ ] Run the auto-test script: `node auto-test-webhook.js`
- [ ] Enter your ngrok URL when prompted
- [ ] Verify all tests pass

## 🔍 Troubleshooting
- [ ] **Webhook verification fails**: Check verify token matches `.env`
- [ ] **Ngrok connection refused**: Ensure backend is running on port 5000
- [ ] **Meta API errors**: Verify Page Access Token is correct
- [ ] **Database errors**: Check MongoDB connection

## 📱 Final Steps
- [ ] Send a real message to your Facebook Page
- [ ] Verify message appears in your backend logs
- [ ] Test sending a reply via your API
- [ ] Monitor webhook delivery in Meta Developer Console

## 🎉 Success Indicators
- ✅ Webhook verification returns challenge string
- ✅ POST requests to webhook return "OK"
- ✅ Messages are saved to MongoDB
- ✅ Send API successfully sends messages to Facebook
- ✅ Real Facebook messages are received and processed

---
**Need help?** Check the logs, verify tokens, and ensure all services are running!


