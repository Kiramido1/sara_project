import { Request, Response } from 'express';
import { asyncHandler } from '../../middlewares/asyncHandler';
import { 
  registerUser, 
  authenticateUser, 
  logoutUser, 
  getUserProfile, 
  updateUserProfile, 
  changePassword, 
  deactivateUser 
} from './service';
import { 
  RegisterDto, 
  LoginDto, 
  UpdateProfileDto, 
  ChangePasswordDto 
} from './dto';
import { signToken, clearAuthCookie, setAuthCookie } from './service';
import { createLogger } from '../../utils/logger';
import { AuthenticationError, ConflictError, ValidationError } from '../../middlewares/error';
import axios from 'axios';
import { 
  getComprehensiveFacebookData, 
  getComprehensiveInstagramData 
} from './socialMediaService';
import { 
  upsertSocialUser, 
  findSocialUser, 
  getSocialUserAccessToken, 
  updateSocialUser 
} from './socialUserService';
import {
  refreshUserToken,
  refreshAllExpiredTokens,
  checkTokenRefreshNeeded,
  getTokenRefreshStats,
  scheduleTokenRefresh
} from './tokenRefreshService';

const logger = createLogger('auth-controller');

// Register endpoint
export const register = asyncHandler(async (req: Request, res: Response) => {
  try {
    // Validate request body
    const validatedData = RegisterDto.parse(req.body);
    
    // Register user
    const user = await registerUser({
      firstName: validatedData.firstName,
      lastName: validatedData.lastName,
      email: validatedData.email,
      phone: validatedData.phone,
      password: validatedData.password,
    });
    
    // Generate JWT token
    const token = signToken({ 
      id: user._id.toString(), 
      role: user.role,
      version: 1
    });
    
    // Set HTTP-only cookie
    setAuthCookie(res, token);
    
    // Return user data (without password)
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        createdAt: user.createdAt,
      }
    });
    
    logger.info(`User registered: ${user.email}`);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      throw new ValidationError('Validation failed', error.errors);
    }
    
    if (error.message.includes('already registered')) {
      throw new ConflictError(error.message);
    }
    
    logger.error('Registration failed:', error);
    throw error;
  }
});

// Login endpoint
export const login = asyncHandler(async (req: Request, res: Response) => {
  try {
    // Validate request body
    const validatedData = LoginDto.parse(req.body);
    
    // Login user
    const user = await authenticateUser(validatedData.email, validatedData.password);
    
    // Generate JWT token
    const token = signToken({ 
      id: user._id.toString(), 
      role: user.role,
      version: 1
    });
    
    // Set HTTP-only cookie
    setAuthCookie(res, token);
    
    // Return user data (without password)
    res.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        lastLoginAt: user.lastLoginAt,
      }
    });
    
    logger.info(`User logged in: ${user.email}`);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      throw new ValidationError('Validation failed', error.errors);
    }
    
    if (error.message.includes('Invalid email or password') || 
        error.message.includes('Account is temporarily locked') ||
        error.message.includes('Too many login attempts')) {
      throw new AuthenticationError(error.message);
    }
    
    logger.error('Login failed:', error);
    throw error;
  }
});

// Logout endpoint
export const logout = asyncHandler(async (req: Request, res: Response) => {
  try {
    // Clear authentication cookie
    clearAuthCookie(res);
    
    res.json({ 
      success: true, 
      message: 'Logged out successfully' 
    });
    
    if (req.user) {
      logger.info(`User logged out: ${req.user.id}`);
    }
  } catch (error) {
    logger.error('Logout failed:', error);
    throw error;
  }
});

// Get current user profile
export const getProfile = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError();
    }
    
    const user = await getUserProfile(req.user.id);
    
    if (!user) {
      throw new AuthenticationError('User not found');
    }
    
    res.json({
      success: true,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        lastLoginAt: user.lastLoginAt,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      }
    });
  } catch (error) {
    logger.error('Get profile failed:', error);
    throw error;
  }
});

// Update user profile
export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError();
    }
    
    // Validate request body
    const validatedData = UpdateProfileDto.parse(req.body);
    
    // Update user profile
    const user = await updateUserProfile(req.user.id, validatedData);
    
    if (!user) {
      throw new AuthenticationError('User not found');
    }
    
    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        updatedAt: user.updatedAt,
      }
    });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      throw new ValidationError('Validation failed', error.errors);
    }
    
    logger.error('Update profile failed:', error);
    throw error;
  }
});

// Change password
export const changeUserPassword = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError();
    }
    
    // Validate request body
    const validatedData = ChangePasswordDto.parse(req.body);
    
    // Change password
    const success = await changePassword(
      req.user.id,
      validatedData.currentPassword,
      validatedData.newPassword
    );
    
    if (!success) {
      throw new AuthenticationError('Failed to change password');
    }
    
    res.json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      throw new ValidationError('Validation failed', error.errors);
    }
    
    if (error.message.includes('Current password is incorrect')) {
      throw new AuthenticationError(error.message);
    }
    
    logger.error('Change password failed:', error);
    throw error;
  }
});

// Deactivate account
export const deactivateAccount = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError();
    }
    
    // Deactivate user account
    const success = await deactivateUser(req.user.id);
    
    if (!success) {
      throw new AuthenticationError('Failed to deactivate account');
    }
    
    // Clear authentication cookie
    clearAuthCookie(res);
    
    res.json({
      success: true,
      message: 'Account deactivated successfully'
    });
  } catch (error) {
    logger.error('Deactivate account failed:', error);
    throw error;
  }
});

// Refresh token (if needed)
export const refreshToken = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError();
    }
    
    // Generate new JWT token
    const token = signToken({ 
      id: req.user.id, 
      role: req.user.role,
      version: 1
    });
    
    // Set new HTTP-only cookie
    setAuthCookie(res, token);
    
    res.json({
      success: true,
      message: 'Token refreshed successfully'
    });
  } catch (error) {
    logger.error('Refresh token failed:', error);
    throw error;
  }
});

// Facebook Login OAuth
export const facebookLogin = asyncHandler(async (req: Request, res: Response) => {
  try {
    const { accessToken, userID } = req.body;

    if (!accessToken || !userID) {
      throw new ValidationError('Access token and user ID are required');
    }

    // Get comprehensive Facebook data using the service
    const facebookData = await getComprehensiveFacebookData(accessToken);

    // Save or update user data in database
    const socialUser = await upsertSocialUser({
      platform: 'facebook',
      userId: userID,
      name: facebookData.user.name,
      email: facebookData.user.email,
      picture: facebookData.user.picture?.data?.url,
      accessToken: accessToken,
      pages: facebookData.pages.data,
      expiresAt: new Date(Date.now() + 60 * 60 * 1000 * 24 * 60), // 60 days from now
    });

    logger.info(`Facebook user data saved to database: ${socialUser._id}`);

    res.json({
      success: true,
      message: 'Facebook login successful',
      user: {
        id: socialUser._id,
        platform: socialUser.platform,
        userId: socialUser.userId,
        name: socialUser.name,
        email: socialUser.email,
        picture: socialUser.picture,
        pagesCount: socialUser.pages?.length || 0,
      },
      token: accessToken,
    });
  } catch (error: any) {
    logger.error('Facebook login failed:', error);
    throw new ValidationError(`Failed to authenticate with Facebook: ${error.message}`);
  }
});

// Instagram OAuth Callback
export const instagramCallback = asyncHandler(async (req: Request, res: Response) => {
  try {
    const { code } = req.query;

    if (!code) {
      throw new ValidationError('Authorization code is required');
    }

    // Exchange authorization code for access token
    const tokenResponse = await axios.post(
      "https://api.instagram.com/oauth/access_token",
      new URLSearchParams({
        client_id: process.env.INSTAGRAM_CLIENT_ID!,
        client_secret: process.env.INSTAGRAM_CLIENT_SECRET!,
        grant_type: "authorization_code",
        redirect_uri: process.env.REDIRECT_URI!,
        code: code as string,
      })
    );

    const { access_token, user_id } = tokenResponse.data;

    // Get comprehensive Instagram data using the service
    const instagramData = await getComprehensiveInstagramData(access_token);

    // Save or update user data in database
    const socialUser = await upsertSocialUser({
      platform: 'instagram',
      userId: user_id,
      name: instagramData.user.username,
      accessToken: access_token,
      media: instagramData.media.data,
      expiresAt: new Date(Date.now() + 60 * 60 * 1000 * 24 * 60), // 60 days from now
    });

    logger.info(`Instagram user data saved to database: ${socialUser._id}`);

    res.json({ 
      success: true,
      message: 'Instagram login successful',
      user: {
        id: socialUser._id,
        platform: socialUser.platform,
        userId: socialUser.userId,
        name: socialUser.name,
        mediaCount: socialUser.media?.length || 0,
      },
      token: access_token 
    });
  } catch (error: any) {
    logger.error('Instagram callback failed:', error);
    throw new ValidationError(`Failed to authenticate with Instagram: ${error.message}`);
  }
});

// Get Facebook user data (protected route)
export const getFacebookUserData = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError();
    }

    // Get access token from database
    const accessToken = await getSocialUserAccessToken('facebook', req.user.id);

    if (!accessToken) {
      throw new ValidationError('Facebook access token not found. Please login with Facebook first.');
    }

    const userData = await getComprehensiveFacebookData(accessToken);

    res.json({
      success: true,
      data: userData.user,
    });
  } catch (error: any) {
    logger.error('Failed to get Facebook user data:', error);
    throw new ValidationError(`Failed to get Facebook user data: ${error.message}`);
  }
});

// Get Facebook pages data (protected route)
export const getFacebookPagesData = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError();
    }

    // Get access token from database
    const accessToken = await getSocialUserAccessToken('facebook', req.user.id);

    if (!accessToken) {
      throw new ValidationError('Facebook access token not found. Please login with Facebook first.');
    }

    const pagesData = await getComprehensiveFacebookData(accessToken);

    res.json({
      success: true,
      data: pagesData.pages,
    });
  } catch (error: any) {
    logger.error('Failed to get Facebook pages data:', error);
    throw new ValidationError(`Failed to get Facebook pages data: ${error.message}`);
  }
});

// Get Instagram user data (protected route)
export const getInstagramUserData = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError();
    }

    // Get access token from database
    const accessToken = await getSocialUserAccessToken('instagram', req.user.id);

    if (!accessToken) {
      throw new ValidationError('Instagram access token not found. Please login with Instagram first.');
    }

    const userData = await getComprehensiveInstagramData(accessToken);

    res.json({
      success: true,
      data: userData.user,
    });
  } catch (error: any) {
    logger.error('Failed to get Instagram user data:', error);
    throw new ValidationError(`Failed to get Instagram user data: ${error.message}`);
  }
});

// Get Instagram media data (protected route)
export const getInstagramMediaData = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError();
    }

    // Get access token from database
    const accessToken = await getSocialUserAccessToken('instagram', req.user.id);

    if (!accessToken) {
      throw new ValidationError('Instagram access token not found. Please login with Instagram first.');
    }

    const { limit = 25 } = req.query;
    const mediaData = await getComprehensiveInstagramData(accessToken);

    res.json({
      success: true,
      data: mediaData.media,
      limit: parseInt(limit as string),
    });
  } catch (error: any) {
    logger.error('Failed to get Instagram media data:', error);
    throw new ValidationError(`Failed to get Instagram media data: ${error.message}`);
  }
});

// Token Refresh Endpoints

/**
 * Refresh token for a specific social user
 */
export const refreshSocialUserToken = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError();
    }

    const { platform, userId } = req.params;

    if (!platform || !userId) {
      throw new ValidationError('Platform and userId are required');
    }

    if (!['facebook', 'instagram'].includes(platform)) {
      throw new ValidationError('Platform must be either facebook or instagram');
    }

    logger.info(`User ${req.user.id} requesting token refresh for ${platform} user ${userId}`);

    const result = await refreshUserToken(platform as 'facebook' | 'instagram', userId);

    if (result.success) {
      res.json({
        success: true,
        message: 'Token refreshed successfully',
        data: {
          platform,
          userId,
          expiresAt: result.expiresAt,
        },
      });
    } else {
      res.status(400).json({
        success: false,
        error: result.error,
      });
    }
  } catch (error: any) {
    logger.error('Token refresh failed:', error);
    throw new ValidationError(`Token refresh failed: ${error.message}`);
  }
});

/**
 * Check if token needs refresh
 */
export const checkTokenRefreshStatus = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError();
    }

    const { platform, userId } = req.params;

    if (!platform || !userId) {
      throw new ValidationError('Platform and userId are required');
    }

    if (!['facebook', 'instagram'].includes(platform)) {
      throw new ValidationError('Platform must be either facebook or instagram');
    }

    const status = await checkTokenRefreshNeeded(platform as 'facebook' | 'instagram', userId);

    res.json({
      success: true,
      data: {
        platform,
        userId,
        needsRefresh: status.needsRefresh,
        daysUntilExpiry: status.daysUntilExpiry,
        expiresAt: status.expiresAt,
      },
    });
  } catch (error: any) {
    logger.error('Failed to check token refresh status:', error);
    throw new ValidationError(`Failed to check token refresh status: ${error.message}`);
  }
});

/**
 * Get token refresh statistics (Admin only)
 */
export const getTokenRefreshStatistics = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError();
    }

    // Check if user is admin (you can implement your own admin check)
    if (req.user.role !== 'admin') {
      throw new AuthenticationError('Admin access required');
    }

    const stats = await getTokenRefreshStats();

    res.json({
      success: true,
      data: stats,
    });
  } catch (error: any) {
    logger.error('Failed to get token refresh statistics:', error);
    throw new ValidationError(`Failed to get token refresh statistics: ${error.message}`);
  }
});

/**
 * Manually trigger bulk token refresh (Admin only)
 */
export const triggerBulkTokenRefresh = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError();
    }

    // Check if user is admin
    if (req.user.role !== 'admin') {
      throw new AuthenticationError('Admin access required');
    }

    logger.info(`Admin ${req.user.id} triggered bulk token refresh`);

    const result = await refreshAllExpiredTokens();

    res.json({
      success: true,
      message: 'Bulk token refresh completed',
      data: result,
    });
  } catch (error: any) {
    logger.error('Bulk token refresh failed:', error);
    throw new ValidationError(`Bulk token refresh failed: ${error.message}`);
  }
});

/**
 * Schedule automatic token refresh (Admin only)
 */
export const scheduleAutomaticTokenRefresh = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError();
    }

    // Check if user is admin
    if (req.user.role !== 'admin') {
      throw new AuthenticationError('Admin access required');
    }

    logger.info(`Admin ${req.user.id} scheduled automatic token refresh`);

    await scheduleTokenRefresh();

    res.json({
      success: true,
      message: 'Automatic token refresh scheduled successfully',
    });
  } catch (error: any) {
    logger.error('Failed to schedule automatic token refresh:', error);
    throw new ValidationError(`Failed to schedule automatic token refresh: ${error.message}`);
  }
});

/**
 * Enhanced Logout with social media disconnection
 */
export const enhancedLogout = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError('User not authenticated');
    }

    logger.info(`User ${req.user.id} logging out`);

    // Clear JWT token from cookies
    clearAuthCookie(res);

    // Optionally: Mark user as logged out in database
    // await updateUserProfile(req.user.id, { lastLogoutAt: new Date() });

    // Optionally: Invalidate JWT token (if using token blacklisting)
    // await invalidateToken(req.user.id);

    res.json({
      success: true,
      message: 'Logged out successfully',
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    logger.error('Logout failed:', error);
    throw new ValidationError(`Logout failed: ${error.message}`);
  }
});

/**
 * Disconnect specific social media account
 */
export const disconnectSocialAccount = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError('User not authenticated');
    }

    const { platform } = req.params;

    if (!['facebook', 'instagram'].includes(platform)) {
      throw new ValidationError('Platform must be either facebook or instagram');
    }

    logger.info(`User ${req.user.id} disconnecting ${platform} account`);

    // Deactivate social account in database
    await updateSocialUser(platform as 'facebook' | 'instagram', req.user.id, {
      isActive: false,
      disconnectedAt: new Date(),
    });

    res.json({
      success: true,
      message: `${platform} account disconnected successfully`,
      platform,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    logger.error(`Failed to disconnect ${req.params.platform} account:`, error);
    throw new ValidationError(`Failed to disconnect account: ${error.message}`);
  }
});

/**
 * Get comprehensive user profile with social media info
 */
export const getComprehensiveProfile = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError('User not authenticated');
    }

    logger.info(`Getting comprehensive profile for user ${req.user.id}`);

    // Get basic user profile
    const userProfile = await getUserProfile(req, res);
    
    // Get social media accounts info
    const socialAccounts = await Promise.all([
      findSocialUser('facebook', req.user.id),
      findSocialUser('instagram', req.user.id),
    ]);

    const [facebookAccount, instagramAccount] = socialAccounts;

    // Build comprehensive profile
    const comprehensiveProfile = {
      user: userProfile,
      socialAccounts: {
        facebook: facebookAccount ? {
          isConnected: facebookAccount.isActive,
          userId: facebookAccount.userId,
          name: facebookAccount.name,
          email: facebookAccount.email,
          picture: facebookAccount.picture,
          pagesCount: facebookAccount.pages?.length || 0,
          lastSyncAt: facebookAccount.lastSyncAt,
          expiresAt: facebookAccount.expiresAt,
        } : null,
        instagram: instagramAccount ? {
          isConnected: instagramAccount.isActive,
          userId: instagramAccount.userId,
          name: instagramAccount.name,
          mediaCount: instagramAccount.media?.length || 0,
          lastSyncAt: instagramAccount.lastSyncAt,
          expiresAt: instagramAccount.expiresAt,
        } : null,
      },
      summary: {
        totalSocialAccounts: [facebookAccount, instagramAccount].filter(Boolean).length,
        activeConnections: [facebookAccount, instagramAccount].filter(acc => acc?.isActive).length,
        lastActivity: Math.max(
          facebookAccount?.lastSyncAt?.getTime() || 0,
          instagramAccount?.lastSyncAt?.getTime() || 0,
          userProfile.lastLoginAt?.getTime() || 0
        ),
      },
    };

    res.json({
      success: true,
      data: comprehensiveProfile,
    });
  } catch (error: any) {
    logger.error('Failed to get comprehensive profile:', error);
    throw new ValidationError(`Failed to get comprehensive profile: ${error.message}`);
  }
});

/**
 * Get Facebook user data with pages and business info
 */
export const getFacebookComprehensiveData = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError('User not authenticated');
    }

    logger.info(`Getting comprehensive Facebook data for user ${req.user.id}`);

    // Get access token from database
    const accessToken = await getSocialUserAccessToken('facebook', req.user.id);
    if (!accessToken) {
      throw new ValidationError('Facebook account not connected');
    }

    // Get user data
    const userData = await getComprehensiveFacebookData(accessToken);

    // Get pages data
    const pagesData = await getComprehensiveFacebookData(accessToken, 'pages');

    // Get business accounts (if available)
    let businessAccounts = null;
    try {
      const businessResponse = await axios.get('https://graph.facebook.com/me/businesses', {
        params: {
          access_token: accessToken,
          fields: 'id,name,verification_status,created_time',
        },
      });
      businessAccounts = businessResponse.data;
    } catch (error) {
      logger.warn('Failed to fetch business accounts:', error);
      // Business accounts might not be available for all users
    }

    // Get ad accounts (if available)
    let adAccounts = null;
    try {
      const adResponse = await axios.get('https://graph.facebook.com/me/adaccounts', {
        params: {
          access_token: accessToken,
          fields: 'id,name,account_status,currency,timezone_name',
        },
      });
      adAccounts = adResponse.data;
    } catch (error) {
      logger.warn('Failed to fetch ad accounts:', error);
      // Ad accounts might not be available for all users
    }

    const comprehensiveData = {
      user: userData.user,
      pages: pagesData.pages,
      businessAccounts,
      adAccounts,
      insights: {
        totalPages: pagesData.pages?.length || 0,
        totalBusinessAccounts: businessAccounts?.data?.length || 0,
        totalAdAccounts: adAccounts?.data?.length || 0,
        lastSyncAt: new Date().toISOString(),
      },
    };

    res.json({
      success: true,
      data: comprehensiveData,
    });
  } catch (error: any) {
    logger.error('Failed to get Facebook comprehensive data:', error);
    throw new ValidationError(`Failed to get Facebook data: ${error.message}`);
  }
});

/**
 * Get Instagram comprehensive data with business insights
 */
export const getInstagramComprehensiveData = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError('User not authenticated');
    }

    logger.info(`Getting comprehensive Instagram data for user ${req.user.id}`);

    // Get access token from database
    const accessToken = await getSocialUserAccessToken('instagram', req.user.id);
    if (!accessToken) {
      throw new ValidationError('Instagram account not connected');
    }

    // Get basic Instagram data
    const instagramData = await getComprehensiveInstagramData(accessToken);

    // Get business account info (if available)
    let businessAccountInfo = null;
    try {
      const businessResponse = await axios.get(`https://graph.facebook.com/${instagramData.user.id}`, {
        params: {
          access_token: accessToken,
          fields: 'id,username,account_type,media_count,followers_count,follows_count,biography,website',
        },
      });
      businessAccountInfo = businessResponse.data;
    } catch (error) {
      logger.warn('Failed to fetch Instagram business account info:', error);
    }

    // Get media insights (if business account)
    let mediaInsights = null;
    if (businessAccountInfo?.account_type === 'BUSINESS') {
      try {
        const insightsResponse = await axios.get(`https://graph.facebook.com/${instagramData.user.id}/media`, {
          params: {
            access_token: accessToken,
            fields: 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,like_count,comments_count',
            limit: 25,
          },
        });
        mediaInsights = insightsResponse.data;
      } catch (error) {
        logger.warn('Failed to fetch Instagram media insights:', error);
      }
    }

    const comprehensiveData = {
      user: instagramData.user,
      media: instagramData.media,
      businessAccount: businessAccountInfo,
      mediaInsights,
      insights: {
        accountType: businessAccountInfo?.account_type || 'PERSONAL',
        isBusinessAccount: businessAccountInfo?.account_type === 'BUSINESS',
        totalMedia: businessAccountInfo?.media_count || 0,
        followers: businessAccountInfo?.followers_count || 0,
        following: businessAccountInfo?.follows_count || 0,
        lastSyncAt: new Date().toISOString(),
      },
    };

    res.json({
      success: true,
      data: comprehensiveData,
    });
  } catch (error: any) {
    logger.error('Failed to get Instagram comprehensive data:', error);
    throw new ValidationError(`Failed to get Instagram data: ${error.message}`);
  }
});

/**
 * Get customer insights and analytics
 */
export const getCustomerInsights = asyncHandler(async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new AuthenticationError('User not authenticated');
    }

    const { platform, timeRange = '30d' } = req.query;
    
    if (!platform || !['facebook', 'instagram', 'all'].includes(platform as string)) {
      throw new ValidationError('Platform must be facebook, instagram, or all');
    }

    logger.info(`Getting customer insights for user ${req.user.id}, platform: ${platform}`);

    const insights = {
      facebook: null,
      instagram: null,
      summary: {
        totalEngagement: 0,
        totalReach: 0,
        totalImpressions: 0,
        averageEngagementRate: 0,
      },
    };

    // Get Facebook insights
    if (platform === 'facebook' || platform === 'all') {
      try {
        const facebookToken = await getSocialUserAccessToken('facebook', req.user.id);
        if (facebookToken) {
          const facebookInsights = await getFacebookInsights(facebookToken, timeRange as string);
          insights.facebook = facebookInsights;
          
          // Update summary
          insights.summary.totalEngagement += facebookInsights.totalEngagement || 0;
          insights.summary.totalReach += facebookInsights.totalReach || 0;
          insights.summary.totalImpressions += facebookInsights.totalImpressions || 0;
        }
      } catch (error) {
        logger.warn('Failed to get Facebook insights:', error);
      }
    }

    // Get Instagram insights
    if (platform === 'instagram' || platform === 'all') {
      try {
        const instagramToken = await getSocialUserAccessToken('instagram', req.user.id);
        if (instagramToken) {
          const instagramInsights = await getInstagramInsights(instagramToken, timeRange as string);
          insights.instagram = instagramInsights;
          
          // Update summary
          insights.summary.totalEngagement += instagramInsights.totalEngagement || 0;
          insights.summary.totalReach += instagramInsights.totalReach || 0;
          insights.summary.totalImpressions += instagramInsights.totalImpressions || 0;
        }
      } catch (error) {
        logger.warn('Failed to get Instagram insights:', error);
      }
    }

    // Calculate average engagement rate
    if (insights.summary.totalReach > 0) {
      insights.summary.averageEngagementRate = (insights.summary.totalEngagement / insights.summary.totalReach) * 100;
    }

    res.json({
      success: true,
      data: insights,
      timeRange,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    logger.error('Failed to get customer insights:', error);
    throw new ValidationError(`Failed to get customer insights: ${error.message}`);
  }
});

// Helper function to get Facebook insights
async function getFacebookInsights(accessToken: string, timeRange: string) {
  try {
    // Get pages first
    const pagesResponse = await axios.get('https://graph.facebook.com/me/accounts', {
      params: { access_token: accessToken },
    });

    const pages = pagesResponse.data.data;
    let totalEngagement = 0;
    let totalReach = 0;
    let totalImpressions = 0;

    // Get insights for each page
    for (const page of pages) {
      try {
        const insightsResponse = await axios.get(`https://graph.facebook.com/${page.id}/insights`, {
          params: {
            access_token: page.access_token,
            metric: 'page_engaged_users,page_reach,page_impressions',
            period: 'day',
            since: getDateFromTimeRange(timeRange),
            until: 'today',
          },
        });

        const pageInsights = insightsResponse.data.data;
        
        // Aggregate metrics
        pageInsights.forEach((insight: any) => {
          if (insight.name === 'page_engaged_users') {
            totalEngagement += insight.values.reduce((sum: number, val: any) => sum + val.value, 0);
          } else if (insight.name === 'page_reach') {
            totalReach += insight.values.reduce((sum: number, val: any) => sum + val.value, 0);
          } else if (insight.name === 'page_impressions') {
            totalImpressions += insight.values.reduce((sum: number, val: any) => sum + val.value, 0);
          }
        });
      } catch (error) {
        logger.warn(`Failed to get insights for page ${page.id}:`, error);
      }
    }

    return {
      totalEngagement,
      totalReach,
      totalImpressions,
      pagesCount: pages.length,
    };
  } catch (error) {
    logger.error('Failed to get Facebook insights:', error);
    throw error;
  }
}

// Helper function to get Instagram insights
async function getInstagramInsights(accessToken: string, timeRange: string) {
  try {
    // Get user info first
    const userResponse = await axios.get('https://graph.instagram.com/me', {
      params: {
        access_token: accessToken,
        fields: 'id,username,account_type',
      },
    });

    const user = userResponse.data;
    
    // Only business accounts can get insights
    if (user.account_type !== 'BUSINESS') {
      return {
        totalEngagement: 0,
        totalReach: 0,
        totalImpressions: 0,
        accountType: user.account_type,
        message: 'Insights only available for business accounts',
      };
    }

    // Get media insights
    const mediaResponse = await axios.get('https://graph.instagram.com/me/media', {
      params: {
        access_token: accessToken,
        fields: 'id,like_count,comments_count',
        limit: 25,
      },
    });

    const media = mediaResponse.data.data;
    const totalEngagement = media.reduce((sum: number, item: any) => 
      sum + (item.like_count || 0) + (item.comments_count || 0), 0
    );

    return {
      totalEngagement,
      totalReach: 0, // Instagram doesn't provide reach for basic display API
      totalImpressions: 0, // Instagram doesn't provide impressions for basic display API
      accountType: user.account_type,
      mediaCount: media.length,
    };
  } catch (error) {
    logger.error('Failed to get Instagram insights:', error);
    throw error;
  }
}

// Helper function to get date from time range
function getDateFromTimeRange(timeRange: string): string {
  const now = new Date();
  let days = 30; // default to 30 days

  switch (timeRange) {
    case '7d':
      days = 7;
      break;
    case '30d':
      days = 30;
      break;
    case '90d':
      days = 90;
      break;
    case '1y':
      days = 365;
      break;
  }

  const pastDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
  return pastDate.toISOString().split('T')[0];
}
