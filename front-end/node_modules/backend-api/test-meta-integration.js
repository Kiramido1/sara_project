const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function testMetaIntegration() {
  console.log('🧪 Testing Meta Integration...\n');

  try {
    // Test 1: Webhook verification
    console.log('1️⃣ Testing webhook verification...');
    const verifyResponse = await axios.get(`${BASE_URL}/webhook`, {
      params: {
        'hub.mode': 'subscribe',
        'hub.verify_token': 'your_secret_token',
        'hub.challenge': '1234567890'
      }
    });
    console.log('✅ Webhook verification successful:', verifyResponse.data);
    console.log('Expected: 1234567890\n');

    // Test 2: Fake webhook POST (Facebook page message)
    console.log('2️⃣ Testing webhook POST (Facebook page message)...');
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

    // Test 3: Send message (this will fail without real tokens, but tests the endpoint)
    console.log('3️⃣ Testing send message endpoint...');
    const sendData = {
      platform: 'facebook',
      recipientId: 'USER123',
      text: 'Hello from Sara!'
    };

    try {
      const sendResponse = await axios.post(`${BASE_URL}/api/meta/send`, sendData, {
        headers: { 'Content-Type': 'application/json' }
      });
      console.log('✅ Send message successful:', sendResponse.data);
    } catch (error) {
      console.log('⚠️ Send message failed (expected without real tokens):', error.response?.data || error.message);
    }
    console.log('');

    // Test 4: Get messages
    console.log('4️⃣ Testing get messages endpoint...');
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

    // Test 5: Get message stats
    console.log('5️⃣ Testing get message stats endpoint...');
    try {
      const statsResponse = await axios.get(`${BASE_URL}/api/meta/messages/stats`, {
        params: {
          platform: 'facebook'
        }
      });
      console.log('✅ Get message stats successful:', statsResponse.data);
    } catch (error) {
      console.log('⚠️ Get message stats failed:', error.response?.data || error.message);
    }
    console.log('');

    console.log('🎉 Meta integration tests completed!');
    console.log('\n📝 Next steps:');
    console.log('1. Set up your .env file with real Meta tokens');
    console.log('2. Use ngrok to expose your local server');
    console.log('3. Configure webhook URL in Meta Developer Console');
    console.log('4. Test with real Facebook/Instagram messages');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

// Run tests
testMetaIntegration();



