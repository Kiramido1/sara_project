import { createLogger } from '../../utils/logger';

const logger = createLogger('social-user-service');

// Types
interface CreateSocialUserData {
  platform: 'facebook' | 'instagram';
  userId: string;
  name: string;
  email?: string;
  picture?: string;
  accessToken: string;
  refreshToken?: string;
  expiresAt?: Date;
  pages?: any[];
  media?: any[];
}

interface UpdateSocialUserData {
  name?: string;
  email?: string;
  picture?: string;
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: Date;
  pages?: any[];
  media?: any[];
  isActive?: boolean;
  lastSyncAt?: Date;
}

interface ISocialUser {
  _id: string;
  platform: 'facebook' | 'instagram';
  userId: string;
  name: string;
  email?: string;
  picture?: string;
  accessToken: string;
  refreshToken?: string;
  expiresAt?: Date;
  pages?: any[];
  media?: any[];
  isActive: boolean;
  lastSyncAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Mock database for now - replace with actual database implementation
const socialUsers: ISocialUser[] = [];

/**
 * Create or update a social user
 */
export const upsertSocialUser = async (data: CreateSocialUserData): Promise<ISocialUser> => {
  try {
    const existingUserIndex = socialUsers.findIndex(
      user => user.platform === data.platform && user.userId === data.userId
    );

    const userData: ISocialUser = {
      _id: existingUserIndex >= 0 ? socialUsers[existingUserIndex]._id : Date.now().toString(),
      platform: data.platform,
      userId: data.userId,
      name: data.name,
      email: data.email,
      picture: data.picture,
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
      expiresAt: data.expiresAt,
      pages: data.pages || [],
      media: data.media || [],
      isActive: true,
      lastSyncAt: new Date(),
      createdAt: existingUserIndex >= 0 ? socialUsers[existingUserIndex].createdAt : new Date(),
      updatedAt: new Date(),
    };

    if (existingUserIndex >= 0) {
      socialUsers[existingUserIndex] = userData;
    } else {
      socialUsers.push(userData);
    }

    logger.info(`Social user ${data.platform}:${data.userId} ${existingUserIndex >= 0 ? 'updated' : 'created'}`);
    return userData;
  } catch (error: any) {
    logger.error('Failed to upsert social user:', error);
    throw new Error(`Failed to save social user: ${error.message}`);
  }
};

/**
 * Find a social user by platform and userId
 */
export const findSocialUser = async (platform: string, userId: string): Promise<ISocialUser | null> => {
  try {
    const user = socialUsers.find(
      user => user.platform === platform && user.userId === userId
    );
    return user || null;
  } catch (error: any) {
    logger.error('Failed to find social user:', error);
    return null;
  }
};

/**
 * Get access token for a social user
 */
export const getSocialUserAccessToken = async (platform: string, userId: string): Promise<string | null> => {
  try {
    const user = await findSocialUser(platform, userId);
    return user?.accessToken || null;
  } catch (error: any) {
    logger.error('Failed to get social user access token:', error);
    return null;
  }
};

/**
 * Update a social user
 */
export const updateSocialUser = async (platform: string, userId: string, data: UpdateSocialUserData): Promise<ISocialUser | null> => {
  try {
    const userIndex = socialUsers.findIndex(
      user => user.platform === platform && user.userId === userId
    );

    if (userIndex === -1) {
      return null;
    }

    socialUsers[userIndex] = {
      ...socialUsers[userIndex],
      ...data,
      updatedAt: new Date(),
    };

    logger.info(`Social user ${platform}:${userId} updated`);
    return socialUsers[userIndex];
  } catch (error: any) {
    logger.error('Failed to update social user:', error);
    return null;
  }
};

/**
 * Deactivate a social user
 */
export const deactivateSocialUser = async (platform: string, userId: string): Promise<boolean> => {
  try {
    const userIndex = socialUsers.findIndex(
      user => user.platform === platform && user.userId === userId
    );

    if (userIndex === -1) {
      return false;
    }

    socialUsers[userIndex].isActive = false;
    socialUsers[userIndex].updatedAt = new Date();

    logger.info(`Social user ${platform}:${userId} deactivated`);
    return true;
  } catch (error: any) {
    logger.error('Failed to deactivate social user:', error);
    return false;
  }
};

/**
 * Find social user by internal user ID and platform
 */
export const findSocialUserByUserId = async (internalUserId: string, platform: string): Promise<ISocialUser | null> => {
  try {
    // This is a mock implementation - in real app, you'd have a relationship between internal users and social users
    const user = socialUsers.find(
      user => user.platform === platform && user.userId === internalUserId
    );
    return user || null;
  } catch (error: any) {
    logger.error('Failed to find social user by internal user ID:', error);
    return null;
  }
};

/**
 * Get all social users for a platform
 */
export const getSocialUsersByPlatform = async (platform: string): Promise<ISocialUser[]> => {
  try {
    return socialUsers.filter(user => user.platform === platform && user.isActive);
  } catch (error: any) {
    logger.error('Failed to get social users by platform:', error);
    return [];
  }
};

/**
 * Get all active social users
 */
export const getAllActiveSocialUsers = async (): Promise<ISocialUser[]> => {
  try {
    return socialUsers.filter(user => user.isActive);
  } catch (error: any) {
    logger.error('Failed to get all active social users:', error);
    return [];
  }
};

/**
 * Get social user statistics
 */
export const getSocialUserStats = async () => {
  try {
    const stats = {
      facebook: {
        total: socialUsers.filter(u => u.platform === 'facebook').length,
        active: socialUsers.filter(u => u.platform === 'facebook' && u.isActive).length,
      },
      instagram: {
        total: socialUsers.filter(u => u.platform === 'instagram').length,
        active: socialUsers.filter(u => u.platform === 'instagram' && u.isActive).length,
      },
      total: socialUsers.length,
      active: socialUsers.filter(u => u.isActive).length,
    };

    return stats;
  } catch (error: any) {
    logger.error('Failed to get social user stats:', error);
    return {
      facebook: { total: 0, active: 0 },
      instagram: { total: 0, active: 0 },
      total: 0,
      active: 0,
    };
  }
};
