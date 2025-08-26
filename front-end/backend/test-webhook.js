const axios = require('axios');

// Replace this with your actual ngrok URL
const NGROK_URL = 'https://YOUR_ACTUAL_NGROK_URL.ngrok-free.app';

async function testWebhook() {
  console.log('🧪 Testing Webhook Endpoint\n');
  
  try {
    // Test webhook verification
    console.log('1️⃣ Testing webhook verification...');
    const verifyResponse = await axios.get(`${NGROK_URL}/webhook`, {
      params: {
        'hub.mode': 'subscribe',
        'hub.verify_token': 'your_secret_token',
        'hub.challenge': '1234567890'
      }
    });
    
    console.log('✅ Webhook verification successful!');
    console.log('Response:', verifyResponse.data);
    console.log('Expected: 1234567890\n');
    
    // Test webhook POST
    console.log('2️⃣ Testing webhook POST...');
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
    
    const postResponse = await axios.post(`${NGROK_URL}/webhook`, webhookData, {
      headers: { 'Content-Type': 'application/json' }
    });
    
    console.log('✅ Webhook POST successful!');
    console.log('Response:', postResponse.data);
    console.log('Expected: OK\n');
    
    console.log('🎉 All tests passed! Your webhook is working correctly.');
    console.log('\n📝 Next steps:');
    console.log('1. Copy this ngrok URL to Meta Developer Console');
    console.log('2. Set your webhook URL to:', NGROK_URL + '/webhook');
    console.log('3. Use "your_secret_token" as your verify token');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    
    if (error.code === 'ENOTFOUND') {
      console.log('\n💡 Make sure to:');
      console.log('1. Replace YOUR_ACTUAL_NGROK_URL with your real ngrok URL');
      console.log('2. Start ngrok with: ngrok http 5000');
    } else if (error.response) {
      console.log('Response status:', error.response.status);
      console.log('Response data:', error.response.data);
    }
  }
}

// Instructions
console.log('📋 Instructions:');
console.log('1. Start ngrok: ngrok http 5000');
console.log('2. Copy the ngrok URL from the output');
console.log('3. Replace YOUR_ACTUAL_NGROK_URL in this script');
console.log('4. Run: node test-webhook.js');
console.log('');

// Check if URL is still placeholder
if (NGROK_URL.includes('YOUR_ACTUAL_NGROK_URL')) {
  console.log('⚠️  Please replace YOUR_ACTUAL_NGROK_URL with your real ngrok URL');
  console.log('Example: https://abc123-def456-ghi789.ngrok-free.app');
} else {
  testWebhook();
}


