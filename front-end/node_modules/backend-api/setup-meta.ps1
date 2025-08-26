# Meta Integration Setup Script for Windows
Write-Host "🚀 Meta Integration Setup Script" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Green

# Check if .env exists
if (-not (Test-Path ".env")) {
    Write-Host "📝 Creating .env file from template..." -ForegroundColor Yellow
    Copy-Item "env.example" ".env"
    Write-Host "✅ .env file created. Please edit it with your Meta tokens." -ForegroundColor Green
} else {
    Write-Host "✅ .env file already exists." -ForegroundColor Green
}

# Check if required environment variables are set
Write-Host ""
Write-Host "🔍 Checking environment variables..." -ForegroundColor Cyan

$envContent = Get-Content ".env" -ErrorAction SilentlyContinue

if ($envContent -match "FB_VERIFY_TOKEN=your_secret_token") {
    Write-Host "⚠️  Please set FB_VERIFY_TOKEN in .env" -ForegroundColor Yellow
} else {
    Write-Host "✅ FB_VERIFY_TOKEN is configured" -ForegroundColor Green
}

if ($envContent -match "FB_PAGE_ACCESS_TOKEN=your_page_access_token") {
    Write-Host "⚠️  Please set FB_PAGE_ACCESS_TOKEN in .env" -ForegroundColor Yellow
} else {
    Write-Host "✅ FB_PAGE_ACCESS_TOKEN is configured" -ForegroundColor Green
}

if ($envContent -match "META_API_VERSION=v20.0") {
    Write-Host "✅ META_API_VERSION is configured" -ForegroundColor Green
} else {
    Write-Host "⚠️  Please set META_API_VERSION in .env" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "📋 Next Steps:" -ForegroundColor Cyan
Write-Host "1. Edit .env file with your Meta tokens"
Write-Host "2. Start the backend: npm run dev"
Write-Host "3. Run ngrok: ngrok http 5000"
Write-Host "4. Configure webhook in Meta Developer Console"
Write-Host "5. Test with: node test-meta-integration.js"
Write-Host ""
Write-Host "🔗 Meta Developer Console: https://developers.facebook.com/" -ForegroundColor Blue
Write-Host "📚 Documentation: META_INTEGRATION_GUIDE.md" -ForegroundColor Blue


