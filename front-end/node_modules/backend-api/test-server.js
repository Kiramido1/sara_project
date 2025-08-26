// Simple test server to verify our setup works
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

const app = express();

// Basic middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// Test routes
app.get('/', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Backend server is running!',
    timestamp: new Date().toISOString()
  });
});

app.post('/api/test', (req, res) => {
  res.json({ 
    message: 'Test endpoint working!',
    body: req.body 
  });
});

// Mock auth routes for testing
app.post('/api/register', (req, res) => {
  console.log('Register request:', req.body);
  res.json({
    user: {
      id: 1,
      name: req.body.name || 'Test User',
      email: req.body.email || 'test@example.com',
      role: req.body.role || 'store_owner'
    }
  });
});

app.post('/api/login', (req, res) => {
  console.log('Login request:', req.body);
  // Set a test cookie
  res.cookie('access_token', 'test-jwt-token', {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  });
  
  res.json({
    user: {
      id: 1,
      name: 'Test User',
      email: req.body.email || 'test@example.com',
      role: 'store_owner'
    }
  });
});

app.post('/api/logout', (req, res) => {
  res.clearCookie('access_token');
  res.json({ ok: true });
});

app.get('/api/me', (req, res) => {
  const token = req.cookies.access_token;
  if (!token) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  
  res.json({
    user: {
      id: 1,
      name: 'Test User',
      email: 'test@example.com',
      role: 'store_owner'
    }
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Test server running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 CORS enabled for: http://localhost:5173`);
  console.log('');
  console.log('Available endpoints:');
  console.log('  GET  /           - Health check');
  console.log('  POST /api/test   - Test endpoint');
  console.log('  POST /api/register - Mock register');
  console.log('  POST /api/login  - Mock login');
  console.log('  POST /api/logout - Mock logout');
  console.log('  GET  /api/me     - Mock profile');
});






