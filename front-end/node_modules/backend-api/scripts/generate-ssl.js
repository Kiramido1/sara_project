const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const SSL_DIR = path.join(__dirname, '../ssl');

console.log('🔐 Generating SSL certificates for local development...');

// Create SSL directory if it doesn't exist
if (!fs.existsSync(SSL_DIR)) {
  fs.mkdirSync(SSL_DIR, { recursive: true });
  console.log('📁 Created SSL directory');
}

// Check if OpenSSL is available
try {
  execSync('openssl version', { stdio: 'ignore' });
} catch (error) {
  console.error('❌ OpenSSL is not installed or not in PATH');
  console.error('Please install OpenSSL and try again');
  console.error('Windows: Download from https://slproweb.com/products/Win32OpenSSL.html');
  console.error('macOS: brew install openssl');
  console.error('Linux: sudo apt-get install openssl');
  process.exit(1);
}

// Generate private key
console.log('🔑 Generating private key...');
execSync(`openssl genrsa -out "${path.join(SSL_DIR, 'key.pem')}" 2048`, { stdio: 'inherit' });

// Generate certificate signing request
console.log('📝 Generating certificate signing request...');
execSync(`openssl req -new -key "${path.join(SSL_DIR, 'key.pem')}" -out "${path.join(SSL_DIR, 'csr.pem')}" -subj "/C=US/ST=State/L=City/O=Organization/CN=localhost"`, { stdio: 'inherit' });

// Generate self-signed certificate
console.log('🏷️  Generating self-signed certificate...');
execSync(`openssl x509 -req -in "${path.join(SSL_DIR, 'csr.pem')}" -signkey "${path.join(SSL_DIR, 'key.pem')}" -out "${path.join(SSL_DIR, 'cert.pem')}" -days 365`, { stdio: 'inherit' });

// Clean up CSR file
fs.unlinkSync(path.join(SSL_DIR, 'csr.pem'));

console.log('✅ SSL certificates generated successfully!');
console.log('📁 Files created:');
console.log(`   - ${path.join(SSL_DIR, 'key.pem')}`);
console.log(`   - ${path.join(SSL_DIR, 'cert.pem')}`);
console.log('');
console.log('🚀 You can now run the HTTPS server with:');
console.log('   npm run dev:https');
console.log('');
console.log('⚠️  Note: Your browser will show a security warning for self-signed certificates.');
console.log('   Click "Advanced" and "Proceed to localhost" to continue.');
