import mongoose, { Document, Schema } from 'mongoose';

export interface IStore extends Document {
  name: string;
  description?: string;
  ownerId?: mongoose.Types.ObjectId;
  isActive: boolean;
}

const storeSchema = new Schema<IStore>({
  name: {
    type: String,
    required: true,
    trim: true,
    index: true
  },
  description: {
    type: String,
    trim: true
  },
  ownerId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    index: true
  },
  isActive: {
    type: Boolean,
    default: true,
    index: true
  }
}, {
  timestamps: true
});

// Indexes
storeSchema.index({ name: 1 });
storeSchema.index({ ownerId: 1, isActive: 1 });

export const Store = mongoose.model<IStore>('Store', storeSchema);

