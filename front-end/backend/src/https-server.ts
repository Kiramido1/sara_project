import dotenv from 'dotenv';
import https from 'https';
import fs from 'fs';
import path from 'path';
import app from './app';
import { connectDB } from './config/db';

dotenv.config();

// SSL Certificate paths (self-signed for development)
const SSL_KEY_PATH = path.join(__dirname, '../ssl/key.pem');
const SSL_CERT_PATH = path.join(__dirname, '../ssl/cert.pem');

// Check if SSL certificates exist
const hasSSL = fs.existsSync(SSL_KEY_PATH) && fs.existsSync(SSL_CERT_PATH);

// Start the server
const PORT = Number(process.env.PORT || 5000);
const HTTPS_PORT = Number(process.env.HTTPS_PORT || 5001);

connectDB()
  .then(() => {
    if (hasSSL) {
      // HTTPS Server
      const httpsOptions = {
        key: fs.readFileSync(SSL_KEY_PATH),
        cert: fs.readFileSync(SSL_CERT_PATH)
      };

      https.createServer(httpsOptions, app).listen(HTTPS_PORT, () => {
        console.log(`🔒 HTTPS Server is running on https://localhost:${HTTPS_PORT}`);
        console.log(`⚠️  Note: You may see a security warning in your browser. Click "Advanced" and "Proceed to localhost"`);
      });
    } else {
      // HTTP Server (fallback)
      app.listen(PORT, () => {
        console.log(`🚀 HTTP Server is running on http://localhost:${PORT}`);
        console.log(`⚠️  Facebook login requires HTTPS. Run 'npm run generate-ssl' to create SSL certificates.`);
      });
    }
  })
  .catch((err) => {
    console.error('Failed to connect DB', err);
    process.exit(1);
  });
