import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { Message } from '../../models/Message';
import { Ticket } from '../../models/Ticket';
import { logger } from '../../utils/logger';
import { asyncHandler } from '../../middlewares/asyncHandler';
import mongoose from 'mongoose';

const router = Router();

// Validation schemas
const ticketsQuerySchema = z.object({
  storeId: z.string().min(1, 'storeId is required'),
  status: z.enum(['open', 'pending', 'closed']).optional(),
  page: z.string().transform(Number).default(() => 1),
  limit: z.string().transform(Number).default(() => 20),
  assigneeId: z.string().optional()
});

const ticketPatchSchema = z.object({
  status: z.enum(['open', 'pending', 'closed']).optional(),
  assigneeId: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high']).optional(),
  tags: z.array(z.string()).optional()
});

// POST /api/messages/:id/assign - Create ticket from message
router.post('/api/messages/:id/assign', asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  
  // Find the message
  const message = await Message.findById(id);
  if (!message) {
    return res.status(404).json({ error: 'Message not found' });
  }
  
  if (!message.storeId) {
    return res.status(400).json({ error: 'Message is not associated with a store' });
  }
  
  // Check if ticket already exists
  const existingTicket = await Ticket.findOne({ messageId: message._id });
  if (existingTicket) {
    return res.status(409).json({ 
      error: 'Ticket already exists for this message',
      ticketId: existingTicket._id 
    });
  }
  
  // TODO: Get user ID from auth middleware
  // For now, use placeholder
  const assigneeId = req.body.assigneeId || undefined;
  
  // Create ticket
  const ticket = new Ticket({
    storeId: message.storeId,
    messageId: message._id,
    status: 'open',
    assigneeId,
    priority: 'medium'
  });
  
  await ticket.save();
  
  logger.info(`Ticket created: ${ticket._id} for message: ${message._id}`);
  
  res.status(201).json({
    ok: true,
    ticketId: ticket._id,
    message: 'Ticket created successfully'
  });
}));

// GET /api/tickets - List tickets with pagination and filtering
router.get('/api/tickets', asyncHandler(async (req: Request, res: Response) => {
  const query = ticketsQuerySchema.parse(req.query);
  
  // Build filter
  const filter: any = { storeId: query.storeId };
  
  if (query.status) {
    filter.status = query.status;
  }
  
  if (query.assigneeId) {
    filter.assigneeId = query.assigneeId;
  }

  // Calculate pagination
  const limit = Math.min(query.limit, 100); // Cap at 100
  const skip = (query.page - 1) * limit;
  
  // Execute queries
  const [items, total] = await Promise.all([
    Ticket.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-__v')
      .populate('storeId', 'name')
      .populate('messageId', 'content senderId platform')
      .populate('assigneeId', 'firstName lastName email')
      .lean(),
    Ticket.countDocuments(filter)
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

// PATCH /api/tickets/:id - Update ticket
router.patch('/api/tickets/:id', asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const updates = ticketPatchSchema.parse(req.body);
  
  // Find and update ticket
  const ticket = await Ticket.findByIdAndUpdate(
    id,
    { $set: updates },
    { new: true, runValidators: true }
  ).populate('storeId', 'name')
   .populate('messageId', 'content senderId platform')
   .populate('assigneeId', 'firstName lastName email');
  
  if (!ticket) {
    return res.status(404).json({ error: 'Ticket not found' });
  }
  
  logger.info(`Ticket updated: ${ticket._id}`, updates);
  
  res.json({
    ok: true,
    ticket,
    message: 'Ticket updated successfully'
  });
}));

// GET /api/tickets/stats - Get ticket statistics
router.get('/api/tickets/stats', asyncHandler(async (req: Request, res: Response) => {
  const { storeId } = req.query;
  
  if (!storeId) {
    return res.status(400).json({ error: 'storeId is required' });
  }
  
  const stats = await Ticket.aggregate([
    { $match: { storeId: new mongoose.Types.ObjectId(storeId as string) } },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 }
      }
    }
  ]);
  
  const result = {
    open: 0,
    pending: 0,
    closed: 0,
    total: 0
  };
  
  stats.forEach(stat => {
    result[stat._id as keyof typeof result] = stat.count;
    result.total += stat.count;
  });
  
  res.json(result);
}));

// GET /api/tickets/:id - Get single ticket
router.get('/api/tickets/:id', asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  
  const ticket = await Ticket.findById(id)
    .populate('storeId', 'name')
    .populate('messageId', 'content senderId platform createdAt')
    .populate('assigneeId', 'firstName lastName email')
    .select('-__v');
    
  if (!ticket) {
    return res.status(404).json({ error: 'Ticket not found' });
  }
  
  res.json(ticket);
}));

export default router;
