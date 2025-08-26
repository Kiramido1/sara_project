const axios = require('axios');

const BASE_URL = 'https://4d28166d5f01.ngrok-free.app';

async function testFacebookOAuth() {
  try {
    console.log('🧪 Testing Facebook OAuth...');
    
    // Test 1: Health check
    console.log('\n1️⃣ Testing health check...');
    const health = await axios.get(`${BASE_URL}/`);
    console.log('✅ Health check:', health.data);
    
    // Test 2: Facebook OAuth route
    console.log('\n2️⃣ Testing Facebook OAuth route...');
    try {
      const fbAuth = await axios.get(`${BASE_URL}/auth/facebook`);
      console.log('✅ Facebook OAuth:', fbAuth.data);
    } catch (error) {
      console.log('❌ Facebook OAuth error:', error.response?.data || error.message);
    }
    
    // Test 3: Facebook callback route
    console.log('\n3️⃣ Testing Facebook callback route...');
    try {
      const fbCallback = await axios.get(`${BASE_URL}/auth/facebook/callback`);
      console.log('✅ Facebook callback:', fbCallback.data);
    } catch (error) {
      console.log('❌ Facebook callback error:', error.response?.data || error.message);
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testFacebookOAuth();

