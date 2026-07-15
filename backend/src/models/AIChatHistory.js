import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ['user', 'assistant', 'system'],
      required: true
    },
    content: {
      type: String,
      required: true
    },
    products: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
      }
    ],
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { _id: false }
);

const aiChatHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    sessionId: {
      type: String,
      required: true,
      index: true
    },
    messages: [messageSchema],
    metadata: {
      intent: String,
      channel: { type: String, default: 'web-widget' }
    }
  },
  { timestamps: true }
);

const AIChatHistory = mongoose.model('AIChatHistory', aiChatHistorySchema);

export default AIChatHistory;
