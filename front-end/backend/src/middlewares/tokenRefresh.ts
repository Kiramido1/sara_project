import { Request, Response, NextFunction } from 'express';
import { createLogger } from '../utils/logger';
import { checkTokenRefreshNeeded } from '../modules/auth/tokenRefreshService';
import { getSocialUserAccessToken } from '../modules/auth/socialUserService';

const logger = createLogger('token-refresh-middleware');

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    role: string;
  };
}

/**
 * Middleware to check and refresh tokens before API calls
 * This middleware runs before protected routes that need social media data
 */
export const checkAndRefreshToken = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.user) {
      return next();
    }

    // Check if this is a social media API call
    const isSocialMediaCall = req.path.includes('/facebook/') || req.path.includes('/instagram/');
    
    if (!isSocialMediaCall) {
      return next();
    }

    // Extract platform and userId from the request
    let platform: 'facebook' | 'instagram' | null = null;
    let userId: string | null = null;

    // Try to get from path parameters
    if (req.params.platform && req.params.userId) {
      platform = req.params.platform as 'facebook' | 'instagram';
      userId = req.params.userId;
    } else if (req.path.includes('/facebook/')) {
      platform = 'facebook';
      // For Facebook calls, we need to get the userId from the user's social account
      // This is a simplified approach - you might want to implement this differently
      const accessToken = await getSocialUserAccessToken('facebook', req.user.id);
      if (accessToken) {
        userId = req.user.id;
      }
    } else if (req.path.includes('/instagram/')) {
      platform = 'instagram';
      const accessToken = await getSocialUserAccessToken('instagram', req.user.id);
      if (accessToken) {
        userId = req.user.id;
      }
    }

    if (!platform || !userId) {
      return next();
    }

    // Check if token needs refresh
    const refreshStatus = await checkTokenRefreshNeeded(platform, userId);

    if (refreshStatus.needsRefresh) {
      logger.info(`Token needs refresh for ${platform} user ${userId}. Days until expiry: ${refreshStatus.daysUntilExpiry}`);
      
      // Add refresh info to request for potential handling
      req.tokenRefreshInfo = {
        platform,
        userId,
        needsRefresh: true,
        daysUntilExpiry: refreshStatus.daysUntilExpiry,
        expiresAt: refreshStatus.expiresAt,
      };

      // You can choose to:
      // 1. Automatically refresh the token here
      // 2. Return an error asking the user to refresh
      // 3. Continue with the request but warn about token expiry
      
      // For now, we'll continue but add a warning header
      res.set('X-Token-Refresh-Needed', 'true');
      res.set('X-Token-Expires-In', `${refreshStatus.daysUntilExpiry} days`);
    }

    next();
  } catch (error: any) {
    logger.error('Token refresh middleware error:', error);
    // Don't block the request, just log the error
    next();
  }
};

/**
 * Middleware to automatically refresh tokens when they're about to expire
 * This runs on all protected routes
 */
export const autoRefreshToken = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.user) {
      return next();
    }

    // Check if user has any social media accounts that need token refresh
    const platforms: ('facebook' | 'instagram')[] = ['facebook', 'instagram'];
    
    for (const platform of platforms) {
      try {
        const refreshStatus = await checkTokenRefreshNeeded(platform, req.user.id);
        
        if (refreshStatus.needsRefresh && refreshStatus.daysUntilExpiry <= 3) {
          // Token expires in 3 days or less - add warning header
          res.set(`X-${platform.charAt(0).toUpperCase() + platform.slice(1)}-Token-Expires-Soon`, 'true');
          res.set(`X-${platform.charAt(0).toUpperCase() + platform.slice(1)}-Token-Expires-In`, `${refreshStatus.daysUntilExpiry} days`);
        }
      } catch (error) {
        // Ignore errors for individual platform checks
        logger.debug(`Failed to check ${platform} token status:`, error);
      }
    }

    next();
  } catch (error: any) {
    logger.error('Auto refresh middleware error:', error);
    next();
  }
};

/**
 * Middleware to handle token refresh errors gracefully
 */
export const handleTokenRefreshErrors = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error.message && error.message.includes('token')) {
    logger.warn('Token-related error detected:', error.message);
    
    // Return a specific error response for token issues
    return res.status(401).json({
      success: false,
      error: 'Token expired or invalid. Please refresh your social media connection.',
      code: 'TOKEN_REFRESH_NEEDED',
      action: 'refresh_social_token',
    });
  }

  next(error);
};

