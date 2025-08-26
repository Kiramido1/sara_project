#!/bin/bash

echo "🔐 Generating SSL certificates for local development..."

# Create SSL directory if it doesn't exist
SSL_DIR="$(dirname "$0")/ssl"
mkdir -p "$SSL_DIR"
echo "📁 Created SSL directory"

# Check if OpenSSL is available
if ! command -v openssl &> /dev/null; then
    echo "❌ OpenSSL is not installed"
    echo "Please install OpenSSL:"
    echo "  macOS: brew install openssl"
    echo "  Ubuntu/Debian: sudo apt-get install openssl"
    echo "  CentOS/RHEL: sudo yum install openssl"
    exit 1
fi

echo "✅ OpenSSL found: $(openssl version)"

# Generate private key
echo "🔑 Generating private key..."
openssl genrsa -out "$SSL_DIR/key.pem" 2048

# Generate certificate signing request
echo "📝 Generating certificate signing request..."
openssl req -new -key "$SSL_DIR/key.pem" -out "$SSL_DIR/csr.pem" -subj "/C=US/ST=State/L=City/O=Organization/CN=localhost"

# Generate self-signed certificate
echo "🏷️  Generating self-signed certificate..."
openssl x509 -req -in "$SSL_DIR/csr.pem" -signkey "$SSL_DIR/key.pem" -out "$SSL_DIR/cert.pem" -days 365

# Clean up CSR file
rm "$SSL_DIR/csr.pem"

echo "✅ SSL certificates generated successfully!"
echo "📁 Files created:"
echo "   - $SSL_DIR/key.pem"
echo "   - $SSL_DIR/cert.pem"
echo ""
echo "🚀 You can now run the HTTPS server with:"
echo "   npm run dev:https"
echo ""
echo "⚠️  Note: Your browser will show a security warning for self-signed certificates."
echo "   Click 'Advanced' and 'Proceed to localhost' to continue."
