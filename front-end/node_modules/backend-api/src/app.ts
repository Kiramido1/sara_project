import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';

// Import models first to ensure they are registered
import './models';

import authRoutes from './modules/auth/routes';
import profileRoutes from './modules/profile/routes';
import metaWebhook from './modules/webhooks/meta';
import metaSendRoutes from './modules/meta-send/routes';
import messageRoutes from './modules/messages/routes';
import ticketRoutes from './modules/tickets/routes';
import adminRoutes from './modules/admin/routes';
import facebookAuthRoutes from './modules/social-login/facebook';
import { errorHandler, notFoundHandler } from './middlewares/error';

// Create Express application
const app = express();

// Import config after dotenv is loaded
import { config } from './config/env';

// Meta configuration startup check
if (!config.FB_VERIFY_TOKEN || config.FB_VERIFY_TOKEN === 'change_me') {
  console.warn('[META] ⚠️  Missing FB_VERIFY_TOKEN — Meta verification will fail.');
  console.warn('[META]    Set FB_VERIFY_TOKEN in backend/.env for Meta webhook verification.');
}

if (!config.FB_PAGE_ACCESS_TOKEN || config.FB_PAGE_ACCESS_TOKEN === 'replace_with_real_page_token') {
  console.warn('[META] ⚠️  Missing FB_PAGE_ACCESS_TOKEN — Cannot send messages to Facebook.');
  console.warn('[META]    Set FB_PAGE_ACCESS_TOKEN in backend/.env to send messages.');
}

// CORS configuration
const corsOptions = {
  origin: function (origin: string | undefined, callback: Function) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    const allowedOrigins = [
      config.FRONTEND_ORIGIN,
      'http://localhost:3000',
      'http://localhost:5173',
      'http://localhost:5174',
      'http://localhost:5175',
      'http://localhost:5176',
      'http://localhost:5177',
      'http://127.0.0.1:5173',
      'http://127.0.0.1:5174',
      'http://127.0.0.1:5175',
      'http://127.0.0.1:5176',
      'http://127.0.0.1:5177'
    ];
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      console.log('CORS blocked origin:', origin);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Origin', 'Accept'],
};

app.use(cors(corsOptions));

// Body parsing middleware
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

// Cookie parser
app.use(cookieParser());

// Trust proxy for secure cookies behind ngrok
app.set('trust proxy', 1);

// Session for passport (dev only; configure store for prod)
import session from 'express-session';
import passport from './auth/passport-facebook';

app.use(session({
  secret: process.env.SESSION_SECRET || 'dev_secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    sameSite: 'lax',
    secure: false, // passport needs a session; cookie for auth JWT is set secure=true later
  }
}));

app.use(passport.initialize());
app.use(passport.session());

// Logging middleware
const morganFormat = config.NODE_ENV === 'production' ? 'combined' : 'dev';
app.use(morgan(morganFormat));

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    status: 'ok',
    message: 'Sara API is running',
    version: '1.0.0',
    environment: config.NODE_ENV,
    timestamp: new Date().toISOString()
  });
});

// Database health check endpoint
app.get('/health/db', (req, res) => {
  res.json({
    status: 'ok',
    database: 'MongoDB',
    message: 'Database connection status will be updated on server startup.',
    timestamp: new Date().toISOString()
  });
});

// API routes
app.use('/api', authRoutes);
app.use('/api', profileRoutes);

// Meta webhook routes (no /api prefix for webhook verification)
app.use('/', metaWebhook);

// Facebook OAuth routes
app.use(facebookAuthRoutes);

// Meta send routes
app.use(metaSendRoutes);

// Message and ticket management routes
app.use(messageRoutes);
app.use(ticketRoutes);

// Admin routes
app.use(adminRoutes);

// 404 handler
app.use(notFoundHandler);

// Error handling middleware (must be last)
app.use(errorHandler);

export default app;
