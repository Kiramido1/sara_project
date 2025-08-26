# PowerShell script to generate SSL certificates for local development
# Run this script as Administrator

Write-Host "🔐 Generating SSL certificates for local development..." -ForegroundColor Green

# Create SSL directory if it doesn't exist
$SSL_DIR = Join-Path $PSScriptRoot "ssl"
if (!(Test-Path $SSL_DIR)) {
    New-Item -ItemType Directory -Path $SSL_DIR -Force | Out-Null
    Write-Host "📁 Created SSL directory" -ForegroundColor Yellow
}

# Check if OpenSSL is available
try {
    $opensslVersion = openssl version 2>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ OpenSSL found: $opensslVersion" -ForegroundColor Green
    } else {
        throw "OpenSSL not working"
    }
} catch {
    Write-Host "❌ OpenSSL is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install OpenSSL from: https://slproweb.com/products/Win32OpenSSL.html" -ForegroundColor Yellow
    Write-Host "After installation, add OpenSSL to your PATH environment variable" -ForegroundColor Yellow
    Write-Host "Typical path: C:\Program Files\OpenSSL-Win64\bin" -ForegroundColor Yellow
    exit 1
}

# Generate private key
Write-Host "🔑 Generating private key..." -ForegroundColor Yellow
$keyPath = Join-Path $SSL_DIR "key.pem"
openssl genrsa -out $keyPath 2048
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to generate private key" -ForegroundColor Red
    exit 1
}

# Generate certificate signing request
Write-Host "📝 Generating certificate signing request..." -ForegroundColor Yellow
$csrPath = Join-Path $SSL_DIR "csr.pem"
openssl req -new -key $keyPath -out $csrPath -subj "/C=US/ST=State/L=City/O=Organization/CN=localhost"
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to generate CSR" -ForegroundColor Red
    exit 1
}

# Generate self-signed certificate
Write-Host "🏷️  Generating self-signed certificate..." -ForegroundColor Yellow
$certPath = Join-Path $SSL_DIR "cert.pem"
openssl x509 -req -in $csrPath -signkey $keyPath -out $certPath -days 365
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to generate certificate" -ForegroundColor Red
    exit 1
}

# Clean up CSR file
Remove-Item $csrPath -Force

Write-Host "✅ SSL certificates generated successfully!" -ForegroundColor Green
Write-Host "📁 Files created:" -ForegroundColor Yellow
Write-Host "   - $keyPath" -ForegroundColor Cyan
Write-Host "   - $certPath" -ForegroundColor Cyan
Write-Host ""
Write-Host "🚀 You can now run the HTTPS server with:" -ForegroundColor Green
Write-Host "   npm run dev:https" -ForegroundColor Cyan
Write-Host ""
Write-Host "⚠️  Note: Your browser will show a security warning for self-signed certificates." -ForegroundColor Yellow
Write-Host "   Click 'Advanced' and 'Proceed to localhost' to continue." -ForegroundColor Yellow
