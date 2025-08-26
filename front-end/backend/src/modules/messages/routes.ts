import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { Message } from '../../models/Message';
import { MetaService } from '../../services/meta';
import { logger } from '../../utils/logger';
import { asyncHandler } from '../../middlewares/asyncHandler';

const router = Router();

// Validation schemas
const messagesQuerySchema = z.object({
  storeId: z.string().min(1, 'storeId is required'),
  page: z.string().transform(Number).default(() => 1),
  limit: z.string().transform(Number).default(() => 20),
  q: z.string().optional(),
  since: z.string().optional(),
  until: z.string().optional(),
  platform: z.enum(['facebook', 'instagram', 'other']).optional(),
  isAiReply: z.string().transform(val => val === 'true').optional()
});

const replySchema = z.object({
  text: z.string().min(1, 'Reply text is required').max(2000, 'Reply text too long')
});

// GET /api/messages - List messages with pagination and filtering
router.get('/api/messages', asyncHandler(async (req: Request, res: Response) => {
  const query = messagesQuerySchema.parse(req.query);
  
  // Build filter
  const filter: any = { storeId: query.storeId };
  
  if (query.platform) {
    filter.platform = query.platform;
  }
  
  if (query.isAiReply !== undefined) {
    filter.isAiReply = query.isAiReply;
  }
  
  if (query.q) {
    // Escape regex special characters and create case-insensitive search
    const escapedQuery = query.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.content = { $regex: escapedQuery, $options: 'i' };
  }
  
  if (query.since || query.until) {
    filter.createdAt = {};
    if (query.since) {
      filter.createdAt.$gte = new Date(query.since);
    }
    if (query.until) {
      filter.createdAt.$lte = new Date(query.until);
    }
  }

  // Calculate pagination
  const limit = Math.min(query.limit, 100); // Cap at 100
  const skip = (query.page - 1) * limit;
  
  // Execute queries
  const [items, total] = await Promise.all([
    Message.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-__v')
      .populate('storeId', 'name')
      .lean(),
    Message.countDocuments(filter)
  ]);

  const totalPages = Math.ceil(total / limit);
  
  res.json({
    items,
    pagination: {
      page: query.page,
      limit,
      total,
      totalPages,
      hasNext: query.page < totalPages,
      hasPrev: query.page > 1
    }
  });
}));

// POST /api/messages/:id/reply - Reply to a message
router.post('/api/messages/:id/reply', asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { text } = replySchema.parse(req.body);
  
  // Find the original message
  const originalMessage = await Message.findById(id);
  if (!originalMessage) {
    return res.status(404).json({ error: 'Message not found' });
  }
  
  // TODO: Implement proper store access control
  // For now, allow all in development
  if (process.env.NODE_ENV === 'production') {
    // TODO: Check if user has access to message.storeId
    console.warn('[AUTH] Store access control not implemented yet');
  }
  
  try {
    let response;
    
    // Send reply based on platform
    if (originalMessage.platform === 'facebook') {
      response = await MetaService.sendMessengerText(originalMessage.senderId, text);
      logger.info(`Messenger reply sent: ${response.message_id}`);
    } else if (originalMessage.platform === 'instagram') {
      // TODO: Implement Instagram reply
      logger.warn('Instagram reply not implemented yet');
      return res.status(501).json({ error: 'Instagram replies not supported yet' });
    } else {
      return res.status(400).json({ error: 'Unsupported platform for replies' });
    }
    
    // Save the reply message
    const replyMessage = new Message({
      storeId: originalMessage.storeId,
      platform: originalMessage.platform,
      pageId: originalMessage.pageId,
      senderId: originalMessage.senderId,
      content: text,
      isAiReply: true,
      metadata: {
        originalMessageId: originalMessage._id,
        replyTo: originalMessage._id,
        messageId: response?.message_id,
        sentAt: new Date().toISOString()
      }
    });
    
    await replyMessage.save();
    
    res.json({
      ok: true,
      messageId: replyMessage._id,
      metaMessageId: response?.message_id
    });
    
  } catch (error) {
    logger.error('Error sending reply:', error);
    res.status(500).json({
      error: 'Failed to send reply',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}));

// GET /api/messages/:id - Get single message
router.get('/api/messages/:id', asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  
  const message = await Message.findById(id)
    .populate('storeId', 'name')
    .select('-__v');
    
  if (!message) {
    return res.status(404).json({ error: 'Message not found' });
  }
  
  res.json(message);
}));

export default router;
