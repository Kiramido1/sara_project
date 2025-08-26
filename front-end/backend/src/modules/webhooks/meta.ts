import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import { config } from '../../config/env';
import { Message } from '../../models/Message';
import { SocialAccount } from '../../models/SocialAccount';
import { logger } from '../../utils/logger';
import { asyncHandler } from '../../middlewares/asyncHandler';

const router = Router();

// 1) Put FB_VERIFY_TOKEN in backend/.env
// 2) Restart backend
// 3) Start ngrok: `ngrok http 5000`
// 4) In Meta → Webhooks: Callback URL = https://<ngrok>/webhook, Verify Token = FB_VERIFY_TOKEN
// 5) Click "Verify & Save"

// Webhook verification endpoint
router.get('/webhook', (req: Request, res: Response) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  // Optional debug log for development
  if (process.env.NODE_ENV !== 'production') {
    console.log('[META][VERIFY] mode=%s token=%s expected=%s challenge=%s',
      mode, 
      token, 
      config.FB_VERIFY_TOKEN ? '***set***' : '(empty)', 
      challenge
    );
  }

  logger.info('Webhook verification request:', {
    mode,
    token,
    challenge: challenge ? 'present' : 'missing',
    expectedToken: config.FB_VERIFY_TOKEN ? '***configured***' : 'NOT_SET'
  });

  // Check if mode and token are correct
  if (mode === 'subscribe' && token === config.FB_VERIFY_TOKEN) {
    logger.info('Webhook verification successful');
    return res.status(200).send(challenge); // raw text, not JSON
  } else {
    logger.warn('Webhook verification failed:', {
      mode,
      token,
      expectedToken: config.FB_VERIFY_TOKEN ? '***configured***' : 'NOT_SET'
    });
    return res.sendStatus(403);
  }
});

// Webhook message processing endpoint
router.post('/webhook', asyncHandler(async (req: Request, res: Response) => {
  const body = req.body;

  logger.info('Webhook received:', {
    object: body.object,
    entryCount: body.entry?.length || 0
  });

  // Always respond with 200 to acknowledge receipt
  res.status(200).send('OK');

  try {
    // Handle Facebook page messages
    if (body.object === 'page') {
      await processFacebookMessages(body.entry || []);
    }
    // Handle Instagram messages
    else if (body.object === 'instagram') {
      await processInstagramMessages(body.entry || []);
    }
    else {
      logger.info('Unknown webhook object type:', body.object);
    }
  } catch (error) {
    logger.error('Error processing webhook:', error);
  }
}));

/**
 * Process Facebook page messages
 */
async function processFacebookMessages(entries: any[]): Promise<void> {
  for (const entry of entries) {
    const pageId = entry.id;
    const time = entry.time;

    logger.info(`Processing Facebook page ${pageId} at time ${time}`);

    // Process messaging events
    if (entry.messaging) {
      for (const messaging of entry.messaging) {
        await processFacebookMessaging(messaging, pageId);
      }
    }

    // Process postback events
    if (entry.postback) {
      for (const postback of entry.postback) {
        await processFacebookPostback(postback, pageId);
      }
    }
  }
}

/**
 * Process individual Facebook messaging event
 */
async function processFacebookMessaging(messaging: any, pageId: string): Promise<void> {
  const senderId = messaging.sender?.id;
  const message = messaging.message;

  if (!senderId || !message) {
    logger.warn('Invalid messaging event:', messaging);
    return;
  }

  logger.info(`Processing Facebook message from ${senderId} on page ${pageId}`);

  // Handle text messages
  if (message.text) {
    await saveMessage({
      platform: 'facebook',
      pageId,
      senderId,
      content: message.text,
      isAiReply: false,
      metadata: {
        messageId: message.mid,
        timestamp: messaging.timestamp,
        messageType: 'text'
      }
    });
  }

  // Handle attachments (images, videos, etc.)
  if (message.attachments) {
    for (const attachment of message.attachments) {
      await saveMessage({
        platform: 'facebook',
        pageId,
        senderId,
        content: `[${attachment.type.toUpperCase()}] ${attachment.payload?.url || 'No URL'}`,
        isAiReply: false,
        metadata: {
          messageId: message.mid,
          timestamp: messaging.timestamp,
          messageType: attachment.type,
          attachmentUrl: attachment.payload?.url,
          attachmentTitle: attachment.title
        }
      });
    }
  }
}

/**
 * Process Facebook postback events
 */
async function processFacebookPostback(postback: any, pageId: string): Promise<void> {
  const senderId = postback.sender?.id;
  const payload = postback.payload;

  if (!senderId || !payload) {
    logger.warn('Invalid postback event:', postback);
    return;
  }

  logger.info(`Processing Facebook postback from ${senderId} on page ${pageId}: ${payload}`);

  await saveMessage({
    platform: 'facebook',
    pageId,
    senderId,
    content: `[POSTBACK] ${payload}`,
    isAiReply: false,
    metadata: {
      timestamp: postback.timestamp,
      messageType: 'postback',
      payload
    }
  });
}

/**
 * Process Instagram messages
 */
async function processInstagramMessages(entries: any[]): Promise<void> {
  for (const entry of entries) {
    const time = entry.time;

    logger.info(`Processing Instagram entry at time ${time}`);

    // Process messaging events
    if (entry.messaging) {
      for (const messaging of entry.messaging) {
        await processInstagramMessaging(messaging);
      }
    }

    // Process story mentions
    if (entry.story_mentions) {
      for (const storyMention of entry.story_mentions) {
        await processInstagramStoryMention(storyMention);
      }
    }
  }
}

/**
 * Process individual Instagram messaging event
 */
async function processInstagramMessaging(messaging: any): Promise<void> {
  const senderId = messaging.sender?.id;
  const message = messaging.message;

  if (!senderId || !message) {
    logger.warn('Invalid Instagram messaging event:', messaging);
    return;
  }

  logger.info(`Processing Instagram message from ${senderId}`);

  // Handle text messages
  if (message.text) {
    await saveMessage({
      platform: 'instagram',
      senderId,
      content: message.text,
      isAiReply: false,
      metadata: {
        messageId: message.mid,
        timestamp: messaging.timestamp,
        messageType: 'text'
      }
    });
  }

  // Handle attachments
  if (message.attachments) {
    for (const attachment of message.attachments) {
      await saveMessage({
        platform: 'instagram',
        senderId,
        content: `[${attachment.type.toUpperCase()}] ${attachment.payload?.url || 'No URL'}`,
        isAiReply: false,
        metadata: {
          messageId: message.mid,
          timestamp: messaging.timestamp,
          messageType: attachment.type,
          attachmentUrl: attachment.payload?.url
        }
      });
    }
  }
}

/**
 * Process Instagram story mentions
 */
async function processInstagramStoryMention(storyMention: any): Promise<void> {
  const senderId = storyMention.sender?.id;

  if (!senderId) {
    logger.warn('Invalid Instagram story mention:', storyMention);
    return;
  }

  logger.info(`Processing Instagram story mention from ${senderId}`);

  await saveMessage({
    platform: 'instagram',
    senderId,
    content: '[STORY MENTION] User mentioned in story',
    isAiReply: false,
    metadata: {
      timestamp: storyMention.timestamp,
      messageType: 'story_mention',
      storyUrl: storyMention.story?.url
    }
  });
}

/**
 * Save message to database with store mapping
 */
async function saveMessage(messageData: {
  platform: 'facebook' | 'instagram';
  pageId?: string;
  senderId: string;
  content: string;
  isAiReply: boolean;
  metadata?: Record<string, any>;
}): Promise<void> {
  try {
    let storeId: mongoose.Types.ObjectId | undefined;

    // Map message to store via SocialAccount
    if (messageData.pageId) {
      const socialAccount = await SocialAccount.findOne({
        provider: messageData.platform,
        pageId: messageData.pageId
      }).select('storeId');

      if (socialAccount?.storeId) {
        storeId = socialAccount.storeId;
        if (process.env.NODE_ENV !== 'production') {
          console.log(`[META][STORE_MAP] Page ${messageData.pageId} mapped to store ${storeId}`);
        }
      } else {
        if (process.env.NODE_ENV !== 'production') {
          console.log(`[META][STORE_MAP] No store found for page ${messageData.pageId} (${messageData.platform})`);
        }
      }
    }

    const message = new Message({
      storeId,
      ...messageData
    });

    await message.save();
    logger.info(`Message saved to database: ${message._id}${storeId ? ` (store: ${storeId})` : ' (no store mapping)'}`);
  } catch (error) {
    logger.error('Error saving message to database:', error);
    throw error;
  }
}

export default router;


