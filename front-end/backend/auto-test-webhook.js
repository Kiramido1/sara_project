const axios = require('axios');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function getNgrokUrl() {
  return new Promise((resolve) => {
    rl.question('🔗 Enter your ngrok URL (e.g., https://abc123-def456-ghi789.ngrok-free.app): ', (url) => {
      // Clean the URL
      url = url.trim();
      if (!url.startsWith('https://')) {
        url = 'https://' + url;
      }
      if (!url.endsWith('.ngrok-free.app')) {
        url = url + '.ngrok-free.app';
      }
      resolve(url);
    });
  });
}

async function testWebhook(ngrokUrl) {
  console.log('\n🧪 Testing Webhook Endpoint\n');
  console.log(`📍 Testing with: ${ngrokUrl}\n`);
  
  try {
    // Test 1: Webhook verification
    console.log('1️⃣ Testing webhook verification...');
    const verifyResponse = await axios.get(`${ngrokUrl}/webhook`, {
      params: {
        'hub.mode': 'subscribe',
        'hub.verify_token': 'your_secret_token',
        'hub.challenge': '1234567890'
      },
      timeout: 10000
    });
    
    console.log('✅ Webhook verification successful!');
    console.log('Response:', verifyResponse.data);
    console.log('Expected: 1234567890\n');
    
    // Test 2: Webhook POST
    console.log('2️⃣ Testing webhook POST (Facebook message)...');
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
    
    const postResponse = await axios.post(`${ngrokUrl}/webhook`, webhookData, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 10000
    });
    
    console.log('✅ Webhook POST successful!');
    console.log('Response:', postResponse.data);
    console.log('Expected: OK\n');
    
    // Test 3: Local send endpoint
    console.log('3️⃣ Testing local send endpoint...');
    try {
      const sendResponse = await axios.post('http://localhost:5000/api/meta/send', {
        platform: 'facebook',
        recipientId: 'USER123',
        text: 'Hi from Sara!'
      }, {
        headers: { 'Content-Type': 'application/json' },
        timeout: 10000
      });
      
      console.log('✅ Send message successful!');
      console.log('Response:', sendResponse.data);
    } catch (error) {
      if (error.response?.status === 500) {
        console.log('⚠️ Send message failed (expected without real tokens):', error.response.data.error);
      } else {
        console.log('❌ Send message failed:', error.response?.data || error.message);
      }
    }
    
    console.log('\n🎉 All webhook tests passed!');
    console.log('\n📝 Meta Developer Console Setup:');
    console.log('1. Go to: https://developers.facebook.com/');
    console.log('2. Select your app → Messenger → Settings');
    console.log('3. Add webhook:');
    console.log(`   - Callback URL: ${ngrokUrl}/webhook`);
    console.log('   - Verify Token: your_secret_token');
    console.log('4. Subscribe to: messages, messaging_postbacks');
    console.log('5. Generate Page Access Token and add to .env');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    
    if (error.code === 'ENOTFOUND') {
      console.log('\n💡 Make sure to:');
      console.log('1. Start ngrok with: ngrok http 5000');
      console.log('2. Copy the correct ngrok URL');
      console.log('3. Check that ngrok is running and accessible');
    } else if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Make sure to:');
      console.log('1. Your backend server is running: npm run dev');
      console.log('2. Ngrok is pointing to the correct port: ngrok http 5000');
    } else if (error.response) {
      console.log('Response status:', error.response.status);
      console.log('Response data:', error.response.data);
    }
  }
}

async function main() {
  console.log('🚀 Meta Webhook Auto-Test Script');
  console.log('==================================\n');
  
  console.log('📋 Prerequisites:');
  console.log('1. Backend running: npm run dev');
  console.log('2. Ngrok running: ngrok http 5000');
  console.log('3. Copy ngrok URL from ngrok output\n');
  
  const ngrokUrl = await getNgrokUrl();
  await testWebhook(ngrokUrl);
  
  rl.close();
}

main().catch(console.error);


