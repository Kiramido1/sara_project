import axios from 'axios';
import { createLogger } from '../../utils/logger';
import { 
  findSocialUser, 
  updateSocialUser, 
  findExpiredTokens,
  getSocialUserStats 
} from './socialUserService';

const logger = createLogger('token-refresh-service');

// Facebook API endpoints
const FACEBOOK_GRAPH_API = 'https://graph.facebook.com';
const INSTAGRAM_GRAPH_API = 'https://graph.instagram.com';

export interface TokenRefreshResult {
  success: boolean;
  newAccessToken?: string;
  newRefreshToken?: string;
  expiresAt?: Date;
  error?: string;
}

export interface FacebookTokenExchangeResult {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export interface InstagramTokenRefreshResult {
  access_token: string;
  token_type: string;
  expires_in: number;
}

/**
 * Exchange Facebook short-lived token for long-lived token
 */
export const exchangeFacebookToken = async (
  shortLivedToken: string
): Promise<TokenRefreshResult> => {
  try {
    logger.info('Exchanging Facebook short-lived token for long-lived token');

    const response = await axios.get(`${FACEBOOK_GRAPH_API}/oauth/access_token`, {
      params: {
        grant_type: 'fb_exchange_token',
        client_id: process.env.FACEBOOK_APP_ID,
        client_secret: process.env.FACEBOOK_APP_SECRET,
        fb_exchange_token: shortLivedToken,
      },
    });

    const result: FacebookTokenExchangeResult = response.data;
    
    // Calculate expiration date (60 days from now)
    const expiresAt = new Date(Date.now() + result.expires_in * 1000);

    logger.info('Facebook token exchange successful', {
      expiresIn: result.expires_in,
      expiresAt: expiresAt.toISOString(),
    });

    return {
      success: true,
      newAccessToken: result.access_token,
      expiresAt,
    };
  } catch (error: any) {
    logger.error('Facebook token exchange failed:', error.response?.data || error.message);
    return {
      success: false,
      error: `Facebook token exchange failed: ${error.response?.data?.error?.message || error.message}`,
    };
  }
};

/**
 * Refresh Instagram long-lived token
 */
export const refreshInstagramToken = async (
  longLivedToken: string
): Promise<TokenRefreshResult> => {
  try {
    logger.info('Refreshing Instagram long-lived token');

    const response = await axios.get(`${INSTAGRAM_GRAPH_API}/refresh_access_token`, {
      params: {
        grant_type: 'ig_refresh_token',
        access_token: longLivedToken,
      },
    });

    const result: InstagramTokenRefreshResult = response.data;
    
    // Calculate expiration date (60 days from now)
    const expiresAt = new Date(Date.now() + result.expires_in * 1000);

    logger.info('Instagram token refresh successful', {
      expiresIn: result.expires_in,
      expiresAt: expiresAt.toISOString(),
    });

    return {
      success: true,
      newAccessToken: result.access_token,
      expiresAt,
    };
  } catch (error: any) {
    logger.error('Instagram token refresh failed:', error.response?.data || error.message);
    return {
      success: false,
      error: `Instagram token refresh failed: ${error.response?.data?.error?.message || error.message}`,
    };
  }
};

/**
 * Refresh token for a specific social user
 */
export const refreshUserToken = async (
  platform: 'facebook' | 'instagram',
  userId: string
): Promise<TokenRefreshResult> => {
  try {
    logger.info(`Refreshing token for ${platform} user: ${userId}`);

    // Find user and get current token
    const user = await findSocialUser(platform, userId);
    if (!user) {
      return {
        success: false,
        error: `User not found: ${platform} - ${userId}`,
      };
    }

    let refreshResult: TokenRefreshResult;

    if (platform === 'facebook') {
      refreshResult = await exchangeFacebookToken(user.accessToken);
    } else if (platform === 'instagram') {
      refreshResult = await refreshInstagramToken(user.accessToken);
    } else {
      return {
        success: false,
        error: `Unsupported platform: ${platform}`,
      };
    }

    if (refreshResult.success && refreshResult.newAccessToken) {
      // Update user with new token
      await updateSocialUser(platform, userId, {
        accessToken: refreshResult.newAccessToken,
        expiresAt: refreshResult.expiresAt,
        lastSyncAt: new Date(),
      });

      logger.info(`Token refreshed successfully for ${platform} user: ${userId}`);
    }

    return refreshResult;
  } catch (error: any) {
    logger.error(`Failed to refresh token for ${platform} user ${userId}:`, error);
    return {
      success: false,
      error: `Token refresh failed: ${error.message}`,
    };
  }
};

/**
 * Refresh all expired tokens
 */
export const refreshAllExpiredTokens = async (): Promise<{
  total: number;
  successful: number;
  failed: number;
  results: Array<{
    platform: string;
    userId: string;
    success: boolean;
    error?: string;
  }>;
}> => {
  try {
    logger.info('Starting bulk token refresh for expired tokens');

    const expiredUsers = await findExpiredTokens();
    logger.info(`Found ${expiredUsers.length} users with expired tokens`);

    const results = [];
    let successful = 0;
    let failed = 0;

    for (const user of expiredUsers) {
      try {
        const result = await refreshUserToken(user.platform, user.userId);
        
        results.push({
          platform: user.platform,
          userId: user.userId,
          success: result.success,
          error: result.error,
        });

        if (result.success) {
          successful++;
        } else {
          failed++;
        }
      } catch (error: any) {
        logger.error(`Error refreshing token for ${user.platform} user ${user.userId}:`, error);
        results.push({
          platform: user.platform,
          userId: user.userId,
          success: false,
          error: error.message,
        });
        failed++;
      }
    }

    const summary = { total: expiredUsers.length, successful, failed, results };
    
    logger.info('Bulk token refresh completed', summary);
    return summary;
  } catch (error: any) {
    logger.error('Bulk token refresh failed:', error);
    throw new Error(`Bulk token refresh failed: ${error.message}`);
  }
};

/**
 * Check if token needs refresh (expires in less than 7 days)
 */
export const checkTokenRefreshNeeded = async (
  platform: 'facebook' | 'instagram',
  userId: string
): Promise<{
  needsRefresh: boolean;
  daysUntilExpiry: number;
  expiresAt?: Date;
}> => {
  try {
    const user = await findSocialUser(platform, userId);
    if (!user || !user.expiresAt) {
      return { needsRefresh: true, daysUntilExpiry: 0 };
    }

    const now = new Date();
    const timeUntilExpiry = user.expiresAt.getTime() - now.getTime();
    const daysUntilExpiry = Math.ceil(timeUntilExpiry / (1000 * 60 * 60 * 24));

    // Refresh if token expires in less than 7 days
    const needsRefresh = daysUntilExpiry <= 7;

    return {
      needsRefresh,
      daysUntilExpiry: Math.max(0, daysUntilExpiry),
      expiresAt: user.expiresAt,
    };
  } catch (error: any) {
    logger.error(`Failed to check token refresh status for ${platform} user ${userId}:`, error);
    return { needsRefresh: true, daysUntilExpiry: 0 };
  }
};

/**
 * Get token refresh statistics
 */
export const getTokenRefreshStats = async (): Promise<{
  totalUsers: number;
  activeTokens: number;
  expiredTokens: number;
  tokensNeedingRefresh: number;
  platformBreakdown: {
    facebook: { total: number; active: number; expired: number };
    instagram: { total: number; active: number; expired: number };
  };
}> => {
  try {
    const stats = await getSocialUserStats();
    const expiredUsers = await findExpiredTokens();

    // Calculate tokens needing refresh (expire in next 7 days)
    const now = new Date();
    const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    const tokensNeedingRefresh = expiredUsers.filter(user => 
      user.expiresAt && user.expiresAt <= sevenDaysFromNow
    ).length;

    // Get platform breakdown
    const facebookUsers = await findSocialUser('facebook', '');
    const instagramUsers = await findSocialUser('instagram', '');

    const platformBreakdown = {
      facebook: {
        total: stats.facebook,
        active: stats.facebook - expiredUsers.filter(u => u.platform === 'facebook').length,
        expired: expiredUsers.filter(u => u.platform === 'facebook').length,
      },
      instagram: {
        total: stats.instagram,
        active: stats.instagram - expiredUsers.filter(u => u.platform === 'instagram').length,
        expired: expiredUsers.filter(u => u.platform === 'instagram').length,
      },
    };

    return {
      totalUsers: stats.total,
      activeTokens: stats.active,
      expiredTokens: stats.expired,
      tokensNeedingRefresh,
      platformBreakdown,
    };
  } catch (error: any) {
    logger.error('Failed to get token refresh statistics:', error);
    throw new Error(`Failed to get token refresh statistics: ${error.message}`);
  }
};

/**
 * Schedule automatic token refresh (for cron jobs)
 */
export const scheduleTokenRefresh = async (): Promise<void> => {
  try {
    logger.info('Starting scheduled token refresh');
    
    const result = await refreshAllExpiredTokens();
    
    logger.info('Scheduled token refresh completed', {
      total: result.total,
      successful: result.successful,
      failed: result.failed,
    });

    // Log failed refreshes for manual review
    if (result.failed > 0) {
      const failedResults = result.results.filter(r => !r.success);
      logger.warn('Failed token refreshes:', failedResults);
    }
  } catch (error: any) {
    logger.error('Scheduled token refresh failed:', error);
    throw error;
  }
};

