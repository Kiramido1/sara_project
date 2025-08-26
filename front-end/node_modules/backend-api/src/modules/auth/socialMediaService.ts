import axios from 'axios';
import { createLogger } from '../../utils/logger';

const logger = createLogger('social-media-service');

// Facebook Graph API base URL
const FACEBOOK_GRAPH_API = 'https://graph.facebook.com/v21.0';

// Instagram Graph API base URL
const INSTAGRAM_GRAPH_API = 'https://graph.instagram.com/v21.0';

// Types
interface FacebookUserData {
  id: string;
  name: string;
  email?: string;
  picture?: {
    data: {
      url: string;
    };
  };
}

interface FacebookPagesResponse {
  data: Array<{
    id: string;
    name: string;
    access_token: string;
    category: string;
    tasks: string[];
  }>;
}

interface InstagramUserData {
  id: string;
  username: string;
  account_type: string;
}

interface InstagramMediaResponse {
  data: Array<{
    id: string;
    caption?: string;
    media_url: string;
    media_type: string;
    timestamp: string;
    permalink: string;
  }>;
}

interface ComprehensiveFacebookData {
  user: FacebookUserData;
  pages: FacebookPagesResponse;
}

interface ComprehensiveInstagramData {
  user: InstagramUserData;
  media: InstagramMediaResponse;
}

/**
 * Get comprehensive Facebook user data including profile and pages
 */
export const getComprehensiveFacebookData = async (accessToken: string): Promise<ComprehensiveFacebookData> => {
  try {
    // Get user data
    const userResponse = await axios.get(`${FACEBOOK_GRAPH_API}/me`, {
      params: {
        fields: 'id,name,email,picture',
        access_token: accessToken,
      },
    });

    // Get pages data
    const pagesResponse = await axios.get(`${FACEBOOK_GRAPH_API}/me/accounts`, {
      params: {
        access_token: accessToken,
      },
    });

    return {
      user: userResponse.data,
      pages: pagesResponse.data,
    };
  } catch (error: any) {
    logger.error('Failed to get Facebook data:', error.response?.data || error.message);
    throw new Error(`Facebook API error: ${error.response?.data?.error?.message || error.message}`);
  }
};

/**
 * Get comprehensive Instagram user data including profile and media
 */
export const getComprehensiveInstagramData = async (accessToken: string): Promise<ComprehensiveInstagramData> => {
  try {
    // Get user data
    const userResponse = await axios.get(`${INSTAGRAM_GRAPH_API}/me`, {
      params: {
        fields: 'id,username,account_type',
        access_token: accessToken,
      },
    });

    // Get media data
    const mediaResponse = await axios.get(`${INSTAGRAM_GRAPH_API}/me/media`, {
      params: {
        fields: 'id,caption,media_url,media_type,timestamp,permalink',
        access_token: accessToken,
      },
    });

    return {
      user: userResponse.data,
      media: mediaResponse.data,
    };
  } catch (error: any) {
    logger.error('Failed to get Instagram data:', error.response?.data || error.message);
    throw new Error(`Instagram API error: ${error.response?.data?.error?.message || error.message}`);
  }
};

/**
 * Get Facebook user data only
 */
export const getFacebookUserData = async (accessToken: string): Promise<FacebookUserData> => {
  try {
    const response = await axios.get(`${FACEBOOK_GRAPH_API}/me`, {
      params: {
        fields: 'id,name,email,picture',
        access_token: accessToken,
      },
    });
    return response.data;
  } catch (error: any) {
    logger.error('Failed to get Facebook user data:', error.response?.data || error.message);
    throw new Error(`Facebook API error: ${error.response?.data?.error?.message || error.message}`);
  }
};

/**
 * Get Facebook pages data only
 */
export const getFacebookPagesData = async (accessToken: string): Promise<FacebookPagesResponse> => {
  try {
    const response = await axios.get(`${FACEBOOK_GRAPH_API}/me/accounts`, {
      params: {
        access_token: accessToken,
      },
    });
    return response.data;
  } catch (error: any) {
    logger.error('Failed to get Facebook pages data:', error.response?.data || error.message);
    throw new Error(`Facebook API error: ${error.response?.data?.error?.message || error.message}`);
  }
};

/**
 * Get Instagram user data only
 */
export const getInstagramUserData = async (accessToken: string): Promise<InstagramUserData> => {
  try {
    const response = await axios.get(`${INSTAGRAM_GRAPH_API}/me`, {
      params: {
        fields: 'id,username,account_type',
        access_token: accessToken,
      },
    });
    return response.data;
  } catch (error: any) {
    logger.error('Failed to get Instagram user data:', error.response?.data || error.message);
    throw new Error(`Instagram API error: ${error.response?.data?.error?.message || error.message}`);
  }
};

/**
 * Get Instagram media data only
 */
export const getInstagramMediaData = async (accessToken: string, limit: number = 25): Promise<InstagramMediaResponse> => {
  try {
    const response = await axios.get(`${INSTAGRAM_GRAPH_API}/me/media`, {
      params: {
        fields: 'id,caption,media_url,media_type,timestamp,permalink',
        access_token: accessToken,
        limit,
      },
    });
    return response.data;
  } catch (error: any) {
    logger.error('Failed to get Instagram media data:', error.response?.data || error.message);
    throw new Error(`Instagram API error: ${error.response?.data?.error?.message || error.message}`);
  }
};

/**
 * Validate Facebook access token
 */
export const validateFacebookToken = async (accessToken: string): Promise<boolean> => {
  try {
    const response = await axios.get(`${FACEBOOK_GRAPH_API}/me`, {
      params: {
        access_token: accessToken,
      },
    });
    return !!response.data.id;
  } catch (error) {
    return false;
  }
};

/**
 * Validate Instagram access token
 */
export const validateInstagramToken = async (accessToken: string): Promise<boolean> => {
  try {
    const response = await axios.get(`${INSTAGRAM_GRAPH_API}/me`, {
      params: {
        access_token: accessToken,
      },
    });
    return !!response.data.id;
  } catch (error) {
    return false;
  }
};
