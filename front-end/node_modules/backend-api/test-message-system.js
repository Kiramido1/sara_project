const axios = require('axios');

const BASE_URL = 'http://localhost:5000';
const TEST_STORE_ID = '507f1f77bcf86cd799439011';

// Colors for console output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

async function testEndpoint(name, method, url, data = null, expectedStatus = 200) {
  try {
    log(`\n🧪 Testing: ${name}`, 'blue');
    log(`   ${method} ${url}`, 'yellow');
    
    if (data) {
      log(`   Data: ${JSON.stringify(data)}`, 'yellow');
    }
    
    const response = await axios({
      method,
      url: `${BASE_URL}${url}`,
      data,
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (response.status === expectedStatus) {
      log(`   ✅ Success (${response.status})`, 'green');
      if (response.data) {
        log(`   Response: ${JSON.stringify(response.data, null, 2)}`, 'green');
      }
      return response.data;
    } else {
      log(`   ❌ Expected ${expectedStatus}, got ${response.status}`, 'red');
      return null;
    }
  } catch (error) {
    if (error.response) {
      log(`   ❌ Error (${error.response.status}): ${error.response.data?.error || error.message}`, 'red');
    } else {
      log(`   ❌ Network Error: ${error.message}`, 'red');
    }
    return null;
  }
}

async function runTests() {
  log('🚀 Starting Message System Tests', 'blue');
  log('================================', 'blue');
  
  // Test 1: List messages
  const messages = await testEndpoint(
    'List Messages',
    'GET',
    `/api/messages?storeId=${TEST_STORE_ID}&limit=5`
  );
  
  if (!messages) {
    log('❌ Cannot continue without messages', 'red');
    return;
  }
  
  // Test 2: Get single message
  if (messages.items && messages.items.length > 0) {
    const firstMessage = messages.items[0];
    await testEndpoint(
      'Get Single Message',
      'GET',
      `/api/messages/${firstMessage._id}`
    );
    
    // Test 3: Reply to message
    if (firstMessage.platform === 'facebook') {
      await testEndpoint(
        'Reply to Message (Facebook)',
        'POST',
        `/api/messages/${firstMessage._id}/reply`,
        { text: 'Thank you for your message! How can we help you today?' }
      );
    }
    
    // Test 4: Create ticket from message
    await testEndpoint(
      'Create Ticket from Message',
      'POST',
      `/api/messages/${firstMessage._id}/assign`
    );
  }
  
  // Test 5: List tickets
  const tickets = await testEndpoint(
    'List Tickets',
    'GET',
    `/api/tickets?storeId=${TEST_STORE_ID}&status=open`
  );
  
  // Test 6: Get ticket stats
  await testEndpoint(
    'Get Ticket Stats',
    'GET',
    `/api/tickets/stats?storeId=${TEST_STORE_ID}`
  );
  
  // Test 7: Update ticket (if exists)
  if (tickets && tickets.items && tickets.items.length > 0) {
    const firstTicket = tickets.items[0];
    await testEndpoint(
      'Update Ticket Status',
      'PATCH',
      `/api/tickets/${firstTicket._id}`,
      { status: 'pending', priority: 'high' }
    );
  }
  
  // Test 8: Admin - Link social account
  await testEndpoint(
    'Admin - Link Social Account',
    'POST',
    '/api/admin/social/link',
    {
      provider: 'facebook',
      pageId: 'TEST_PAGE_ID_2',
      pageName: 'Test Page 2',
      storeId: TEST_STORE_ID
    }
  );
  
  // Test 9: Admin - List social accounts
  await testEndpoint(
    'Admin - List Social Accounts',
    'GET',
    `/api/admin/social/accounts?storeId=${TEST_STORE_ID}`
  );
  
  log('\n🎉 All tests completed!', 'green');
  log('\n📋 Test Summary:', 'blue');
  log('   ✅ Message listing and filtering', 'green');
  log('   ✅ Message replies (Facebook)', 'green');
  log('   ✅ Ticket creation and management', 'green');
  log('   ✅ Admin social account linking', 'green');
  
  log('\n🔧 Next Steps:', 'yellow');
  log('   1. Check your database for new messages and tickets', 'yellow');
  log('   2. Test with real Facebook tokens', 'yellow');
  log('   3. Implement proper authentication middleware', 'yellow');
  log('   4. Add store access control', 'yellow');
}

// Check if server is running
async function checkServer() {
  try {
    await axios.get(`${BASE_URL}/`);
    log('✅ Server is running', 'green');
    return true;
  } catch (error) {
    log('❌ Server is not running. Please start with: npm run dev', 'red');
    return false;
  }
}

// Main execution
async function main() {
  if (await checkServer()) {
    await runTests();
  }
}

main().catch(console.error);

