import { Router, Request, Response } from 'express';
import { MetaService } from '../../services/meta';
import { Message } from '../../models/Message';
import { logger } from '../../utils/logger';
import { asyncHandler } from '../../middlewares/asyncHandler';

const router = Router();

interface SendMessageRequest {
  platform: 'facebook' | 'instagram';
  recipientId: string;
  text: string;
  storeId?: string;
}

interface SendMessageResponse {
  ok: boolean;
  messageId?: string;
  error?: string;
}

/**
 * POST /api/meta/send
 * Send message to Facebook Messenger or Instagram
 */
router.post('/api/meta/send', asyncHandler(async (req: Request, res: Response) => {
  const { platform, recipientId, text, storeId }: SendMessageRequest = req.body;

  // Validate required fields
  if (!platform || !recipientId || !text) {
    return res.status(400).json({
      ok: false,
      error: 'Missing required fields: platform, recipientId, text'
    } as SendMessageResponse);
  }

  // Validate platform
  if (!['facebook', 'instagram'].includes(platform)) {
    return res.status(400).json({
      ok: false,
      error: 'Invalid platform. Must be "facebook" or "instagram"'
    } as SendMessageResponse);
  }

  // Validate text length (Meta has limits)
  if (text.length > 2000) {
    return res.status(400).json({
      ok: false,
      error: 'Message text too long. Maximum 2000 characters allowed.'
    } as SendMessageResponse);
  }

  try {
    logger.info(`Sending ${platform} message to ${recipientId}: ${text.substring(0, 50)}...`);

    let response;
    
    // Send message based on platform
    if (platform === 'facebook') {
      response = await MetaService.sendMessengerText(recipientId, text);
    } else if (platform === 'instagram') {
      response = await MetaService.sendInstagramText(recipientId, text);
    } else {
      throw new Error(`Unsupported platform: ${platform}`);
    }

    // Save the sent message to database
    const message = new Message({
      storeId: storeId || null,
      platform,
      senderId: recipientId, // In this case, recipientId is the sender from our perspective
      content: text,
      isAiReply: true,
      metadata: {
        messageId: response.message_id,
        recipientId: response.recipient_id,
        platform,
        sentAt: new Date().toISOString()
      }
    });

    await message.save();

    logger.info(`Message sent successfully and saved to database: ${message._id}`);

    res.json({
      ok: true,
      messageId: response.message_id
    } as SendMessageResponse);

  } catch (error) {
    logger.error(`Error sending ${platform} message:`, error);
    
    res.status(500).json({
      ok: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    } as SendMessageResponse);
  }
}));

/**
 * GET /api/meta/messages
 * Get messages for a specific platform and sender
 */
router.get('/api/meta/messages', asyncHandler(async (req: Request, res: Response) => {
  const { platform, senderId, limit = '50', offset = '0' } = req.query;

  // Validate required fields
  if (!platform || !senderId) {
    return res.status(400).json({
      ok: false,
      error: 'Missing required query parameters: platform, senderId'
    });
  }

  // Validate platform
  if (!['facebook', 'instagram'].includes(platform as string)) {
    return res.status(400).json({
      ok: false,
      error: 'Invalid platform. Must be "facebook" or "instagram"'
    });
  }

  try {
    const messages = await Message.find({
      platform,
      senderId: senderId as string
    })
    .sort({ timestamp: -1 })
    .limit(parseInt(limit as string))
    .skip(parseInt(offset as string))
    .select('-__v');

    res.json({
      ok: true,
      messages,
      count: messages.length
    });

  } catch (error) {
    logger.error('Error fetching messages:', error);
    
    res.status(500).json({
      ok: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    });
  }
}));

/**
 * GET /api/meta/messages/stats
 * Get message statistics
 */
router.get('/api/meta/messages/stats', asyncHandler(async (req: Request, res: Response) => {
  const { platform, storeId } = req.query;

  try {
    const matchStage: any = {};
    
    if (platform) {
      matchStage.platform = platform;
    }
    
    if (storeId) {
      matchStage.storeId = storeId;
    }

    const stats = await Message.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: {
            platform: '$platform',
            isAiReply: '$isAiReply'
          },
          count: { $sum: 1 },
          lastMessage: { $max: '$timestamp' }
        }
      },
      {
        $group: {
          _id: '$_id.platform',
          totalMessages: { $sum: '$count' },
          aiReplies: {
            $sum: {
              $cond: [{ $eq: ['$_id.isAiReply', true] }, '$count', 0]
            }
          },
          userMessages: {
            $sum: {
              $cond: [{ $eq: ['$_id.isAiReply', false] }, '$count', 0]
            }
          },
          lastActivity: { $max: '$lastMessage' }
        }
      }
    ]);

    res.json({
      ok: true,
      stats
    });

  } catch (error) {
    logger.error('Error fetching message stats:', error);
    
    res.status(500).json({
      ok: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    });
  }
}));

export default router;



