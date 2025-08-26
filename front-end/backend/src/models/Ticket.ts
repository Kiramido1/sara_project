import mongoose, { Document, Schema } from 'mongoose';

export interface ITicket extends Document {
  storeId: mongoose.Types.ObjectId;
  messageId: mongoose.Types.ObjectId;
  status: 'open' | 'pending' | 'closed';
  assigneeId?: mongoose.Types.ObjectId;
  priority?: 'low' | 'medium' | 'high';
  tags?: string[];
}

const ticketSchema = new Schema<ITicket>({
  storeId: {
    type: Schema.Types.ObjectId,
    ref: 'Store',
    required: true,
    index: true
  },
  messageId: {
    type: Schema.Types.ObjectId,
    ref: 'Message',
    required: true,
    index: true
  },
  status: {
    type: String,
    enum: ['open', 'pending', 'closed'],
    default: 'open',
    index: true
  },
  assigneeId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    index: true
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  tags: [{
    type: String,
    trim: true
  }]
}, {
  timestamps: true
});

// Compound indexes for efficient queries
ticketSchema.index({ storeId: 1, status: 1, createdAt: -1 });
ticketSchema.index({ assigneeId: 1, status: 1 });
ticketSchema.index({ messageId: 1 }, { unique: true }); // One ticket per message

export const Ticket = mongoose.model<ITicket>('Ticket', ticketSchema);

