import mongoose from 'mongoose';
import { config } from '../src/config/env';
import { Store } from '../src/models/Store';
import { SocialAccount } from '../src/models/SocialAccount';
import { Message } from '../src/models/Message';
import { Ticket } from '../src/models/Ticket';

// Mock Store ID for testing (you can replace this with a real store ID)
const TEST_STORE_ID = new mongoose.Types.ObjectId('507f1f77bcf86cd799439011');

async function seedSocialData() {
  try {
    console.log('🌱 Starting social media seed...');
    
    // Connect to MongoDB
    await mongoose.connect(config.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    // Create test store
    const store = await Store.findOneAndUpdate(
      { _id: TEST_STORE_ID },
      {
        name: 'Test Store',
        description: 'A test store for social media integration',
        isActive: true
      },
      { upsert: true, new: true }
    );
    
    console.log('✅ Store created/updated:', store._id);
    
    // Create test social account
    const socialAccount = await SocialAccount.findOneAndUpdate(
      { provider: 'facebook', pageId: 'TEST_PAGE_ID' },
      {
        provider: 'facebook',
        pageId: 'TEST_PAGE_ID',
        pageName: 'Test Facebook Page',
        storeId: TEST_STORE_ID,
        connectedAt: new Date()
      },
      { upsert: true, new: true }
    );
    
    console.log('✅ Social account created/updated:', socialAccount._id);
    
    // Create test messages
    const testMessages = [
      {
        storeId: TEST_STORE_ID,
        platform: 'facebook' as const,
        pageId: 'TEST_PAGE_ID',
        senderId: 'TEST_USER_1',
        senderName: 'John Doe',
        content: 'Hello! I have a question about your products.',
        isAiReply: false,
        messageType: 'text' as const
      },
      {
        storeId: TEST_STORE_ID,
        platform: 'facebook' as const,
        pageId: 'TEST_PAGE_ID',
        senderId: 'TEST_USER_2',
        senderName: 'Jane Smith',
        content: 'When will my order arrive?',
        isAiReply: false,
        messageType: 'text' as const
      },
      {
        storeId: TEST_STORE_ID,
        platform: 'facebook' as const,
        pageId: 'TEST_PAGE_ID',
        senderId: 'TEST_USER_1',
        content: 'Thanks for the quick response!',
        isAiReply: true,
        messageType: 'text' as const,
        metadata: {
          replyTo: 'previous_message_id',
          sentAt: new Date().toISOString()
        }
      }
    ];
    
    for (const messageData of testMessages) {
      const message = new Message(messageData);
      await message.save();
      console.log('✅ Message created:', message._id);
    }
    
    // Create test ticket
    const firstMessage = await Message.findOne({ senderId: 'TEST_USER_1', isAiReply: false });
    if (firstMessage) {
      const ticket = new Ticket({
        storeId: TEST_STORE_ID,
        messageId: firstMessage._id,
        status: 'open',
        priority: 'medium'
      });
      
      await ticket.save();
      console.log('✅ Ticket created:', ticket._id);
    }
    
    console.log('\n🎉 Social media seed completed successfully!');
    console.log('\n📋 Test Data Summary:');
    console.log(`   Store ID: ${TEST_STORE_ID}`);
    console.log(`   Facebook Page: TEST_PAGE_ID`);
    console.log(`   Messages: ${testMessages.length}`);
    console.log(`   Tickets: 1`);
    
    console.log('\n🧪 Test Commands:');
    console.log(`   # List messages for store:`);
    console.log(`   curl "http://localhost:5000/api/messages?storeId=${TEST_STORE_ID}&limit=10"`);
    console.log(`   # Reply to first message:`);
    console.log(`   curl -X POST "http://localhost:5000/api/messages/${firstMessage?._id}/reply" \\`);
    console.log(`     -H "Content-Type: application/json" \\`);
    console.log(`     -d '{"text":"Thank you for your message! How can we help you today?"}'`);
    console.log(`   # List tickets:`);
    console.log(`   curl "http://localhost:5000/api/tickets?storeId=${TEST_STORE_ID}&status=open"`);
    
  } catch (error) {
    console.error('❌ Error seeding social data:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seed
seedSocialData();
