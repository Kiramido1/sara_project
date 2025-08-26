import { Router, Request, Response } from 'express';
import { z } from 'zod';
import mongoose from 'mongoose';
import { SocialAccount } from '../../models/SocialAccount';
import { logger } from '../../utils/logger';
import { asyncHandler } from '../../middlewares/asyncHandler';

const router = Router();

// Validation schemas
const linkSocialAccountSchema = z.object({
  provider: z.enum(['facebook', 'instagram']),
  pageId: z.string().min(1, 'pageId is required'),
  pageName: z.string().optional(),
  storeId: z.string().min(1, 'storeId is required'),
  accessToken: z.string().optional()
});

// POST /api/admin/social/link - Link a social media page to a store
router.post('/api/admin/social/link', asyncHandler(async (req: Request, res: Response) => {
  const data = linkSocialAccountSchema.parse(req.body);
  
  // Validate ObjectId
  if (!mongoose.Types.ObjectId.isValid(data.storeId)) {
    return res.status(400).json({ error: 'Invalid storeId format' });
  }
  
  try {
    // Check if SocialAccount already exists
    let socialAccount = await SocialAccount.findOne({
      provider: data.provider,
      pageId: data.pageId
    });
    
    if (socialAccount) {
      // Update existing
      socialAccount.storeId = new mongoose.Types.ObjectId(data.storeId);
      if (data.pageName) socialAccount.pageName = data.pageName;
      if (data.accessToken) socialAccount.accessToken = data.accessToken;
      socialAccount.connectedAt = new Date();
      
      await socialAccount.save();
      
      logger.info(`SocialAccount updated: ${socialAccount._id} for ${data.provider} page ${data.pageId}`);
      
      res.json({
        ok: true,
        action: 'updated',
        socialAccount: {
          _id: socialAccount._id,
          provider: socialAccount.provider,
          pageId: socialAccount.pageId,
          pageName: socialAccount.pageName,
          storeId: socialAccount.storeId,
          connectedAt: socialAccount.connectedAt
        }
      });
    } else {
      // Create new
      socialAccount = new SocialAccount({
        provider: data.provider,
        pageId: data.pageId,
        pageName: data.pageName,
        storeId: new mongoose.Types.ObjectId(data.storeId),
        accessToken: data.accessToken,
        connectedAt: new Date()
      });
      
      await socialAccount.save();
      
      logger.info(`SocialAccount created: ${socialAccount._id} for ${data.provider} page ${data.pageId}`);
      
      res.status(201).json({
        ok: true,
        action: 'created',
        socialAccount: {
          _id: socialAccount._id,
          provider: socialAccount.provider,
          pageId: socialAccount.pageId,
          pageName: socialAccount.pageName,
          storeId: socialAccount.storeId,
          connectedAt: socialAccount.connectedAt
        }
      });
    }
  } catch (error) {
    logger.error('Error linking social account:', error);
    res.status(500).json({
      error: 'Failed to link social account',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}));

// GET /api/admin/social/accounts - List all social accounts
router.get('/api/admin/social/accounts', asyncHandler(async (req: Request, res: Response) => {
  const { storeId, provider } = req.query;
  
  const filter: any = {};
  
  if (storeId) {
    if (!mongoose.Types.ObjectId.isValid(storeId as string)) {
      return res.status(400).json({ error: 'Invalid storeId format' });
    }
    filter.storeId = new mongoose.Types.ObjectId(storeId as string);
  }
  
  if (provider) {
    filter.provider = provider;
  }
  
  const socialAccounts = await SocialAccount.find(filter)
    .select('-accessToken') // Don't expose tokens
    .populate('storeId', 'name')
    .populate('userId', 'firstName lastName email')
    .sort({ connectedAt: -1 })
    .lean();
  
  res.json({
    items: socialAccounts,
    total: socialAccounts.length
  });
}));

// DELETE /api/admin/social/accounts/:id - Remove social account link
router.delete('/api/admin/social/accounts/:id', asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  
  const socialAccount = await SocialAccount.findByIdAndDelete(id);
  
  if (!socialAccount) {
    return res.status(404).json({ error: 'Social account not found' });
  }
  
  logger.info(`SocialAccount deleted: ${id} (${socialAccount.provider} page ${socialAccount.pageId})`);
  
  res.json({
    ok: true,
    message: 'Social account link removed successfully'
  });
}));

export default router;

