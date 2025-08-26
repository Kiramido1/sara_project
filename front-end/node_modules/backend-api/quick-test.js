const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function quickTest() {
  console.log('🧪 Quick Meta Integration Test\n');

  try {
    // Test 1: Health check
    console.log('1️⃣ Testing server health...');
    const healthResponse = await axios.get(`${BASE_URL}/`);
    console.log('✅ Server is running:', healthResponse.data.message);
    console.log('');

    // Test 2: Webhook verification (should work with default token)
    console.log('2️⃣ Testing webhook verification...');
    const verifyResponse = await axios.get(`${BASE_URL}/webhook`, {
      params: {
        'hub.mode': 'subscribe',
        'hub.verify_token': 'your_secret_token',
        'hub.challenge': '1234567890'
      }
    });
    console.log('✅ Webhook verification successful:', verifyResponse.data);
    console.log('Expected: 1234567890\n');

    // Test 3: Fake webhook POST
    console.log('3️⃣ Testing webhook POST (Facebook page message)...');
    const webhookData = {
      object: 'page',
      entry: [
        {
          id: '123456789',
          time: Math.floor(Date.now() / 1000),
          messaging: [
            {
              sender: { id: 'USER123' },
              recipient: { id: 'PAGE123' },
              timestamp: Math.floor(Date.now() / 1000),
              message: {
                mid: 'm_ABC123',
                text: 'Hello from test!'
              }
            }
          ]
        }
      ]
    };

    const webhookResponse = await axios.post(`${BASE_URL}/webhook`, webhookData, {
      headers: { 'Content-Type': 'application/json' }
    });
    console.log('✅ Webhook POST successful:', webhookResponse.data);
    console.log('Expected: OK\n');

    // Test 4: Send message endpoint (will fail without real tokens, but tests validation)
    console.log('4️⃣ Testing send message endpoint validation...');
    try {
      const sendResponse = await axios.post(`${BASE_URL}/api/meta/send`, {
        platform: 'facebook',
        recipientId: 'USER123',
        text: 'Hello from Sara!'
      }, {
        headers: { 'Content-Type': 'application/json' }
      });
      console.log('✅ Send message successful:', sendResponse.data);
    } catch (error) {
      if (error.response?.status === 500) {
        console.log('⚠️ Send message failed (expected without real tokens):', error.response.data.error);
      } else {
        console.log('❌ Send message failed:', error.response?.data || error.message);
      }
    }
    console.log('');

    // Test 5: Get messages endpoint
    console.log('5️⃣ Testing get messages endpoint...');
    try {
      const messagesResponse = await axios.get(`${BASE_URL}/api/meta/messages`, {
        params: {
          platform: 'facebook',
          senderId: 'USER123',
          limit: 10
        }
      });
      console.log('✅ Get messages successful:', messagesResponse.data);
    } catch (error) {
      console.log('⚠️ Get messages failed:', error.response?.data || error.message);
    }
    console.log('');

    console.log('🎉 Quick test completed!');
    console.log('\n📝 To complete setup:');
    console.log('1. Set real Meta tokens in .env file');
    console.log('2. Use ngrok to expose your server');
    console.log('3. Configure webhook in Meta Developer Console');
    console.log('4. Test with real Facebook messages');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
    console.log('\n💡 Make sure the server is running: npm run dev');
  }
}

// Run test
quickTest();


