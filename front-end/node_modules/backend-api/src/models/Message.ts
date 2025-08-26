import mongoose, { Document, Schema } from 'mongoose';

export interface IMessage extends Document {
  storeId?: mongoose.Types.ObjectId;
  platform: 'facebook' | 'instagram' | 'other';
  pageId?: string;
  senderId: string;
  senderName?: string;
  content: string;
  isAiReply: boolean;
  messageType?: 'text' | 'image' | 'video' | 'audio' | 'file';
  metadata?: Record<string, any>;
}

const messageSchema = new Schema<IMessage>({
  storeId: {
    type: Schema.Types.ObjectId,
    ref: 'Store',
    index: true
  },
  platform: {
    type: String,
    enum: ['facebook', 'instagram', 'other'],
    required: true,
    index: true
  },
  pageId: {
    type: String,
    index: true
  },
  senderId: {
    type: String,
    required: true,
    index: true
  },
  senderName: {
    type: String,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  isAiReply: {
    type: Boolean,
    default: false,
    index: true
  },
  messageType: {
    type: String,
    enum: ['text', 'image', 'video', 'audio', 'file'],
    default: 'text'
  },
  metadata: {
    type: Schema.Types.Mixed,
    default: {}
  }
}, {
  timestamps: true
});

// Compound indexes for efficient queries
messageSchema.index({ storeId: 1, createdAt: -1 });
messageSchema.index({ platform: 1, pageId: 1, createdAt: -1 });
messageSchema.index({ senderId: 1, createdAt: -1 });

export const Message = mongoose.model<IMessage>('Message', messageSchema);


