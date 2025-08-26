import mongoose, { Document, Schema } from 'mongoose';

export interface ISocialAccount extends Document {
  userId?: mongoose.Types.ObjectId;
  storeId?: mongoose.Types.ObjectId;
  provider: 'facebook' | 'instagram';
  pageId: string;
  pageName?: string;
  accessToken?: string;
  connectedAt: Date;
}

const socialAccountSchema = new Schema<ISocialAccount>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    index: true
  },
  storeId: {
    type: Schema.Types.ObjectId,
    ref: 'Store',
    index: true
  },
  provider: {
    type: String,
    enum: ['facebook', 'instagram'],
    required: true,
    index: true
  },
  pageId: {
    type: String,
    required: true,
    index: true
  },
  pageName: {
    type: String,
    trim: true
  },
  accessToken: {
    type: String,
    select: false // Don't include in queries by default for security
  },
  connectedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Unique compound index: provider + pageId
socialAccountSchema.index({ provider: 1, pageId: 1 }, { unique: true });

// Additional indexes for efficient queries
socialAccountSchema.index({ storeId: 1, provider: 1 });
socialAccountSchema.index({ userId: 1, provider: 1 });

export const SocialAccount = mongoose.model<ISocialAccount>('SocialAccount', socialAccountSchema);

