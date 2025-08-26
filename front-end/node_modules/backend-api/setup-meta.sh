#!/bin/bash

echo "🚀 Meta Integration Setup Script"
echo "=================================="

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp env.example .env
    echo "✅ .env file created. Please edit it with your Meta tokens."
else
    echo "✅ .env file already exists."
fi

# Check if required environment variables are set
echo ""
echo "🔍 Checking environment variables..."

if grep -q "FB_VERIFY_TOKEN=your_secret_token" .env; then
    echo "⚠️  Please set FB_VERIFY_TOKEN in .env"
else
    echo "✅ FB_VERIFY_TOKEN is configured"
fi

if grep -q "FB_PAGE_ACCESS_TOKEN=your_page_access_token" .env; then
    echo "⚠️  Please set FB_PAGE_ACCESS_TOKEN in .env"
else
    echo "✅ FB_PAGE_ACCESS_TOKEN is configured"
fi

if grep -q "META_API_VERSION=v20.0" .env; then
    echo "✅ META_API_VERSION is configured"
else
    echo "⚠️  Please set META_API_VERSION in .env"
fi

echo ""
echo "📋 Next Steps:"
echo "1. Edit .env file with your Meta tokens"
echo "2. Start the backend: npm run dev"
echo "3. Run ngrok: ngrok http 5000"
echo "4. Configure webhook in Meta Developer Console"
echo "5. Test with: node test-meta-integration.js"
echo ""
echo "🔗 Meta Developer Console: https://developers.facebook.com/"
echo "📚 Documentation: META_INTEGRATION_GUIDE.md"


