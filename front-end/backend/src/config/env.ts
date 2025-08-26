import { z } from 'zod';

// Environment schema validation
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().transform(Number).default(() => 5000),
  MONGODB_URI: z.string().url().default('mongodb://localhost:27017/social-commerce'),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters').default('development_jwt_secret_key_for_local_development_only_32_chars'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  COOKIE_NAME: z.string().default('access_token'),
  FRONTEND_ORIGIN: z.string().url().default('http://localhost:5173'),
  CORS_ORIGINS: z.string().optional(),
  LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug']).default('info'),
  RATE_LIMIT_WINDOW_MS: z.string().transform(Number).default(() => 900000), // 15 minutes
  RATE_LIMIT_MAX_REQUESTS: z.string().transform(Number).default(() => 100),
  FB_VERIFY_TOKEN: z.string().default('change_me'),
  FB_PAGE_ACCESS_TOKEN: z.string().default('replace_with_real_page_token'),
  META_API_VERSION: z.string().default('v20.0'),
});

// Parse and validate environment variables
const parseEnv = () => {
  try {
    // Set default JWT_SECRET for development if not provided
    if (!process.env.JWT_SECRET && process.env.NODE_ENV === 'development') {
      process.env.JWT_SECRET = 'development_jwt_secret_key_for_local_development_only_32_chars';
    }
    
    return envSchema.parse(process.env);
  } catch (error) {
    console.error('❌ Environment validation failed:', error);
    process.exit(1);
  }
};

export const config = parseEnv();

// Type-safe config export
export type Config = typeof config;

// Helper functions
export const isDevelopment = config.NODE_ENV === 'development';
export const isProduction = config.NODE_ENV === 'production';
export const isTest = config.NODE_ENV === 'test';

// Meta-specific safety checks
if (!config.FB_VERIFY_TOKEN || config.FB_VERIFY_TOKEN === 'change_me') {
  console.warn('[META] ⚠️  FB_VERIFY_TOKEN is not set or using default value.');
  console.warn('[META]    Set FB_VERIFY_TOKEN in backend/.env for Meta webhook verification.');
  console.warn('[META]    Meta verification will fail until this is configured.');
}

if (!config.FB_PAGE_ACCESS_TOKEN || config.FB_PAGE_ACCESS_TOKEN === 'replace_with_real_page_token') {
  console.warn('[META] ⚠️  FB_PAGE_ACCESS_TOKEN is not set or using default value.');
  console.warn('[META]    Set FB_PAGE_ACCESS_TOKEN in backend/.env to send messages to Facebook.');
}
