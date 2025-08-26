const crypto = require('crypto');

console.log('🔐 Generating secure verification token for Facebook webhook...');
console.log('');

// Generate a secure random token
const verifyToken = crypto.randomBytes(32).toString('hex');

console.log('✅ Your verification token has been generated!');
console.log('');
console.log('📋 Copy this token to your Facebook webhook configuration:');
console.log('');
console.log(`🔑 VERIFICATION TOKEN: ${verifyToken}`);
console.log('');
console.log('📝 Add this to your backend/.env file:');
console.log(`FB_VERIFY_TOKEN=${verifyToken}`);
console.log('');
console.log('⚠️  IMPORTANT: Keep this token secret and secure!');
console.log('   - Never commit it to version control');
console.log('   - Use different tokens for development and production');
console.log('   - This token is used to verify webhook requests from Facebook');
console.log('');
console.log('🚀 Next steps:');
console.log('1. Copy the token above');
console.log('2. Paste it in Facebook webhook configuration');
console.log('3. Add FB_VERIFY_TOKEN to your .env file');
console.log('4. Restart your server');
console.log('');
console.log('🔒 Token generated at:', new Date().toISOString());
